import { getDb } from "./mongodb.js";

function cleanString(value, maxLen = 500) {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

export async function saveCookieConsentRecord(payload) {
  const db = await getDb();
  if (!db) return { saved: false, reason: "no_db" };

  try {
    const now = new Date();
    const doc = {
      visitorId: cleanString(payload.visitorId, 64) || null,
      action: cleanString(payload.action, 32) || "custom",
      consentVersion: Number(payload.consentVersion) || 1,
      preferences: {
        essential: true,
        analytics: Boolean(payload.preferences?.analytics),
        marketing: Boolean(payload.preferences?.marketing),
      },
      appearance: {
        theme: cleanString(payload.theme, 32) || "monochrome",
        fontSize: cleanString(payload.fontSize, 32) || "standard",
      },
      ip: cleanString(payload.ip, 64) || "0.0.0.0",
      ipAnonymized: cleanString(payload.ipAnonymized, 64) || "0.0.0.0",
      location: payload.location || null,
      device: {
        userAgent: cleanString(payload.userAgent, 300),
        language: cleanString(payload.language, 32) || null,
        timezone: cleanString(payload.timezone, 64) || null,
        screen: cleanString(payload.screen, 40) || null,
        path: cleanString(payload.path, 200) || "/",
        referrer: cleanString(payload.referrer, 300) || null,
      },
      updatedAt: now,
    };

    const collection = db.collection("cookie_consents");
    if (doc.visitorId) {
      const result = await collection.updateOne(
        { visitorId: doc.visitorId },
        {
          $set: doc,
          $setOnInsert: { createdAt: now },
          $push: {
            history: {
              $each: [
                {
                  action: doc.action,
                  preferences: doc.preferences,
                  ip: doc.ip,
                  city: doc.location?.city || null,
                  country: doc.location?.country || null,
                  at: now,
                },
              ],
              $slice: -20,
            },
          },
        },
        { upsert: true }
      );
      return { saved: true, upsertedId: result.upsertedId || null };
    }

    const insertRes = await collection.insertOne({ ...doc, createdAt: now });
    return { saved: true, insertedId: insertRes.insertedId };
  } catch (err) {
    if (process.env.NODE_ENV !== "test") {
      console.error("[MongoDB] Failed saving cookie consent:", err?.message);
    }
    return { saved: false, error: err?.message };
  }
}

export async function saveContactRecord(payload) {
  const db = await getDb();
  if (!db) return { saved: false, reason: "no_db" };

  try {
    const now = new Date();
    const res = await db.collection("contact_messages").insertOne({
      inquiryId: cleanString(payload.inquiryId, 64) || null,
      name: cleanString(payload.name, 100),
      email: cleanString(payload.email, 254),
      emailMasked: cleanString(payload.emailMasked, 254),
      topic: cleanString(payload.topic, 120),
      message: cleanString(payload.message, 3000),
      ip: cleanString(payload.ip, 64) || "0.0.0.0",
      ipAnonymized: cleanString(payload.ipAnonymized, 64) || "0.0.0.0",
      location: payload.location || null,
      userAgent: cleanString(payload.userAgent, 300),
      status: "NEW",
      createdAt: now,
    });
    return { saved: true, insertedId: res.insertedId };
  } catch (err) {
    if (process.env.NODE_ENV !== "test") {
      console.error("[MongoDB] Failed saving contact:", err?.message);
    }
    return { saved: false, error: err?.message };
  }
}

export async function saveInquiryRecord(payload) {
  const db = await getDb();
  if (!db) return { saved: false, reason: "no_db" };

  try {
    const now = new Date();
    const res = await db.collection("project_inquiries").insertOne({
      inquiryId: cleanString(payload.inquiryId, 64),
      name: cleanString(payload.name, 100),
      email: cleanString(payload.email, 254),
      emailMasked: cleanString(payload.emailMasked, 254),
      phone: cleanString(payload.phone, 30),
      company: cleanString(payload.company, 100),
      service: cleanString(payload.service, 100),
      budget: cleanString(payload.budget, 64),
      timeline: cleanString(payload.timeline, 64),
      description: cleanString(payload.description, 3000),
      consentAccepted: Boolean(payload.consentAccepted),
      ip: cleanString(payload.ip, 64) || "0.0.0.0",
      ipAnonymized: cleanString(payload.ipAnonymized, 64) || "0.0.0.0",
      location: payload.location || null,
      userAgent: cleanString(payload.userAgent, 300),
      status: "NEW",
      createdAt: now,
    });
    return { saved: true, insertedId: res.insertedId };
  } catch (err) {
    if (process.env.NODE_ENV !== "test") {
      console.error("[MongoDB] Failed saving inquiry:", err?.message);
    }
    return { saved: false, error: err?.message };
  }
}

export async function saveVerifiedLeadRecord(payload) {
  const db = await getDb();
  if (!db) return { saved: false, reason: "no_db" };

  try {
    const now = new Date();
    const email = cleanString(payload.email, 254);
    const collection = db.collection("verified_leads");
    await collection.updateOne(
      { email },
      {
        $set: {
          email,
          emailMasked: cleanString(payload.emailMasked, 254),
          lastPurpose: cleanString(payload.purpose, 64) || "all",
          verified: Boolean(payload.verified),
          ip: cleanString(payload.ip, 64) || "0.0.0.0",
          ipAnonymized: cleanString(payload.ipAnonymized, 64) || "0.0.0.0",
          location: payload.location || null,
          userAgent: cleanString(payload.userAgent, 300),
          updatedAt: now,
        },
        $setOnInsert: { createdAt: now },
        $inc: payload.verified ? { verifiedCount: 1 } : { requestCount: 1 },
      },
      { upsert: true }
    );
    return { saved: true };
  } catch (err) {
    if (process.env.NODE_ENV !== "test") {
      console.error("[MongoDB] Failed saving lead:", err?.message);
    }
    return { saved: false, error: err?.message };
  }
}

export async function saveSecurityEventToDb(event) {
  const db = await getDb();
  if (!db) return { saved: false, reason: "no_db" };

  try {
    await db.collection("security_events").insertOne({
      ...event,
      createdAt: new Date(),
    });
    return { saved: true };
  } catch {
    return { saved: false };
  }
}
