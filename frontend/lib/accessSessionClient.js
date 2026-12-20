export const ACCESS_SESSION_STORAGE_KEY = "appsec_verified_access_v1";

/**
 * Persists non-secret verified access expiry metadata in localStorage.
 * The real cryptographic token remains strictly inside the HttpOnly cookie.
 */
export function saveClientAccessSession({ expiresAt, emailMasked }) {
  if (typeof window === "undefined" || !expiresAt) return;
  try {
    window.localStorage.setItem(
      ACCESS_SESSION_STORAGE_KEY,
      JSON.stringify({
        authenticated: true,
        expiresAt: Number(expiresAt),
        emailMasked: emailMasked || null,
      })
    );
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

/**
 * Reads localStorage metadata and auto-clears if the 5-minute TTL has elapsed.
 */
export function readClientAccessSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ACCESS_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.expiresAt || Date.now() >= Number(parsed.expiresAt)) {
      clearClientAccessSession();
      return null;
    }
    return parsed;
  } catch {
    clearClientAccessSession();
    return null;
  }
}

export function clearClientAccessSession() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ACCESS_SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function formatRemainingTime(expiresAt) {
  const diffMs = Math.max(0, Number(expiresAt || 0) - Date.now());
  const totalSeconds = Math.ceil(diffMs / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
