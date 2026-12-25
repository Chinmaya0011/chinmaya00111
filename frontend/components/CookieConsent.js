"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cookie, Settings2, X, Lock } from "lucide-react";
import Link from "next/link";
import { useToast } from "./ToastContext";

const CONSENT_STORAGE_KEY = "chinmaya_cookie_consent_v1";
const VISITOR_ID_STORAGE_KEY = "chinmaya_visitor_id_v1";
const SESSION_SYNC_KEY = "chinmaya_cookie_synced_v1";

function getOrCreateVisitorId() {
  try {
    let existing = localStorage.getItem(VISITOR_ID_STORAGE_KEY);
    if (existing) return existing;
    existing =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(VISITOR_ID_STORAGE_KEY, existing);
    return existing;
  } catch {
    return null;
  }
}

function syncConsentToServer({ visitorId, action, analytics, marketing, theme, fontSize }) {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
    const screenSize =
      typeof window !== "undefined" && window.screen
        ? `${window.screen.width}x${window.screen.height}`
        : null;

    fetch("/api/cookies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        visitorId,
        action,
        version: 1,
        preferences: {
          essential: true,
          analytics: Boolean(analytics),
          marketing: Boolean(marketing),
        },
        appearance: { theme, fontSize },
        device: {
          language: typeof navigator !== "undefined" ? navigator.language : null,
          timezone: tz,
          screen: screenSize,
          path: typeof window !== "undefined" ? window.location.pathname : "/",
          referrer: typeof document !== "undefined" ? document.referrer || null : null,
        },
      }),
    })
      .then(() => {
        try {
          sessionStorage.setItem(SESSION_SYNC_KEY, "1");
        } catch {
          // ignore
        }
      })
      .catch(() => {});
  } catch {
    // Non-blocking telemetry sync
  }
}

