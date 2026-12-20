import crypto from "crypto";
import fs from "fs";
import path from "path";

// Local persistence paths (server-only, gitignored)
const DATA_DIR = path.join(process.cwd(), ".security-data");
const STORE_FILE = path.join(DATA_DIR, "store.json");
const SECRETS_FILE = path.join(DATA_DIR, ".secrets.json");

// Ensure data directory exists before resolving secrets
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
} catch {
  // Graceful fallback for read-only environments
}

/**
 * Loads or generates cryptographically random server-side secrets.
 * Prefers environment variables; falls back to persisted random secrets on disk
 * rather than static source literals.
 */
function resolveServerSecrets() {
  let envOtp = process.env.OTP_SECRET;
  let envSession = process.env.SESSION_SECRET;
  if (envOtp && envOtp.length >= 32 && envSession && envSession.length >= 32) {
    return { otpSecret: envOtp, sessionSecret: envSession };
  }

  try {
    if (fs.existsSync(SECRETS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(SECRETS_FILE, "utf-8"));
      if (parsed?.otpSecret && parsed?.sessionSecret) {
        return {
          otpSecret: envOtp || parsed.otpSecret,
          sessionSecret: envSession || parsed.sessionSecret,
        };
      }
    }
  } catch {
    // Regenerate on read error
  }

  const generated = {
    otpSecret: envOtp || crypto.randomBytes(32).toString("hex"),
    sessionSecret: envSession || crypto.randomBytes(32).toString("hex"),
  };

  try {
    fs.writeFileSync(SECRETS_FILE, JSON.stringify(generated, null, 2), {
      encoding: "utf-8",
      mode: 0o600,
    });
  } catch {
    // Keep process-memory secrets in read-only runtimes
  }

  return generated;
}

const { otpSecret: OTP_SECRET, sessionSecret: SESSION_SECRET } = resolveServerSecrets();

// In-memory data structures
const verifications = new Map();
const sessions = new Map();
const oneTimeTokens = new Map();
const rateLimits = new Map();

// Load persisted state if exists
function loadState() {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf-8");
      const data = JSON.parse(raw);
      const now = Date.now();

      if (Array.isArray(data.verifications)) {
        for (const item of data.verifications) {
          if (item.expiresAt > now) {
            verifications.set(item.id, item);
          }
        }
      }

      if (Array.isArray(data.sessions)) {
        for (const item of data.sessions) {
          if (item.expiresAt > now && !item.revokedAt) {
            sessions.set(item.sessionTokenHash, item);
          }
        }
      }

      if (Array.isArray(data.oneTimeTokens)) {
        for (const item of data.oneTimeTokens) {
          if (item.expiresAt > now && !item.consumedAt) {
            oneTimeTokens.set(item.tokenHash, item);
          }
        }
      }
    }
  } catch (err) {
    // Ignore corrupt store file and start fresh
  }
}

// Persist state to disk safely
function saveState() {
  try {
    const now = Date.now();
    const verificationsArr = [];
    for (const v of verifications.values()) {
      if (v.expiresAt > now) verificationsArr.push(v);
    }

    const sessionsArr = [];
    for (const s of sessions.values()) {
      if (s.expiresAt > now && !s.revokedAt) sessionsArr.push(s);
    }

    const tokensArr = [];
    for (const t of oneTimeTokens.values()) {
      if (t.expiresAt > now && !t.consumedAt) tokensArr.push(t);
    }

    const payload = JSON.stringify(
      { verifications: verificationsArr, sessions: sessionsArr, oneTimeTokens: tokensArr },
      null,
      2
    );
    fs.writeFileSync(STORE_FILE, payload, "utf-8");
  } catch (err) {
    // Silently continue if filesystem write is restricted
  }
}

// Initialize state
loadState();

// Clean up expired items periodically (every 5 minutes)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [id, item] of verifications.entries()) {
      if (item.expiresAt <= now) verifications.delete(id);
    }
    for (const [hash, item] of sessions.entries()) {
      if (item.expiresAt <= now || item.revokedAt) sessions.delete(hash);
    }
    for (const [hash, item] of oneTimeTokens.entries()) {
      if (item.expiresAt <= now || item.consumedAt) oneTimeTokens.delete(hash);
    }
    for (const [key, item] of rateLimits.entries()) {
      if (item.resetAt <= now) rateLimits.delete(key);
    }
    saveState();
  }, 5 * 60 * 1000).unref?.();
}

/**
 * Normalizes email address for consistent comparison and verification.
 */
