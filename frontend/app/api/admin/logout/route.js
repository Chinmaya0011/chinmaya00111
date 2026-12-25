import { NextResponse } from "next/server";
import { verifySameOrigin } from "@/lib/securityStore";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";
import { ADMIN_SESSION_COOKIE, revokeAdminSession } from "@/lib/adminAuth";

const NO_INDEX_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function POST(request) {
  const clientIp = getClientIp(request);
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { success: false, error: "Forbidden origin." },
      { status: 403, headers: NO_INDEX_HEADERS }
    );
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (token) {
    await revokeAdminSession(token);
  }

  logSecurityEvent({
    eventType: "ADMIN_LOGOUT",
    ip: clientIp,
    status: "INFO",
  });

  const response = NextResponse.json(
    { success: true },
    { status: 200, headers: NO_INDEX_HEADERS }
  );

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url?.startsWith("https://");

  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    secure: isHttps,
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });

  return response;
}
