import crypto from "crypto";
import { getDb } from "./mongodb.js";
import { hashSessionToken, timingSafeCompare } from "./securityStore.js";

export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

export function hashAdminPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyAdminPassword(password, storedHash) {
  if (
    typeof password !== "string" ||
    typeof storedHash !== "string" ||
    !storedHash.includes(":")
  ) {
    return false;
  }
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const storedBuf = Buffer.from(keyHex, "hex");
    if (derived.length !== storedBuf.length) return false;
    return crypto.timingSafeEqual(derived, storedBuf);
  } catch {
    return false;
  }
}

/**
 * Seeds or updates the single owner admin account from environment variables only.
 * Never embeds credentials in source code.
 */
export async function seedOwnerAdmin(dbArg = null) {
  const db = dbArg || (await getDb());
  if (!db) {
    throw new Error("MongoDB connection unavailable for admin seeding.");
  }

  const username = (process.env.ADMIN_USERNAME || "").trim();
  const password = process.env.ADMIN_PASSWORD || "";

  if (!username || !password) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD must be configured in .env.");
  }

  const usernameLower = username.toLowerCase();
  const passwordHash = hashAdminPassword(password);
  const now = new Date();

  await db.collection("admin_users").updateOne(
    { usernameLower },
    {
      $set: {
        username,
        usernameLower,
        passwordHash,
        role: "owner",
        updatedAt: now,
      },
      $setOnInsert: {
        createdAt: now,
      },
    },
    { upsert: true }
  );

  return { username, role: "owner" };
}

export async function authenticateAdminCredentials({ username, password, ip, userAgent }) {
  const cleanUser = typeof username === "string" ? username.trim() : "";
  const cleanPass = typeof password === "string" ? password : "";

  if (!cleanUser || !cleanPass) {
    return { authenticated: false, error: "Invalid credentials." };
  }

  const db = await getDb();
  if (!db) {
    return { authenticated: false, error: "Database service unavailable.", status: 503 };
  }

  const usersCol = db.collection("admin_users");
  const count = await usersCol.countDocuments();
  if (count === 0 && process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    await seedOwnerAdmin(db);
  }

  const user = await usersCol.findOne({ usernameLower: cleanUser.toLowerCase() });
  if (!user || !timingSafeCompare(cleanUser.toLowerCase(), user.usernameLower || "")) {
    return { authenticated: false, error: "Invalid credentials." };
  }

  if (!verifyAdminPassword(cleanPass, user.passwordHash)) {
    return { authenticated: false, error: "Invalid credentials." };
  }

  const sessionToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(sessionToken);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + ADMIN_SESSION_TTL_MS);

  await db.collection("admin_sessions").insertOne({
    sessionId: crypto.randomBytes(12).toString("hex"),
    tokenHash,
    username: user.username,
    role: user.role || "owner",
    ip: ip || "0.0.0.0",
    userAgent: typeof userAgent === "string" ? userAgent.slice(0, 300) : "unknown",
    createdAt: now,
    expiresAt,
    revokedAt: null,
  });

  await usersCol.updateOne({ _id: user._id }, { $set: { lastLoginAt: now } });

  return {
    authenticated: true,
    sessionToken,
    expiresAt: expiresAt.toISOString(),
    user: {
      username: user.username,
      role: user.role || "owner",
    },
  };
}

export async function validateAdminSession(sessionToken) {
  if (!sessionToken || typeof sessionToken !== "string" || !/^[a-f0-9]{64}$/.test(sessionToken)) {
    return { valid: false };
  }

  const db = await getDb();
  if (!db) return { valid: false };

  const tokenHash = hashSessionToken(sessionToken);
  const session = await db.collection("admin_sessions").findOne({ tokenHash });
  if (!session) return { valid: false };

  const now = new Date();
  if (session.revokedAt || new Date(session.expiresAt) <= now) {
    return { valid: false };
  }

  return {
    valid: true,
    session: {
      sessionId: session.sessionId,
      username: session.username,
      role: session.role || "owner",
      expiresAt: new Date(session.expiresAt).toISOString(),
    },
  };
}

export async function revokeAdminSession(sessionToken) {
  if (!sessionToken || typeof sessionToken !== "string" || !/^[a-f0-9]{64}$/.test(sessionToken)) {
    return false;
  }

  const db = await getDb();
  if (!db) return false;

  const tokenHash = hashSessionToken(sessionToken);
  const res = await db
    .collection("admin_sessions")
    .updateOne({ tokenHash }, { $set: { revokedAt: new Date() } });

  return res.modifiedCount > 0;
}
