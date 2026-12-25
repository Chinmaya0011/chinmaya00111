import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { ADMIN_SESSION_COOKIE, validateAdminSession } from "@/lib/adminAuth";
import { getDb } from "@/lib/mongodb";
import { verifySameOrigin } from "@/lib/securityStore";
import { getClientIp, logSecurityEvent } from "@/lib/securityLogger";

const NO_INDEX_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
  "X-Robots-Tag": "noindex, nofollow",
};

const COLLECTION_MAP = {
  cookies: "cookie_consents",
  contacts: "contact_messages",
  inquiries: "project_inquiries",
  leads: "verified_leads",
  events: "security_events",
};

const ALLOWED_STATUSES = new Set(["NEW", "REVIEWED", "ARCHIVED"]);

function serializeValue(val) {
  if (val === null || val === undefined) return val;
  if (val instanceof Date) return val.toISOString();
  if (val instanceof ObjectId) return val.toHexString();
  if (Array.isArray(val)) return val.map(serializeValue);
  if (typeof val === "object") {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = serializeValue(v);
    }
    return out;
  }
  return val;
}

async function requireAdmin(request) {
  const clientIp = getClientIp(request);
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const sessionCheck = await validateAdminSession(token);
  if (!sessionCheck.valid) {
    logSecurityEvent({
      eventType: "ADMIN_UNAUTHORIZED_DATA_ACCESS",
      ip: clientIp,
      status: "BLOCKED",
    });
    return {
      ok: false,
      response: NextResponse.json(
        { authenticated: false, error: "Authentication required." },
        { status: 401, headers: NO_INDEX_HEADERS }
      ),
    };
  }
  return { ok: true, session: sessionCheck.session, clientIp };
}

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = await getDb();
  if (!db) {
    return NextResponse.json(
      { success: false, error: "Database connection unavailable." },
      { status: 503, headers: NO_INDEX_HEADERS }
    );
  }

  const url = new URL(request.url);
  const requestedLimit = Number(url.searchParams.get("limit")) || 100;
  const limit = Math.min(Math.max(requestedLimit, 10), 200);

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
    db.collection("cookie_consents").find({}).sort({ updatedAt: -1, createdAt: -1 }).limit(limit).maxTimeMS(4000).toArray(),
    db.collection("cookie_consents").countDocuments(),
    db.collection("contact_messages").find({}).sort({ createdAt: -1 }).limit(limit).maxTimeMS(4000).toArray(),
    db.collection("contact_messages").countDocuments(),
    db.collection("project_inquiries").find({}).sort({ createdAt: -1 }).limit(limit).maxTimeMS(4000).toArray(),
    db.collection("project_inquiries").countDocuments(),
    db.collection("verified_leads").find({}).sort({ updatedAt: -1 }).limit(limit).maxTimeMS(4000).toArray(),
    db.collection("verified_leads").countDocuments(),
    db.collection("security_events").find({}).sort({ createdAt: -1, timestamp: -1 }).limit(limit).maxTimeMS(4000).toArray(),
    db.collection("security_events").countDocuments(),
  ]);

  return NextResponse.json(
    {
      success: true,
      dbName: db.databaseName,
      user: auth.session,
      counts: {
        cookies: cookiesTotal,
        contacts: contactsTotal,
        inquiries: inquiriesTotal,
        leads: leadsTotal,
        events: eventsTotal,
      },
      data: {
        cookies: cookiesDocs.map(serializeValue),
        contacts: contactsDocs.map(serializeValue),
        inquiries: inquiriesDocs.map(serializeValue),
        leads: leadsDocs.map(serializeValue),
        events: eventsDocs.map(serializeValue),
      },
    },
    { status: 200, headers: NO_INDEX_HEADERS }
  );
}

export async function PATCH(request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ success: false, error: "Forbidden origin." }, { status: 403, headers: NO_INDEX_HEADERS });
  }

  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Malformed JSON." }, { status: 400, headers: NO_INDEX_HEADERS });
  }

  const { collection, id, status } = body || {};
  if (!["contacts", "inquiries"].includes(collection) || !id || !ObjectId.isValid(id) || !ALLOWED_STATUSES.has(status)) {
    return NextResponse.json({ success: false, error: "Invalid update payload." }, { status: 422, headers: NO_INDEX_HEADERS });
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 503, headers: NO_INDEX_HEADERS });
  }

  await db
    .collection(COLLECTION_MAP[collection])
    .updateOne({ _id: new ObjectId(id) }, { $set: { status, updatedAt: new Date() } });

  return NextResponse.json({ success: true, status }, { status: 200, headers: NO_INDEX_HEADERS });
}

export async function DELETE(request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ success: false, error: "Forbidden origin." }, { status: 403, headers: NO_INDEX_HEADERS });
  }

  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Malformed JSON." }, { status: 400, headers: NO_INDEX_HEADERS });
  }

  const { collection, id } = body || {};
  const targetCollection = COLLECTION_MAP[collection];
  if (!targetCollection || !id || !ObjectId.isValid(id)) {
    return NextResponse.json({ success: false, error: "Invalid delete parameters." }, { status: 422, headers: NO_INDEX_HEADERS });
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 503, headers: NO_INDEX_HEADERS });
  }

  const res = await db.collection(targetCollection).deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ success: res.deletedCount > 0 }, { status: 200, headers: NO_INDEX_HEADERS });
}
