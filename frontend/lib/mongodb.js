import { MongoClient } from "mongodb";

const DEFAULT_DB_NAME = "chinmaya_portfolio";

function resolveDbName(uri) {
  if (process.env.MONGODB_DB_NAME && process.env.MONGODB_DB_NAME.trim()) {
    return process.env.MONGODB_DB_NAME.trim();
  }
  try {
    const parsed = new URL(uri);
    const pathname = parsed.pathname.replace(/^\/+/, "").trim();
    const candidate = pathname ? decodeURIComponent(pathname.split("/")[0]) : "";
    if (
      candidate &&
      !["yourdbname", "dbname", "database"].includes(candidate.toLowerCase())
    ) {
      return candidate;
    }
  } catch {
    // Fallback for custom connection strings
  }
  return DEFAULT_DB_NAME;
}

const globalForMongo = globalThis;

async function ensureIndexes(db) {
  if (globalForMongo._mongoIndexesReady) return;
  if (globalForMongo._mongoIndexesPromise) {
    return globalForMongo._mongoIndexesPromise;
  }

  globalForMongo._mongoIndexesPromise = Promise.all([
    db.collection("cookie_consents").createIndex({ createdAt: -1 }),
    db.collection("cookie_consents").createIndex({ visitorId: 1 }),
    db.collection("contact_messages").createIndex({ createdAt: -1 }),
    db.collection("contact_messages").createIndex({ email: 1 }),
    db.collection("project_inquiries").createIndex({ createdAt: -1 }),
    db.collection("project_inquiries").createIndex({ inquiryId: 1 }),
    db.collection("verified_leads").createIndex({ updatedAt: -1 }),
    db.collection("verified_leads").createIndex({ email: 1 }),
    db.collection("security_events").createIndex({ timestamp: -1 }),
    db.collection("admin_users").createIndex({ usernameLower: 1 }, { unique: true }),
    db.collection("admin_sessions").createIndex({ tokenHash: 1 }, { unique: true }),
    db.collection("admin_sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ])
    .then(() => {
      globalForMongo._mongoIndexesReady = true;
    })
    .catch(() => {
      globalForMongo._mongoIndexesPromise = null;
    });

  return globalForMongo._mongoIndexesPromise;
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri || typeof uri !== "string" || !uri.trim()) {
    return null;
  }

  try {
    if (!globalForMongo._mongoClientPromise) {
      const client = new MongoClient(uri.trim(), {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
      });
      globalForMongo._mongoClientPromise = client.connect().catch((err) => {
        globalForMongo._mongoClientPromise = null;
        throw err;
      });
    }

    const client = await globalForMongo._mongoClientPromise;
    const db = client.db(resolveDbName(uri.trim()));
    await ensureIndexes(db);
    return db;
  } catch (err) {
    if (process.env.NODE_ENV !== "test") {
      console.error("[MongoDB] Connection unavailable:", err?.message || "unknown error");
    }
    return null;
  }
}
