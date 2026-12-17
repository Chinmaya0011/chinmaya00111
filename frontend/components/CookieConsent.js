"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cookie, Settings2, Check, X, Lock } from "lucide-react";
import Link from "next/link";

const CONSENT_STORAGE_KEY = "chinmaya_cookie_consent_v1";

export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Check if consent has already been granted or customized
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!stored) {
        // Show after slight delay for smooth page entrance
        const timer = setTimeout(() => setIsOpen(true), 1200);
        return () => clearTimeout(timer);
      } else {
        const parsed = JSON.parse(stored);
        setPreferences({
          essential: true,
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing)
        });
      }
    } catch (err) {
      // LocalStorage unavailable
    }

    // Global listener to re-open settings from Footer or Privacy Center
    const handleReopen = () => {
      setShowPreferences(true);
      setIsOpen(true);
    };

    window.addEventListener("openCookieConsent", handleReopen);
    return () => window.removeEventListener("openCookieConsent", handleReopen);
  }, []);

  const saveConsent = (analyticsState, marketingState) => {
    const payload = {
      version: 1,
      timestamp: new Date().toISOString(),
      essential: true,
      analytics: analyticsState,
      marketing: marketingState
    };

    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      // Non-blocking
    }

    setPreferences({
      essential: true,
      analytics: analyticsState,
      marketing: marketingState
    });

    setIsOpen(false);
    setShowPreferences(false);
  };

  const handleAcceptAll = () => saveConsent(true, true);
  const handleRejectOptional = () => saveConsent(false, false);
  const handleSavePreferences = () => saveConsent(preferences.analytics, preferences.marketing);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-end justify-center p-4 sm:p-6 md:p-8">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full max-w-xl bg-white border border-[#E7E5E0] rounded-3xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12)] p-6 sm:p-7 overflow-hidden"
        >
          {!showPreferences ? (
            /* Main Banner View */
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#365CF5]/10 text-[#2548D9] flex items-center justify-center shrink-0 border border-[#365CF5]/20">
                    <ShieldCheck aria-hidden="true" className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#444444] uppercase tracking-wider block">
                      Privacy &amp; Security
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#171717] font-sans tracking-tight">
                      Your Privacy Matters
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRejectOptional}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#5C5B56] hover:text-[#171717] hover:bg-[#FAF9F6] transition-colors"
                  aria-label="Dismiss banner"
                >
                  <X aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-5">
                This website uses essential cookies to provide secure functionality and protected file delivery. Optional analytics are disabled by default and only loaded with your explicit permission.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-4 border-t border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => setShowPreferences(true)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] hover:bg-[#F3F2EE] text-xs font-mono font-semibold text-[#171717] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Settings2 aria-hidden="true" className="w-3 h-3 text-[#555555]" />
                  <span>Customize</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRejectOptional}
                    className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2.5 rounded-lg bg-white border border-[#E7E5E0] hover:bg-[#FAF9F6] text-xs font-mono font-semibold text-[#171717] transition-colors"
                  >
                    Reject Optional
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="min-h-[44px] flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-semibold transition-colors shadow-xs"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Detailed Preferences Panel */
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#444444] uppercase">
                  <Cookie aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                  <span>Cookie Preference Center</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreferences(false)}
                  className="min-h-[44px] px-2 text-xs font-mono text-[#5C5B56] hover:text-[#171717]"
                >
                  ← Back
                </button>
              </div>

              <div className="space-y-3.5 max-h-[320px] overflow-y-auto pr-1 mb-5">
                {/* Essential Cookies Category */}
                <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#171717] font-mono flex items-center gap-1.5">
                      <Lock aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                      <span>Essential &amp; Security Cookies</span>
                    </span>
                    <span className="text-[11px] font-mono font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Always Active
                    </span>
                  </div>
                  <p className="text-[11px] text-[#555555] font-sans leading-relaxed">
                    Strictly required for resume OTP verification sessions, CSRF mitigation, and essential site navigation. Cannot be disabled.
                  </p>
                </div>

                {/* Optional Analytics Cookies */}
                <div className="p-3.5 rounded-2xl bg-white border border-[#E7E5E0]">
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="cookie-analytics" className="text-xs font-bold text-[#171717] font-mono cursor-pointer">
                      Telemetry &amp; Performance Analytics
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer min-h-[44px] min-w-[44px] justify-center">
                      <input
                        id="cookie-analytics"
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-[#D5D3CC] rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-[#2548D9] peer-focus-visible:ring-offset-2 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[6px] after:bg-white after:border-[#85837B] after:border after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:bg-[#365CF5]" />
                    </label>
                  </div>
                  <p className="text-[11px] text-[#555555] font-sans leading-relaxed">
                    Helps understand anonymous page engagement and device responsiveness. Disabled by default.
                  </p>
                </div>

                {/* Optional Marketing Cookies */}
                <div className="p-3.5 rounded-2xl bg-white border border-[#E7E5E0]">
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="cookie-marketing" className="text-xs font-bold text-[#171717] font-mono cursor-pointer">
                      Marketing &amp; Personalization
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer min-h-[44px] min-w-[44px] justify-center">
                      <input
                        id="cookie-marketing"
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-[#D5D3CC] rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-[#2548D9] peer-focus-visible:ring-offset-2 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[6px] after:bg-white after:border-[#85837B] after:border after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:bg-[#365CF5]" />
                    </label>
                  </div>
                  <p className="text-[11px] text-[#555555] font-sans leading-relaxed">
                    External referral tracking and audience insights. Disabled by default.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E7E5E0]">
                <Link
                  href="/cookies"
                  className="min-h-[44px] flex items-center text-xs font-mono text-[#2548D9] hover:underline"
                >
                  Read Cookie Policy →
                </Link>

                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="min-h-[44px] px-5 py-2 rounded-lg bg-[#171717] hover:bg-[#365CF5] text-white text-xs font-mono font-semibold transition-colors"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
