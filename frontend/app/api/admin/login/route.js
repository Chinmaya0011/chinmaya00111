import { NextResponse } from "next/server";
import { checkRateLimit, verifySameOrigin } from "@/lib/securityStore";
import { extractVisitorContext } from "@/lib/visitorContext";
import { logSecurityEvent } from "@/lib/securityLogger";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_MS,
  authenticateAdminCredentials,
} from "@/lib/adminAuth";

const NO_INDEX_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function POST(request) {
  const visitorCtx = await extractVisitorContext(request);

  if (!verifySameOrigin(request)) {
    logSecurityEvent({
      eventType: "ADMIN_CSRF_BLOCKED",
      ip: visitorCtx.ip,
      status: "BLOCKED",
      metadata: { endpoint: "/api/admin/login" },
    });
    return NextResponse.json(
      { success: false, error: "Forbidden origin." },
      { status: 403, headers: NO_INDEX_HEADERS }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { success: false, error: "Invalid Content-Type. Expected application/json." },
      { status: 415, headers: NO_INDEX_HEADERS }
    );
  }

  const ipLimit = checkRateLimit(`ip_admin_login:${visitorCtx.ip}`, 8, 15 * 60 * 1000);
  if (!ipLimit.allowed) {
    logSecurityEvent({
      eventType: "ADMIN_LOGIN_RATE_LIMITED",
      ip: visitorCtx.ip,
      status: "BLOCKED",
      metadata: { resetAt: ipLimit.resetAt },
    });
    return NextResponse.json(
      { success: false, error: "Too many login attempts. Please wait 15 minutes." },
      { status: 429, headers: NO_INDEX_HEADERS }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed JSON payload." },
      { status: 400, headers: NO_INDEX_HEADERS }
    );
  }

  const result = await authenticateAdminCredentials({
    username: body?.username,
    password: body?.password,
    ip: visitorCtx.ip,
    userAgent: visitorCtx.userAgent,
  });

  if (!result.authenticated) {
    logSecurityEvent({
      eventType: "ADMIN_LOGIN_FAILED",
      ip: visitorCtx.ip,
      status: "FAILURE",
      metadata: {
        country: visitorCtx.location?.country || null,
        city: visitorCtx.location?.city || null,
      },
    });
    return NextResponse.json(
      { success: false, error: result.error || "Invalid credentials." },
      { status: result.status || 401, headers: NO_INDEX_HEADERS }
    );
  }

  logSecurityEvent({
    eventType: "ADMIN_LOGIN_SUCCESS",
    ip: visitorCtx.ip,
    emailMasked: result.user.username,
    status: "SUCCESS",
    metadata: {
      country: visitorCtx.location?.country || null,
      city: visitorCtx.location?.city || null,
    },
  });

  const response = NextResponse.json(
    {
      success: true,
      user: result.user,
      expiresAt: result.expiresAt,
    },
    { status: 200, headers: NO_INDEX_HEADERS }
  );

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url?.startsWith("https://");

  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: result.sessionToken,
    httpOnly: true,
    secure: isHttps,
    sameSite: "strict",
    path: "/",
    maxAge: Math.floor(ADMIN_SESSION_TTL_MS / 1000),
  });

  return response;
}
