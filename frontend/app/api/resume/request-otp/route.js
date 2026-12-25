import { NextResponse } from "next/server";
import {
  isValidEmail,
  normalizeEmail,
  checkRateLimit,
  createVerificationTransaction,
  resendOtpForTransaction,
  verifySameOrigin,
} from "@/lib/securityStore";
import { sendOtpEmail } from "@/lib/emailService";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";
import { extractVisitorContext } from "@/lib/visitorContext";
import { saveVerifiedLeadRecord } from "@/lib/portfolioDb";

const ALLOWED_PURPOSES = {
  resume: "Resume Download",
  contact: "Contact Details Access",
  all: "Resume & Contact Access",
};

export async function POST(request) {
  const clientIp = getClientIp(request);

  if (!verifySameOrigin(request)) {
    logSecurityEvent({
      eventType: "CSRF_ORIGIN_BLOCKED",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { endpoint: "/api/resume/request-otp" },
    });
    return NextResponse.json(
      { success: false, error: "Forbidden origin." },
      { status: 403 }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { success: false, error: "Invalid Content-Type. Expected application/json." },
      { status: 415 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed JSON payload." },
      { status: 400 }
    );
  }

  const { email, purpose = "all", resendTransactionId } = body || {};
  const resolvedPurpose = ALLOWED_PURPOSES[purpose] || ALLOWED_PURPOSES.all;

  if (!email || typeof email !== "string" || !isValidEmail(email)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const normalized = normalizeEmail(email);

  // Strict sliding-window anti-abuse rate limits for SMTP protection
  const ipLimit = checkRateLimit(`ip_otp:${clientIp}`, 15, 10 * 60 * 1000);
  if (!ipLimit.allowed) {
    logSecurityEvent({
      eventType: "RATE_LIMIT_TRIGGERED",
      ip: clientIp,
      emailMasked: normalized,
      status: "BLOCKED",
      metadata: { target: "ip_otp", resetAt: ipLimit.resetAt },
    });
    return NextResponse.json(
      { success: false, error: "Too many OTP requests. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const emailLimit = checkRateLimit(`email_otp:${normalized}`, 5, 10 * 60 * 1000);
  if (!emailLimit.allowed) {
    logSecurityEvent({
      eventType: "RATE_LIMIT_TRIGGERED",
      ip: clientIp,
      emailMasked: normalized,
      status: "BLOCKED",
      metadata: { target: "email_otp", resetAt: emailLimit.resetAt },
    });
    return NextResponse.json(
      { success: false, error: "Too many verification emails sent to this address. Please wait." },
      { status: 429 }
    );
  }

  let transaction;
  if (
    resendTransactionId &&
    typeof resendTransactionId === "string" &&
    /^[a-f0-9]{32}$/.test(resendTransactionId)
  ) {
    const resendRes = resendOtpForTransaction(resendTransactionId);
    if (!resendRes.success) {
      return NextResponse.json(
        { success: false, error: resendRes.error },
        { status: 429 }
      );
    }
    transaction = {
      transactionId: resendTransactionId,
      otp: resendRes.otp,
      expiresAt: resendRes.expiresAt,
      maskedEmail: resendRes.maskedEmail,
    };
  } else {
    transaction = createVerificationTransaction(normalized);
  }

  logSecurityEvent({
    eventType: "ACCESS_VERIFICATION_REQUESTED",
    ip: clientIp,
    emailMasked: transaction.maskedEmail,
    status: "INFO",
    metadata: { transactionId: transaction.transactionId, purpose: resolvedPurpose },
  });

  // Fail closed if real email delivery fails (do not fake success or expose OTP)
  const emailResult = await sendOtpEmail({
    to: normalized,
    otp: transaction.otp,
    purpose: resolvedPurpose,
    clientIp,
  });

  if (!emailResult.success) {
    return NextResponse.json(
      {
        success: false,
        error:
          emailResult.error ||
          "Unable to deliver verification code. Check SMTP email configuration.",
      },
      { status: 503 }
    );
  }

  const visitorCtx = await extractVisitorContext(request);
  await saveVerifiedLeadRecord({
    email: normalized,
    emailMasked: transaction.maskedEmail,
    purpose: resolvedPurpose,
    verified: false,
    ip: visitorCtx.ip,
    ipAnonymized: visitorCtx.ipAnonymized,
    location: visitorCtx.location,
    userAgent: visitorCtx.userAgent,
  });

  return NextResponse.json(
    {
      success: true,
      transactionId: transaction.transactionId,
      expiresAt: transaction.expiresAt,
      maskedEmail: transaction.maskedEmail,
      message: `A 6-digit verification code was sent to ${transaction.maskedEmail}.`,
    },
    { status: 200 }
  );
}
