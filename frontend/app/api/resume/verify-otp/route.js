import { NextResponse } from "next/server";
import {
  verifyOtpForTransaction,
  createResumeAccessSession,
  checkRateLimit,
  maskEmail,
  verifySameOrigin,
} from "@/lib/securityStore";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";
import { extractVisitorContext } from "@/lib/visitorContext";
import { saveVerifiedLeadRecord } from "@/lib/portfolioDb";

export async function POST(request) {
  const clientIp = getClientIp(request);

  if (!verifySameOrigin(request)) {
    logSecurityEvent({
      eventType: "CSRF_ORIGIN_BLOCKED",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { endpoint: "/api/resume/verify-otp" },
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

  const { transactionId, otp } = body || {};

  // Require exact 32-char hex transaction ID (no demo bypass)
  if (!transactionId || typeof transactionId !== "string" || !/^[a-f0-9]{32}$/.test(transactionId)) {
    return NextResponse.json(
      { success: false, error: "Invalid verification transaction identifier." },
      { status: 400 }
    );
  }

  if (!otp || typeof otp !== "string" || !/^\d{6}$/.test(otp.trim())) {
    return NextResponse.json(
      { success: false, error: "Verification code must be exactly 6 numeric digits." },
      { status: 422 }
    );
  }

  const ipLimit = checkRateLimit(`ip_verify:${clientIp}`, 20, 5 * 60 * 1000);
  if (!ipLimit.allowed) {
    logSecurityEvent({
      eventType: "RATE_LIMIT_TRIGGERED",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { target: "ip_verify", transactionId },
    });
    return NextResponse.json(
      { success: false, error: "Too many submission attempts. Please wait 5 minutes." },
      { status: 429 }
    );
  }

  const verificationResult = verifyOtpForTransaction(transactionId, otp.trim());

  if (!verificationResult.success) {
    logSecurityEvent({
      eventType: "OTP_FAILED",
      ip: clientIp,
      status: "FAILURE",
      metadata: { transactionId, error: verificationResult.error },
    });
    return NextResponse.json(
      { success: false, error: verificationResult.error },
      { status: 401 }
    );
  }

  const email = verificationResult.email;
  const session = createResumeAccessSession(transactionId, email);

  const visitorCtx = await extractVisitorContext(request);
  await saveVerifiedLeadRecord({
    email,
    emailMasked: maskEmail(email),
    purpose: "Verified Resume & Contact Unlock",
    verified: true,
    ip: visitorCtx.ip,
    ipAnonymized: visitorCtx.ipAnonymized,
    location: visitorCtx.location,
    userAgent: visitorCtx.userAgent,
  });

  logSecurityEvent({
    eventType: "OTP_VERIFIED",
    ip: clientIp,
    emailMasked: maskEmail(email),
    status: "SUCCESS",
    metadata: {
      sessionId: session.id,
      expiresAt: session.expiresAt,
      country: visitorCtx.location?.country || null,
      city: visitorCtx.location?.city || null,
    },
  });

  const response = NextResponse.json(
    {
      success: true,
      message: "Email verified. Protected resume and contact details unlocked.",
      expiresAt: session.expiresAt,
      emailMasked: maskEmail(email),
    },
    { status: 200 }
  );

  response.cookies.set({
    name: "resume_session",
    value: session.sessionToken,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 5 * 60, // Automatic 5-minute expiry
  });

  return response;
}
