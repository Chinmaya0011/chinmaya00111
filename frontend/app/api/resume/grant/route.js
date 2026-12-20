import { NextResponse } from "next/server";
import {
  validateResumeAccessSession,
  issueOneTimeResumeToken,
  checkRateLimit,
  verifySameOrigin,
  maskEmail,
} from "@/lib/securityStore";
import { RESUME_VARIANTS } from "@/lib/resumeDelivery";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";

const ALLOWED_ACTIONS = ["preview", "download"];

export async function POST(request) {
  const clientIp = getClientIp(request);

  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { success: false, error: "Forbidden origin." },
      { status: 403 }
    );
  }

  const sessionCookie = request.cookies.get("resume_session")?.value;
  const sessionCheck = validateResumeAccessSession(sessionCookie);

  if (!sessionCheck.valid) {
    logSecurityEvent({
      eventType: "UNAUTHORIZED_GRANT_ATTEMPT",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { reason: sessionCheck.reason },
    });
    return NextResponse.json(
      { success: false, error: "Email OTP verification required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rateLimit = checkRateLimit(`ip_grant:${clientIp}`, 30, 10 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many access token requests. Please wait." },
      { status: 429 }
    );
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed JSON payload." },
      { status: 400 }
    );
  }

  const variant = String(body?.variant || "ai-appsec").toLowerCase().trim();
  const action = String(body?.action || "preview").toLowerCase().trim();

  if (!Object.prototype.hasOwnProperty.call(RESUME_VARIANTS, variant)) {
    return NextResponse.json(
      { success: false, error: "Invalid resume variant." },
      { status: 400 }
    );
  }

  if (!ALLOWED_ACTIONS.includes(action)) {
    return NextResponse.json(
      { success: false, error: "Invalid access action." },
      { status: 400 }
    );
  }

  const { token, expiresAt } = issueOneTimeResumeToken({
    sessionId: sessionCheck.session.id,
    emailNormalized: sessionCheck.session.emailNormalized,
    variant,
    action,
  });

  logSecurityEvent({
    eventType: "ONE_TIME_RESUME_TOKEN_ISSUED",
    ip: clientIp,
    emailMasked: maskEmail(sessionCheck.session.emailNormalized),
    status: "INFO",
    metadata: { variant, action },
  });

  return NextResponse.json(
    {
      success: true,
      url: `/api/resume/${action}?token=${token}`,
      expiresAt,
      downloadName: RESUME_VARIANTS[variant].downloadName,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "private, no-store, no-cache, must-revalidate, max-age=0",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}