export function normalizeEmail(email) {
  if (typeof email !== "string") return "";
  return email.trim().toLowerCase();
}

/**
 * Validates email format according to RFC 5322 standard constraints.
 */
export function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  if (email.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email);
}

/**
 * Creates privacy-preserving masked email representation for logs and UI.
 */
export function maskEmail(email) {
  if (!email || !email.includes("@")) return "un***@unknown";
  const [local, domain] = email.split("@");
  const visibleChars = Math.min(2, local.length);
  const maskedLocal = local.slice(0, visibleChars) + "***";
  return `${maskedLocal}@${domain}`;
}

/**
 * Hashes OTP using HMAC-SHA256 with server-side secret.
 */
export function hashOtp(otp, transactionId) {
  return crypto
    .createHmac("sha256", OTP_SECRET)
    .update(`${otp}:${transactionId}`)
    .digest("hex");
}

/**
 * Hashes session tokens using SHA-256 for server-side index lookup.
 */
export function hashSessionToken(token) {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(token)
    .digest("hex");
}

/**
 * Constant-time comparison preventing timing side-channel attacks.
 */
export function timingSafeCompare(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a, "utf-8");
  const bufB = Buffer.from(b, "utf-8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Validates that state-changing API requests originate from the same host (CSRF defense).
 */
export function verifySameOrigin(request) {
  if (!request?.headers) return false;
  const origin = request.headers.get?.("origin") || request.headers["origin"];
  const host = request.headers.get?.("host") || request.headers["host"];
  if (!origin) return true; // Non-browser / same-origin fetch without Origin header
  try {
    const parsedOrigin = new URL(origin);
    if (!host) return true;
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

/**
 * Generates cryptographically secure random session tokens.
 */
export function generateSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * Generates cryptographically secure 6-digit numeric OTP.
 */
export function generateOtp() {
  return crypto.randomInt(100000, 1000000).toString();
}

/**
 * Sliding window rate limiter.
 * @param {string} key - Identifier (e.g. `ip:127.0.0.1` or `email:user@domain.com`)
 * @param {number} limit - Maximum allowed requests in window
 * @param {number} windowMs - Window duration in milliseconds
 */
export function checkRateLimit(key, limit, windowMs) {
  const now = Date.now();
  const entry = rateLimits.get(key) || { count: 0, resetAt: now + windowMs };

  if (now > entry.resetAt) {
    entry.count = 1;
    entry.resetAt = now + windowMs;
    rateLimits.set(key, entry);
    return { allowed: true, remaining: limit - 1, resetAt: entry.resetAt };
  }

  if (entry.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  rateLimits.set(key, entry);
  return { allowed: true, remaining: limit - entry.count, resetAt: entry.resetAt };
}

/**
 * Creates a new OTP verification transaction.
 */
export function createVerificationTransaction(email) {
  const normalized = normalizeEmail(email);
  const transactionId = crypto.randomBytes(16).toString("hex");
  const otp = generateOtp();
  const otpHash = hashOtp(otp, transactionId);
  const now = Date.now();
  const expiresAt = now + 5 * 60 * 1000; // 5 minutes validity

  const transaction = {
    id: transactionId,
    emailNormalized: normalized,
    emailMasked: maskEmail(normalized),
    otpHash,
    createdAt: now,
    expiresAt,
    attempts: 0,
    maxAttempts: 5,
    resendCount: 0,
    maxResends: 3,
    lastResendAt: now,
    completed: false,
    verifiedAt: null
  };

  verifications.set(transactionId, transaction);
  saveState();

  return { transactionId, otp, expiresAt, maskedEmail: transaction.emailMasked };
}

/**
 * Retrieves a verification transaction by ID.
 */
export function getVerificationTransaction(transactionId) {
  if (!transactionId || typeof transactionId !== "string") return null;
  return verifications.get(transactionId) || null;
}

/**
 * Resends OTP for an existing active transaction with cooldown enforcement.
 */
export function resendOtpForTransaction(transactionId) {
  const transaction = verifications.get(transactionId);
  if (!transaction) {
    return { success: false, error: "Verification session not found or expired." };
  }

  const now = Date.now();
  if (now > transaction.expiresAt || transaction.completed) {
    return { success: false, error: "Verification session has expired. Please restart." };
  }

  if (transaction.resendCount >= transaction.maxResends) {
    return { success: false, error: "Maximum resend limit reached. Please restart request." };
  }

  // 60-second cooldown between resends
  const cooldownMs = 60 * 1000;
  const timeSinceLast = now - transaction.lastResendAt;
  if (timeSinceLast < cooldownMs) {
    const remainingSeconds = Math.ceil((cooldownMs - timeSinceLast) / 1000);
    return { success: false, error: `Please wait ${remainingSeconds}s before requesting a new code.` };
  }

  const newOtp = generateOtp();
  transaction.otpHash = hashOtp(newOtp, transactionId);
  transaction.expiresAt = now + 5 * 60 * 1000; // Reset 5-minute expiry
  transaction.resendCount += 1;
  transaction.lastResendAt = now;
  transaction.attempts = 0; // Reset attempts for new code

  saveState();

  return {
    success: true,
    otp: newOtp,
    expiresAt: transaction.expiresAt,
    maskedEmail: transaction.emailMasked
  };
}

/**
 * Verifies submitted OTP against transaction hash with constant-time equality check.
 * Rejects expired, replayed, or brute-forced transactions.
 */
export function verifyOtpForTransaction(transactionId, inputOtp) {
  const cleanedOtp = String(inputOtp || "").trim();
  const now = Date.now();

  if (!/^\d{6}$/.test(cleanedOtp)) {
    return { success: false, error: "Verification code must be 6 numeric digits." };
  }

  const transaction = verifications.get(transactionId);
  if (!transaction) {
    return { success: false, error: "Verification session not found or expired." };
  }

  if (now > transaction.expiresAt) {
    verifications.delete(transactionId);
    saveState();
    return { success: false, error: "Verification code has expired. Please request a new code." };
  }

  if (transaction.completed) {
    return { success: false, error: "This verification code has already been used." };
  }

  if (transaction.attempts >= transaction.maxAttempts) {
    verifications.delete(transactionId);
    saveState();
    return { success: false, error: "Too many incorrect attempts. Session locked for security." };
  }

  const candidateHash = hashOtp(cleanedOtp, transactionId);
  const isHashMatch = timingSafeCompare(candidateHash, transaction.otpHash);

  if (!isHashMatch) {
    transaction.attempts += 1;
    const remaining = transaction.maxAttempts - transaction.attempts;
    saveState();
    if (remaining <= 0) {
      verifications.delete(transactionId);
      saveState();
      return { success: false, error: "Too many incorrect attempts. Session invalidated." };
    }
    return { success: false, error: `Invalid code. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.` };
  }

  // Mark transaction completed immediately (prevents replay attacks)
  transaction.completed = true;
  transaction.verifiedAt = now;
  saveState();

  return { success: true, email: transaction.emailNormalized };
}

export const ACCESS_SESSION_TTL_MS = 5 * 60 * 1000; // 5 minutes validity

/**
 * Creates an authorized access session (valid for 5 minutes).
 */
export function createResumeAccessSession(verificationId, email) {
  const sessionToken = generateSessionToken();
  const tokenHash = hashSessionToken(sessionToken);
  const now = Date.now();
  const expiresAt = now + ACCESS_SESSION_TTL_MS;

  const session = {
    id: crypto.randomBytes(12).toString("hex"),
    sessionTokenHash: tokenHash,
    verificationId,
    emailNormalized: normalizeEmail(email),
    createdAt: now,
    expiresAt,
    revokedAt: null
  };

  sessions.set(tokenHash, session);
  saveState();

  return { sessionToken, expiresAt, id: session.id };
}

/**
 * Validates session token from HttpOnly cookie.
 */
export function validateResumeAccessSession(sessionToken) {
  if (!sessionToken || typeof sessionToken !== "string") {
    return { valid: false, reason: "No session token provided." };
  }

  const tokenHash = hashSessionToken(sessionToken);
  const session = sessions.get(tokenHash);

  if (!session) {
    return { valid: false, reason: "Session not found or invalid." };
  }

  const now = Date.now();
  if (now > session.expiresAt) {
    sessions.delete(tokenHash);
    saveState();
    return { valid: false, reason: "Session expired." };
  }

  if (session.revokedAt) {
    return { valid: false, reason: "Session has been revoked." };
  }

  return { valid: true, session };
}

/**
 * Revokes an existing session token.
 */
export function revokeResumeAccessSession(sessionToken) {
  if (!sessionToken || typeof sessionToken !== "string") return false;
  const tokenHash = hashSessionToken(sessionToken);
  const session = sessions.get(tokenHash);
  if (session) {
    session.revokedAt = Date.now();
    for (const [tHash, tEntry] of oneTimeTokens.entries()) {
      if (tEntry.sessionId === session.id) {
        oneTimeTokens.delete(tHash);
      }
    }
    saveState();
    return true;
  }
  return false;
}

/**
 * Issues a single-use, 90-second cryptographically random URL token
 * bound to an active verified session, variant, and action ("preview" | "download").
 */
export function issueOneTimeResumeToken({ sessionId, emailNormalized, variant, action }) {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(token);
  const now = Date.now();
  const expiresAt = now + 90 * 1000;

  // Invalidate any older unused token for the exact same session & action
  for (const [existingHash, entry] of oneTimeTokens.entries()) {
    if (entry.sessionId === sessionId && entry.action === action) {
      oneTimeTokens.delete(existingHash);
    }
  }

  oneTimeTokens.set(tokenHash, {
    tokenHash,
    sessionId,
    emailNormalized: normalizeEmail(emailNormalized),
    variant,
    action,
    createdAt: now,
    expiresAt,
    consumedAt: null,
  });

  saveState();
  return { token, expiresAt };
}

/**
 * Consumes a single-use resume URL token atomically (burns it on first read).
 * Prevents URL sharing, bookmarking, or replay attacks.
 */
export function consumeOneTimeResumeToken({ token, sessionId, action }) {
  if (!token || typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token.trim())) {
    return { valid: false, reason: "Missing or invalid one-time access token." };
  }

  const tokenHash = hashSessionToken(token.trim());
  const entry = oneTimeTokens.get(tokenHash);

  if (!entry) {
    return { valid: false, reason: "One-time token already used, expired, or invalid." };
  }

  const now = Date.now();
  if (entry.consumedAt) {
    oneTimeTokens.delete(tokenHash);
    saveState();
    return { valid: false, reason: "One-time token has already been consumed." };
  }

  if (now > entry.expiresAt) {
    oneTimeTokens.delete(tokenHash);
    saveState();
    return { valid: false, reason: "One-time token has expired." };
  }

  if (entry.sessionId !== sessionId) {
    return { valid: false, reason: "Token is not bound to this verified session." };
  }

  if (entry.action !== action) {
    return { valid: false, reason: "Token is not valid for this endpoint action." };
  }

  // Burn immediately so no concurrent or subsequent request can reuse this token
  entry.consumedAt = now;
  oneTimeTokens.delete(tokenHash);
  saveState();

  return {
    valid: true,
    variant: entry.variant,
    emailNormalized: entry.emailNormalized,
  };
}

// -----------------------------------------------------------------------------
// PROJECT INQUIRY VALIDATION & STORAGE (Zero-Trust Form Processing)
// -----------------------------------------------------------------------------

const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

export const VALID_SERVICES = [
  "Web Application Development",
  "Android Application Development",
  "Application Security Assessment",
  "API Penetration Testing",
  "Secure Code Review",
  "Other"
];

export const VALID_BUDGETS = [
  "Below ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Not decided yet"
];

export const VALID_TIMELINES = [
  "ASAP",
  "Within 2 weeks",
  "Within 1 month",
  "1–3 months",
  "Flexible"
];

/**
 * Strips dangerous HTML tags and limits length for untrusted input.
 */
export function sanitizeText(input, maxLen = 1000) {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>]/g, "") // strip angle brackets
    .trim()
    .slice(0, maxLen);
}

/**
 * Securely persists project inquiries server-side only in .security-data/inquiries.json.
 * Inquiries are never exposed through public client endpoints.
 */
export function saveProjectInquiry(inquiryData) {
  const id = crypto.randomBytes(12).toString("hex");
  const now = Date.now();

  const record = {
    id,
    receivedAt: new Date(now).toISOString(),
    name: sanitizeText(inquiryData.name, 100),
    email: normalizeEmail(inquiryData.email),
    phone: sanitizeText(inquiryData.phone || "", 30),
    company: sanitizeText(inquiryData.company || "", 100),
    service: inquiryData.service,
    budget: inquiryData.budget || "Not specified",
    timeline: inquiryData.timeline || "Not specified",
    description: sanitizeText(inquiryData.description, 3000),
    ip: inquiryData.ip || "unknown",
    status: "NEW"
  };

  try {
    let list = [];
    if (fs.existsSync(INQUIRIES_FILE)) {
      const raw = fs.readFileSync(INQUIRIES_FILE, "utf-8");
      list = JSON.parse(raw);
      if (!Array.isArray(list)) list = [];
    }
    list.unshift(record);
    if (list.length > 500) list = list.slice(0, 500);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    // Non-fatal filesystem fallback
  }

  return { success: true, inquiryId: id };
}
