import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, validateAdminSession } from "@/lib/adminAuth";

const NO_INDEX_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function GET(request) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const check = await validateAdminSession(token);

  if (!check.valid) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: NO_INDEX_HEADERS }
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      user: {
        username: check.session.username,
        role: check.session.role,
        expiresAt: check.session.expiresAt,
      },
    },
    { status: 200, headers: NO_INDEX_HEADERS }
  );
}
