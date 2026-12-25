import { NextResponse } from "next/server";
import { checkRateLimit, verifySameOrigin } from "@/lib/securityStore";
import { extractVisitorContext } from "@/lib/visitorContext";
import { saveCookieConsentRecord } from "@/lib/portfolioDb";
import { logSecurityEvent } from "@/lib/securityLogger";

const ALLOWED_ACTIONS = new Set(["accept_all", "essential_only", "custom"]);

export async function POST(request) {
  if (!verifySameOrigin(request)) {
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

  const visitorCtx = await extractVisitorContext(request, {
    timezone: body?.device?.timezone,
  });

  const ipLimit = checkRateLimit(`ip_cookies:${visitorCtx.ip}`, 30, 15 * 60 * 1000);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many preference updates." },
      { status: 429 }
    );
  }

  const action = ALLOWED_ACTIONS.has(body?.action) ? body.action : "custom";
  const preferences = {
    essential: true,
    analytics: Boolean(body?.preferences?.analytics),
    marketing: Boolean(body?.preferences?.marketing),
  };

  const result = await saveCookieConsentRecord({
    visitorId: body?.visitorId,
    action,
    consentVersion: body?.version || 1,
    preferences,
    theme: body?.appearance?.theme,
    fontSize: body?.appearance?.fontSize,
    ip: visitorCtx.ip,
    ipAnonymized: visitorCtx.ipAnonymized,
    location: visitorCtx.location,
    userAgent: visitorCtx.userAgent,
    language: body?.device?.language,
    timezone: body?.device?.timezone,
    screen: body?.device?.screen,
    path: body?.device?.path,
    referrer: body?.device?.referrer,
  });

  logSecurityEvent({
    eventType: "COOKIE_CONSENT_SAVED",
    ip: visitorCtx.ip,
    status: "INFO",
    metadata: {
      action,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
      country: visitorCtx.location?.country || null,
      city: visitorCtx.location?.city || null,
      dbSaved: Boolean(result.saved),
    },
  });

  return NextResponse.json(
    {
      success: true,
      saved: Boolean(result.saved),
    },
    { status: 200 }
  );
}
