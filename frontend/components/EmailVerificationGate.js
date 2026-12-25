"use client";

import { useState, useEffect } from "react";
import { Mail, Lock, ShieldCheck, ArrowRight, RotateCcw, Loader2, AlertCircle } from "lucide-react";
import { saveClientAccessSession } from "@/lib/accessSessionClient";
import { useToast } from "./ToastContext";

/**
 * Reusable Email OTP verification gate backed by /api/resume/request-otp & /api/resume/verify-otp.
 * Sends a single-use 6-digit code via Nodemailer (Gmail SMTP) and emits `accessSessionUpdated`.
 */
export default function EmailVerificationGate({
  purpose = "all",
  title = "Verify Email to Unlock",
  description = "Enter your email address to receive a 6-digit verification code.",
  onVerified,
  compact = false,
}) {
  const [step, setStep] = useState("email"); // "email" | "otp"
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleRequestOtp = async (e, isResend = false) => {
    if (e) e.preventDefault();
    setError(null);
    setStatusMessage(null);
    setIsLoading(true);

    try {
      const payload = isResend && transactionId
        ? { email: email.trim(), purpose, resendTransactionId: transactionId }
        : { email: email.trim(), purpose };

      const res = await fetch("/api/resume/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        const msg = data.error || "Unable to send verification code.";
        setError(msg);
        toast.error(msg, "Verification Error");
        return;
      }

      setTransactionId(data.transactionId);
      setMaskedEmail(data.maskedEmail || email.trim());
      setStep("otp");
      setCooldown(60);
      const sentMsg = data.message || "Verification code sent to your inbox.";
      setStatusMessage(sentMsg);
      toast.success(sentMsg, "Code Sent");
    } catch {
      const msg = "Network error while requesting verification code.";
      setError(msg);
      toast.error(msg, "Connection Error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/resume/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transactionId,
          otp: otp.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        const msg = data.error || "Verification failed.";
        setError(msg);
        toast.error(msg, "Invalid Code");
        return;
      }

      saveClientAccessSession({
        expiresAt: data.expiresAt,
        emailMasked: data.emailMasked,
      });

      toast.success("Email verified! Access unlocked for 5 minutes.", "Verified");

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("accessSessionUpdated", { detail: data }));
      }
      if (onVerified) {
        onVerified(data);
      }
    } catch {
      const msg = "Network error during code verification.";
      setError(msg);
      toast.error(msg, "Connection Error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-[11px] font-terminal uppercase tracking-wider text-zinc-400">
          <Lock aria-hidden="true" className="w-3.5 h-3.5 text-white shrink-0" />
          <span>{title}</span>
        </div>
        <p className="text-sm font-sans text-zinc-300 leading-relaxed">
          {step === "email"
            ? description
            : `Enter the 6-digit code sent to ${maskedEmail}. Expires in 5 minutes.`}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 rounded-[2px] bg-[#050505] border border-zinc-700 text-xs text-white font-sans flex items-start gap-2"
        >
          <AlertCircle aria-hidden="true" className="w-4 h-4 text-white shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {statusMessage && !error && (
        <div
          role="status"
          className="p-2.5 rounded-[2px] bg-[#050505] border border-zinc-800 text-xs text-zinc-300 font-terminal flex items-center gap-2"
        >
          <ShieldCheck aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {step === "email" ? (
        <form onSubmit={(e) => handleRequestOtp(e, false)} className="space-y-3">
          <div>
            <label
              htmlFor={`verify-email-${purpose}`}
              className="text-[11px] font-terminal uppercase tracking-wider text-zinc-400 block mb-1"
            >
              Your Email Address
            </label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id={`verify-email-${purpose}`}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full min-h-[42px] pl-9 pr-3.5 py-2 rounded-[2px] bg-[#020203] border border-zinc-800 text-sm font-sans text-white placeholder-zinc-600 focus:border-white transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full min-h-[42px] px-4 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-array uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 aria-hidden="true" className="w-4 h-4 animate-spin" />
                <span>Sending Code...</span>
              </>
            ) : (
              <>
                <span>Send Verification Code</span>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-3">
          <div>
            <label
              htmlFor={`verify-otp-${purpose}`}
              className="text-[11px] font-terminal uppercase tracking-wider text-zinc-400 block mb-1"
            >
              6-Digit Email Code
            </label>
            <input
              id={`verify-otp-${purpose}`}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="000000"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[2px] bg-[#020203] border border-zinc-700 text-center text-lg font-mono tracking-[0.45em] text-white placeholder-zinc-700 focus:border-white transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || otp.length !== 6}
            className="w-full min-h-[42px] px-4 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-array uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 aria-hidden="true" className="w-4 h-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                <span>Verify &amp; Unlock</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-between gap-2 pt-1 text-[11px] font-terminal">
            <button
              type="button"
              disabled={isLoading || cooldown > 0}
              onClick={() => handleRequestOtp(null, true)}
              className="min-h-[36px] text-zinc-400 hover:text-white disabled:opacity-50 flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw aria-hidden="true" className="w-3 h-3" />
              <span>{cooldown > 0 ? `Resend in ${cooldown}s` : "Resend Code"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("email");
                setOtp("");
                setError(null);
                setStatusMessage(null);
              }}
              className="min-h-[36px] text-zinc-400 hover:text-white transition-colors"
            >
              Change Email
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
