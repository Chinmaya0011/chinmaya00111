import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { validateResumeAccessSession, maskEmail } from "@/lib/securityStore";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";

const RESUME_VARIANTS = {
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

export async function GET(request) {
  const clientIp = getClientIp(request);
  const token = request.cookies.get("resume_session")?.value;

  const sessionCheck = validateResumeAccessSession(token);
  if (!sessionCheck.valid) {
    logSecurityEvent({
      eventType: "UNAUTHORIZED_RESUME_ACCESS",
      ip: clientIp,
      status: "BLOCKED",
      metadata: { endpoint: "/api/resume/download", reason: sessionCheck.reason },
    });
    return NextResponse.json(
      { success: false, error: "Email verification required before downloading resume." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const url = new URL(request.url);
  const variantParam = (url.searchParams.get("variant") || "appsec").toLowerCase().trim();
  if (!Object.prototype.hasOwnProperty.call(RESUME_VARIANTS, variantParam)) {
    return NextResponse.json(
      { success: false, error: "Invalid resume variant." },
      { status: 400 }
    );
  }

  const selectedVariant = RESUME_VARIANTS[variantParam];
  const privateDir = path.resolve(process.cwd(), "private", "resumes");
  const filePath = path.resolve(privateDir, selectedVariant.filename);

  if (!filePath.startsWith(privateDir) || !fs.existsSync(filePath)) {
    return NextResponse.json(
      { success: false, error: "Requested resume variant not found." },
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(filePath);

  logSecurityEvent({
    eventType: "RESUME_DOWNLOADED",
    ip: clientIp,
    emailMasked: maskEmail(sessionCheck.session.emailNormalized),
    status: "SUCCESS",
    metadata: { variant: variantParam, filename: selectedVariant.filename },
  });

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${selectedVariant.downloadName}"`,
      "Cache-Control": "private, no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
