import crypto from "crypto";

export function getRawClientIp(request) {
  if (!request?.headers) return "0.0.0.0";
  const headers = request.headers;
  const cfIp = headers.get?.("cf-connecting-ip") || headers["cf-connecting-ip"];
  if (cfIp) return cfIp.trim();

  const forwarded = headers.get?.("x-forwarded-for") || headers["x-forwarded-for"];
  if (forwarded) return forwarded.split(",")[0].trim();

  const realIp = headers.get?.("x-real-ip") || headers["x-real-ip"];
  if (realIp) return realIp.trim();

  return "127.0.0.1";
}

export function maskIp(ip) {
  if (!ip || typeof ip !== "string") return "0.0.0.0";
  if (ip.includes(".")) {
    const parts = ip.split(".");
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.xxx`;
    }
  }
  if (ip === "::1" || ip === "127.0.0.1") return "127.0.0.xxx";
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 8);
}

function isPrivateOrLocalIp(ip) {
  if (!ip || typeof ip !== "string") return true;
  const clean = ip.replace(/^::ffff:/i, "").trim();
  if (
    clean === "127.0.0.1" ||
    clean === "::1" ||
    clean === "0.0.0.0" ||
    clean === "localhost"
  ) {
    return true;
  }
  if (
    clean.startsWith("10.") ||
    clean.startsWith("192.168.") ||
    clean.startsWith("fc") ||
    clean.startsWith("fd") ||
    clean.startsWith("fe80:")
  ) {
    return true;
  }
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(clean)) {
    return true;
  }
  return false;
}

function cleanHeaderValue(value, maxLen = 120) {
  if (!value || typeof value !== "string") return null;
  try {
    return decodeURIComponent(value).replace(/[<>]/g, "").trim().slice(0, maxLen) || null;
  } catch {
    return value.replace(/[<>]/g, "").trim().slice(0, maxLen) || null;
  }
}

const GEO_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour per public IP
const globalGeoCache = globalThis._portfolioGeoCache || new Map();
globalThis._portfolioGeoCache = globalGeoCache;

async function fetchPublicIpGeo(ip) {
  if (isPrivateOrLocalIp(ip)) return null;

  const cached = globalGeoCache.get(ip);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1200);
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.success === false) return null;
    const geoData = {
      country: cleanHeaderValue(data.country, 80),
      countryCode: cleanHeaderValue(data.country_code, 10),
      region: cleanHeaderValue(data.region, 80),
      city: cleanHeaderValue(data.city, 80),
      postal: cleanHeaderValue(data.postal, 24),
      latitude: typeof data.latitude === "number" ? data.latitude : null,
      longitude: typeof data.longitude === "number" ? data.longitude : null,
      timezone: cleanHeaderValue(data.timezone?.id, 64),
      isp: cleanHeaderValue(data.connection?.isp || data.connection?.org, 120),
      source: "ipwho.is",
    };

    if (globalGeoCache.size >= 500) {
      const oldestKey = globalGeoCache.keys().next().value;
      globalGeoCache.delete(oldestKey);
    }
    globalGeoCache.set(ip, { data: geoData, expiresAt: Date.now() + GEO_CACHE_TTL_MS });
    return geoData;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Extracts client IP, User-Agent, and best-effort geolocation from proxy/CDN headers
 * with a non-blocking public IP lookup fallback.
 */
export async function extractVisitorContext(request, clientMeta = {}) {
  const ip = getRawClientIp(request);
  const ipAnonymized = maskIp(ip);
  const headers = request?.headers;

  const userAgent =
    cleanHeaderValue(headers?.get?.("user-agent") || headers?.["user-agent"], 300) ||
    "unknown";

  const headerCountry = cleanHeaderValue(
    headers?.get?.("x-vercel-ip-country") ||
      headers?.get?.("cf-ipcountry") ||
      headers?.["x-vercel-ip-country"] ||
      headers?.["cf-ipcountry"],
    16
  );
  const headerRegion = cleanHeaderValue(
    headers?.get?.("x-vercel-ip-country-region") ||
      headers?.get?.("cf-region") ||
      headers?.["x-vercel-ip-country-region"],
    64
  );
  const headerCity = cleanHeaderValue(
    headers?.get?.("x-vercel-ip-city") ||
      headers?.get?.("cf-ipcity") ||
      headers?.["x-vercel-ip-city"],
    80
  );
  const headerLat = headers?.get?.("x-vercel-ip-latitude") || headers?.get?.("cf-iplatitude");
  const headerLon = headers?.get?.("x-vercel-ip-longitude") || headers?.get?.("cf-iplongitude");
  const headerTz = cleanHeaderValue(
    headers?.get?.("x-vercel-ip-timezone") || headers?.get?.("cf-timezone"),
    64
  );

  let location = {
    country: headerCountry,
    countryCode: headerCountry && headerCountry.length <= 3 ? headerCountry : null,
    region: headerRegion,
    city: headerCity,
    postal: null,
    latitude: headerLat ? Number(headerLat) : null,
    longitude: headerLon ? Number(headerLon) : null,
    timezone: headerTz || cleanHeaderValue(clientMeta?.timezone, 64),
    isp: null,
    source: headerCountry || headerCity ? "edge_headers" : isPrivateOrLocalIp(ip) ? "local_network" : "unknown",
  };

  if (!headerCountry && !headerCity && !isPrivateOrLocalIp(ip)) {
    const geo = await fetchPublicIpGeo(ip);
    if (geo) {
      location = {
        ...location,
        ...geo,
        timezone: geo.timezone || location.timezone,
      };
    }
  }

  return {
    ip,
    ipAnonymized,
    userAgent,
    location,
  };
}