export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const { toast } = useToast();
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!stored) {
        const timer = setTimeout(() => setIsOpen(true), 1200);
        return () => clearTimeout(timer);
      } else {
        const parsed = JSON.parse(stored);
        const analyticsState = Boolean(parsed.analytics);
        const marketingState = Boolean(parsed.marketing);
        setPreferences({
          essential: true,
          analytics: analyticsState,
          marketing: marketingState,
        });

        const path = typeof window !== "undefined" ? window.location.pathname : "/";
        const alreadySynced = sessionStorage.getItem(SESSION_SYNC_KEY);
        if (!alreadySynced && !path.startsWith("/admin")) {
          syncConsentToServer({
            visitorId: getOrCreateVisitorId(),
            action:
              parsed.action ||
              (analyticsState && marketingState ? "accept_all" : "essential_only"),
            analytics: analyticsState,
            marketing: marketingState,
            theme: localStorage.getItem("portfolio-theme") || "monochrome",
            fontSize: localStorage.getItem("portfolio-font-size") || "standard",
          });
        }
      }
    } catch {
      // LocalStorage unavailable
    }

    const handleReopen = () => {
      setShowPreferences(true);
      setIsOpen(true);
    };

    window.addEventListener("openCookieConsent", handleReopen);
    return () => window.removeEventListener("openCookieConsent", handleReopen);
  }, []);

  const saveConsent = (analyticsState, marketingState, action = "custom") => {
    const payload = {
      version: 1,
      action,
      timestamp: new Date().toISOString(),
      essential: true,
      analytics: analyticsState,
      marketing: marketingState,
    };

    let visitorId = null;
    let theme = "monochrome";
    let fontSize = "standard";

    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
      visitorId = getOrCreateVisitorId();
      theme = localStorage.getItem("portfolio-theme") || "monochrome";
      fontSize = localStorage.getItem("portfolio-font-size") || "standard";
    } catch {
      // Non-blocking
    }

    setPreferences({
      essential: true,
      analytics: analyticsState,
      marketing: marketingState,
    });

    setIsOpen(false);
    setShowPreferences(false);

    if (action === "accept_all") {
      toast.success("All cookie preferences saved.", "Cookies");
    } else if (action === "essential_only") {
      toast.info("Essential security cookies enabled.", "Cookies");
    } else {
      toast.success("Custom cookie preferences saved.", "Cookies");
    }

    syncConsentToServer({
      visitorId,
      action,
      analytics: analyticsState,
      marketing: marketingState,
      theme,
      fontSize,
    });
  };

  const handleAcceptAll = () => saveConsent(true, true, "accept_all");
  const handleRejectOptional = () => saveConsent(false, false, "essential_only");
  const handleSavePreferences = () => saveConsent(preferences.analytics, preferences.marketing, "custom");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-end justify-center p-4 sm:p-6 md:p-8">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full max-w-xl bg-[#0B0B0D] border border-zinc-700 rounded-[2px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] p-5 sm:p-6 overflow-hidden"
        >
          {!showPreferences ? (
            <div>
              <div className="flex items-start justify-between gap-4 mb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[2px] bg-[#050505] text-white flex items-center justify-center shrink-0 border border-zinc-700">
                    <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-terminal text-zinc-400 uppercase tracking-wider block">
                      PRIVACY
                    </span>
                    <h3 className="text-base font-semibold text-white font-display tracking-tight">
                      Consent &amp; Session Controls
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRejectOptional}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[2px] text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
                  aria-label="Dismiss banner"
                >
                  <X aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed mb-5">
                Essential cookies are used strictly for session security. Optional telemetry remains off by default.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowPreferences(true)}
                  className="min-h-[40px] px-3.5 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 hover:border-zinc-600 text-xs font-mono font-semibold text-zinc-300 hover:text-white transition-colors flex items-center justify-center gap-1.5"
                >
                  <Settings2 aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Customize</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRejectOptional}
                    className="min-h-[40px] flex-1 sm:flex-initial px-4 py-2 rounded-[2px] bg-zinc-900 border border-zinc-700 hover:border-white text-xs font-mono font-semibold text-white transition-colors"
                  >
                    Essential Only
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="min-h-[40px] flex-1 sm:flex-initial px-5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-mono font-bold transition-colors"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2 text-xs font-terminal font-semibold text-white uppercase">
                  <Cookie aria-hidden="true" className="w-4 h-4" />
                  <span>Cookie Preferences</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreferences(false)}
                  className="min-h-[38px] px-2 text-xs font-terminal text-zinc-400 hover:text-white"
                >
                  ← Back
                </button>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 mb-5">
                <div className="p-3.5 rounded-[2px] bg-[#050505] border border-zinc-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-white font-mono flex items-center gap-1.5">
                      <Lock aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>Essential &amp; Security Cookies</span>
                    </span>
                    <span className="text-[11px] font-terminal uppercase text-white bg-zinc-900 px-2 py-0.5 rounded-[2px] border border-zinc-700">
                      Always Active
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans">
                    Required for session integrity and security controls.
                  </p>
                </div>

                <div className="p-3.5 rounded-[2px] bg-[#050505] border border-zinc-800">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="cookie-analytics" className="text-xs font-semibold text-white font-mono cursor-pointer">
                      Performance Telemetry
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer min-h-[36px] min-w-[44px] justify-center">
                      <input
                        id="cookie-analytics"
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-zinc-800 rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[6px] after:bg-[#050505] after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:bg-white" />
                    </label>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans">
                    Anonymous responsiveness diagnostics.
                  </p>
                </div>

                <div className="p-3.5 rounded-[2px] bg-[#050505] border border-zinc-800">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="cookie-marketing" className="text-xs font-semibold text-white font-mono cursor-pointer">
                      Referral Context
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer min-h-[36px] min-w-[44px] justify-center">
                      <input
                        id="cookie-marketing"
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-zinc-800 rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[6px] after:bg-[#09090B] after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:bg-white" />
                    </label>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans">
                    External referral attribution. Disabled by default.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <Link
                  href="/cookies"
                  className="min-h-[40px] flex items-center text-xs font-mono text-white hover:underline"
                >
                  Read Cookie Policy →
                </Link>

                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="min-h-[40px] px-5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-mono font-bold transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
