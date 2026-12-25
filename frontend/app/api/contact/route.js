import { NextResponse } from "next/server";
import {
  isValidEmail,
  normalizeEmail,
  checkRateLimit,
  sanitizeText,
  saveProjectInquiry,
  maskEmail,
  verifySameOrigin,
} from "@/lib/securityStore";
import { sendContactMessageEmail } from "@/lib/emailService";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";
import { extractVisitorContext } from "@/lib/visitorContext";
import { saveContactRecord } from "@/lib/portfolioDb";

const ALLOWED_TOPICS = [
  "Application Security / Code Audit",
  "AI & LLM Security Review",
  "Full-Stack Development Project",
  "Application Development & Fixes",
  "Full-Time Role / Technical Collaboration",
  "Security Disclosure / Privacy Inquiry",
];

export async function POST(request) {
  const clientIp = getClientIp(request);

  if (!verifySameOrigin(request)) {
    logSecurityEvent({
      eventType: "CSRF_ORIGIN_BLOCKED",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { endpoint: "/api/contact" },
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

  // Honeypot anti-bot field
  if (body?.website) {
    logSecurityEvent({
      eventType: "SPAM_HONEYPOT_TRIGGERED",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { endpoint: "/api/contact" },
    });
    return NextResponse.json(
      { success: true, message: "Message received." },
      { status: 200 }
    );
  }

  const { name, email, topic, message } = body || {};

  if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    return NextResponse.json(
      { success: false, error: "Please enter your name (2–100 characters)." },
      { status: 422 }
    );
  }

  if (!email || typeof email !== "string" || !isValidEmail(email)) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid email address." },
      { status: 422 }
    );
  }
  const normalizedEmail = normalizeEmail(email);

  const safeTopic = ALLOWED_TOPICS.includes(topic) ? topic : ALLOWED_TOPICS[0];

  if (!message || typeof message !== "string" || message.trim().length < 5 || message.trim().length > 2500) {
    return NextResponse.json(
      { success: false, error: "Please provide a message between 5 and 2,500 characters." },
      { status: 422 }
    );
  }

  const ipLimit = checkRateLimit(`ip_contact:${clientIp}`, 10, 60 * 60 * 1000);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many messages sent from this address. Please wait later." },
      { status: 429 }
    );
  }

  const emailLimit = checkRateLimit(`email_contact:${normalizedEmail}`, 5, 60 * 60 * 1000);
  if (!emailLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many messages sent for this email. Please wait later." },
      { status: 429 }
    );
  }

  const safeName = sanitizeText(name, 100);
  const safeMessage = sanitizeText(message, 2500);

  const localInquiry = saveProjectInquiry({
    name: safeName,
    email: normalizedEmail,
    service: safeTopic,
    description: safeMessage,
    ip: clientIp,
  });

  const visitorCtx = await extractVisitorContext(request);
  await saveContactRecord({
    inquiryId: localInquiry.inquiryId,
    name: safeName,
    email: normalizedEmail,
    emailMasked: maskEmail(normalizedEmail),
    topic: safeTopic,
    message: safeMessage,
    ip: visitorCtx.ip,
    ipAnonymized: visitorCtx.ipAnonymized,
    location: visitorCtx.location,
    userAgent: visitorCtx.userAgent,
  });

  await sendContactMessageEmail({
    name: safeName,
    email: normalizedEmail,
    topic: safeTopic,
    message: safeMessage,
    clientIp,
  }).catch(() => {});

  logSecurityEvent({
    eventType: "CONTACT_MESSAGE_RECEIVED",
    ip: clientIp,
    emailMasked: maskEmail(normalizedEmail),
    status: "SUCCESS",
    metadata: {
      topic: safeTopic,
      inquiryId: localInquiry.inquiryId,
      country: visitorCtx.location?.country || null,
      city: visitorCtx.location?.city || null,
    },
  });

  return NextResponse.json(
    {
      success: true,
      message: "Message received securely.",
    },
    { status: 200 }
  );
}
