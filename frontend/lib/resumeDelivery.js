import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  validateResumeAccessSession,
  consumeOneTimeResumeToken,
  maskEmail,
} from "@/lib/securityStore";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";

export const RESUME_VARIANTS = {
  appsec: {
    filename: "Chinmaya_AppSec_Resume.pdf",
    downloadName: "Chinmaya_Kumar_Mishra_AppSec_Resume.pdf",
  },
  "ai-appsec": {
    filename: "Chinmaya_AI_AppSec_Resume.pdf",
    downloadName: "Chinmaya_Kumar_Mishra_AI_AppSec_Resume.pdf",
  },
  fullstack: {
    filename: "Chinmaya_AI_FullStack_Resume.pdf",
    downloadName: "Chinmaya_Kumar_Mishra_FullStack_Resume.pdf",
  },
};

/**
 * Serves a protected PDF strictly when BOTH:
 * 1. An active verified HttpOnly `resume_session` cookie is present.
 * 2. A matching single-use 64-char CSPRNG `?token=` is consumed atomically.
 * Direct predictable queries like `?variant=ai-appsec` are rejected fail-closed.
 */
export function serveProtectedResume(request, action) {
  const clientIp = getClientIp(request);
  const sessionCookie = request.cookies.get("resume_session")?.value;
  const endpoint = `/api/resume/${action}`;

  const sessionCheck = validateResumeAccessSession(sessionCookie);
  if (!sessionCheck.valid) {
    logSecurityEvent({
      eventType: "UNAUTHORIZED_RESUME_ACCESS",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { endpoint, reason: sessionCheck.reason },
    });
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized. Email OTP verification and a one-time access token are required.",
      },
      {
        status: 401,
        headers: {
          "Cache-Control": "private, no-store, no-cache, must-revalidate, max-age=0",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  const url = new URL(request.url);
  const token = url.searchParams.get("token");

  const tokenCheck = consumeOneTimeResumeToken({
    token,
    sessionId: sessionCheck.session.id,
    action,
  });

  if (!tokenCheck.valid) {
    logSecurityEvent({
      eventType: "ONE_TIME_TOKEN_REJECTED",
      ip: clientIp,
      emailMasked: maskEmail(sessionCheck.session.emailNormalized),
      status: "BLOCKED",
      metadata: { endpoint, reason: tokenCheck.reason },
    });
    return NextResponse.json(
      {
        success: false,
        error: tokenCheck.reason || "Invalid or already used one-time link.",
      },
      {
        status: 403,
        headers: {
          "Cache-Control": "private, no-store, no-cache, must-revalidate, max-age=0",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  if (!Object.prototype.hasOwnProperty.call(RESUME_VARIANTS, tokenCheck.variant)) {
    return NextResponse.json(
      { success: false, error: "Invalid resume variant." },
      { status: 400 }
    );
  }

  const selectedVariant = RESUME_VARIANTS[tokenCheck.variant];
  const privateDir = path.resolve(process.cwd(), "private", "resumes");
  const filePath = path.resolve(privateDir, selectedVariant.filename);

  if (!filePath.startsWith(privateDir) || !fs.existsSync(filePath)) {
    return NextResponse.json(
      { success: false, error: "Requested resume temporarily unavailable." },
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(filePath);
  const disposition = action === "download" ? "attachment" : "inline";

  logSecurityEvent({
    eventType: action === "download" ? "RESUME_DOWNLOADED" : "RESUME_PREVIEWED",
    ip: clientIp,
    emailMasked: maskEmail(tokenCheck.emailNormalized),
    status: "SUCCESS",
    metadata: { variant: tokenCheck.variant, singleUseToken: true },
  });

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="${selectedVariant.downloadName}"`,
      "Content-Length": String(fileBuffer.length),
      "Cache-Control": "private, no-store, no-cache, must-revalidate, max-age=0",
      Pragma: "no-cache",
      Expires: "0",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
