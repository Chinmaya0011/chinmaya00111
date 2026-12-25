import { NextResponse } from "next/server";
import { validateResumeAccessSession, maskEmail } from "@/lib/securityStore";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";
import { getProtectedContactDetails } from "@/lib/privateContact";

export async function GET(request) {
  const clientIp = getClientIp(request);
  const token = request.cookies.get("resume_session")?.value;

  const sessionCheck = validateResumeAccessSession(token);
  if (!sessionCheck.valid) {
    // Only log forged/invalid session cookies; ignore anonymous unauthenticated page checks
    if (token) {
      logSecurityEvent({
        eventType: "UNAUTHORIZED_CONTACT_ACCESS",
        ip: clientIp,
        status: "BLOCKED",
        metadata: { endpoint: "/api/contact/reveal", reason: sessionCheck.reason },
      });
    }
    return NextResponse.json(
      {
        authenticated: false,
        error: "Email verification required to unlock direct email, WhatsApp, and phone details.",
      },
      {
        status: 401,
        headers: {
          "Cache-Control": "private, no-store, no-cache, must-revalidate",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  const contact = getProtectedContactDetails();

  logSecurityEvent({
    eventType: "CONTACT_DETAILS_REVEALED",
    ip: clientIp,
    emailMasked: maskEmail(sessionCheck.session.emailNormalized),
    status: "SUCCESS",
    metadata: { sessionId: sessionCheck.session.id },
  });

  return NextResponse.json(
    {
      authenticated: true,
      expiresAt: sessionCheck.session.expiresAt,
      emailMasked: maskEmail(sessionCheck.session.emailNormalized),
      contact,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "private, no-store, no-cache, must-revalidate",
        Pragma: "no-cache",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}
