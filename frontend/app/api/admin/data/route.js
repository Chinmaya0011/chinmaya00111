import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, validateAdminSession } from "@/lib/adminAuth";
import { getDb } from "@/lib/mongodb";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";

const NO_INDEX_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
  "X-Robots-Tag": "noindex, nofollow",
};

function serializeDoc(doc) {
  return {
    ...doc,
    _id: doc._id ? String(doc._id) : undefined,
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt,
    updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : doc.updatedAt,
  };
}

export async function GET(request) {
  const clientIp = getClientIp(request);
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const sessionCheck = await validateAdminSession(token);

  if (!sessionCheck.valid) {
    logSecurityEvent({
      eventType: "ADMIN_UNAUTHORIZED_DATA_ACCESS",
      ip: clientIp,
      status: "BLOCKED",
    });
    return NextResponse.json(
      { authenticated: false, error: "Authentication required." },
      { status: 401, headers: NO_INDEX_HEADERS }
    );
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json(
      { success: false, error: "Database connection unavailable." },
      { status: 503, headers: NO_INDEX_HEADERS }
    );
  }

  const limit = 200;

  const [
    cookiesDocs,
    cookiesTotal,
    contactsDocs,
    contactsTotal,
    inquiriesDocs,
    inquiriesTotal,
    leadsDocs,
    leadsTotal,
    eventsDocs,
    eventsTotal,
  ] = await Promise.all([
    db.collection("cookie_consents").find({}).sort({ updatedAt: -1, createdAt: -1 }).limit(limit).toArray(),
    db.collection("cookie_consents").countDocuments(),
    db.collection("contact_messages").find({}).sort({ createdAt: -1 }).limit(limit).toArray(),
    db.collection("contact_messages").countDocuments(),
    db.collection("project_inquiries").find({}).sort({ createdAt: -1 }).limit(limit).toArray(),
    db.collection("project_inquiries").countDocuments(),
    db.collection("verified_leads").find({}).sort({ updatedAt: -1 }).limit(limit).toArray(),
    db.collection("verified_leads").countDocuments(),
    db.collection("security_events").find({}).sort({ createdAt: -1, timestamp: -1 }).limit(limit).toArray(),
    db.collection("security_events").countDocuments(),
  ]);

  return NextResponse.json(
    {
      success: true,
      user: sessionCheck.session,
      counts: {
        cookies: cookiesTotal,
        contacts: contactsTotal,
        inquiries: inquiriesTotal,
        leads: leadsTotal,
        events: eventsTotal,
      },
      data: {
        cookies: cookiesDocs.map(serializeDoc),
        contacts: contactsDocs.map(serializeDoc),
        inquiries: inquiriesDocs.map(serializeDoc),
        leads: leadsDocs.map(serializeDoc),
        events: eventsDocs.map(serializeDoc),
      },
    },
    { status: 200, headers: NO_INDEX_HEADERS }
  );
}
