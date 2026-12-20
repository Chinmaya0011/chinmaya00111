"use client";

import { useState, useEffect, useCallback } from "react";
import {
  X,
  FileDown,
  FileText,
  ArrowDownToLine,
  ExternalLink,
  ShieldCheck,
  Lock,
  Loader2,
} from "lucide-react";
import AccessibleModal from "./ui/AccessibleModal";
import EmailVerificationGate from "./EmailVerificationGate";

const RESUME_OPTIONS = [
  {
    id: "ai-appsec",
    label: "AppSec & AI Security",
    title: "Chinmaya Kumar Mishra — AppSec & AI Security Resume",
    focus: "Application Security, Vulnerability Analysis & AI Security.",
    downloadName: "Chinmaya_Kumar_Mishra_AI_AppSec_Resume.pdf",
  },
  {
    id: "appsec",
    label: "Application Security",
    title: "Chinmaya Kumar Mishra — Application Security Resume",
    focus: "Web & API Security Assessments, SAST & Remediation.",
    downloadName: "Chinmaya_Kumar_Mishra_AppSec_Resume.pdf",
  },
];

export default function ResumeModal({ isOpen, onClose }) {
  const [selectedVariant, setSelectedVariant] = useState("ai-appsec");
  const [sessionState, setSessionState] = useState({
    checking: true,
    authenticated: false,
    emailMasked: null,
  });

  const checkSession = useCallback(async () => {
    setSessionState((prev) => ({ ...prev, checking: true }));
    try {
      const res = await fetch("/api/resume/session", { cache: "no-store" });
      const data = await res.json();
      setSessionState({
        checking: false,
        authenticated: Boolean(data?.authenticated),
        emailMasked: data?.emailMasked || null,
      });
    } catch {
      setSessionState({
        checking: false,
        authenticated: false,
        emailMasked: null,
      });
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      checkSession();
    }
  }, [isOpen, checkSession]);

  useEffect(() => {
    const handleUpdate = (e) => {
      if (e?.detail?.success) {
        setSessionState({
          checking: false,
          authenticated: true,
          emailMasked: e.detail.emailMasked || null,
        });
      } else {
        checkSession();
      }
    };
    window.addEventListener("accessSessionUpdated", handleUpdate);
    return () => window.removeEventListener("accessSessionUpdated", handleUpdate);
  }, [checkSession]);

  const handleRevokeSession = async () => {
    try {
      await fetch("/api/resume/session", { method: "DELETE" });
    } catch {
      // Ignore network errors
    }
    setSessionState({ checking: false, authenticated: false, emailMasked: null });
    window.dispatchEvent(new CustomEvent("accessSessionUpdated", { detail: { revoked: true } }));
  };

  const activeResume =
    RESUME_OPTIONS.find((item) => item.id === selectedVariant) || RESUME_OPTIONS[0];

  const previewUrl = `/api/resume/preview?variant=${activeResume.id}`;
  const downloadUrl = `/api/resume/download?variant=${activeResume.id}`;

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="resume-modal-title"
      containerClassName="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#0B0B0D] border border-zinc-700 rounded-[2px] shadow-2xl p-6"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[2px] bg-[#050505] text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
        aria-label="Close resume dialog"
      >
        <X aria-hidden="true" className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 text-zinc-400 font-terminal text-xs uppercase mb-2 pr-12">
        <FileDown aria-hidden="true" className="w-4 h-4 text-white" />
        <span>PROTECTED DOCUMENT // OTP GATE</span>
      </div>

      <h2
        id="resume-modal-title"
        className="text-xl font-semibold text-white tracking-wide mb-4 font-array pr-10"
      >
        Download Resume
      </h2>

      {sessionState.checking ? (
        <div className="py-10 flex flex-col items-center justify-center gap-3 border-y border-zinc-800 text-xs font-terminal text-zinc-400">
          <Loader2 aria-hidden="true" className="w-5 h-5 text-white animate-spin" />
          <span>Checking verification session...</span>
        </div>
      ) : !sessionState.authenticated ? (
        <div className="py-4 border-y border-zinc-800 mb-4">
          <EmailVerificationGate
            purpose="resume"
            title="Email Verification Required"
            description="To protect personal details from automated scraping, verify your email with a one-time code to unlock Resume PDF download and direct contacts."
            onVerified={(data) =>
              setSessionState({
                checking: false,
                authenticated: true,
                emailMasked: data?.emailMasked || null,
              })
            }
          />
        </div>
      ) : (
        <div className="py-4 border-y border-zinc-800 mb-5 space-y-4">
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 text-[11px] font-terminal">
            <span className="flex items-center gap-1.5 text-white">
              <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5" />
              <span>Verified: {sessionState.emailMasked || "Authorized"}</span>
            </span>
            <button
              type="button"
              onClick={handleRevokeSession}
              className="text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <Lock aria-hidden="true" className="w-3 h-3" />
              <span>Lock</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {RESUME_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedVariant(option.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-[2px] text-[11px] font-terminal uppercase tracking-wider border transition-colors ${
                  selectedVariant === option.id
                    ? "bg-white text-[#050505] border-white font-bold"
                    : "bg-[#050505] text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-[2px] bg-[#050505] border border-zinc-700 flex items-center justify-center text-white shrink-0 mt-0.5">
              <FileText aria-hidden="true" className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-sm font-bold text-white font-mono">
                  {activeResume.title}
                </h3>
                <span className="px-2 py-0.5 rounded-[2px] text-[11px] font-terminal border border-zinc-700 bg-[#050505] text-white font-semibold">
                  PDF
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-sans">
                {activeResume.focus}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={downloadUrl}
              download={activeResume.downloadName}
              className="min-h-[42px] flex-1 sm:flex-initial px-4 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-array uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <ArrowDownToLine aria-hidden="true" className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-4 py-2 rounded-[2px] bg-[#050505] hover:bg-zinc-900 border border-zinc-700 text-white text-xs font-array uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
              <span>Preview</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-zinc-500 font-terminal">
        <span>PRIVATE ACCESS // 20 MIN SESSION</span>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] px-3 text-zinc-300 hover:text-white transition-colors"
        >
          Close
        </button>
      </div>
    </AccessibleModal>
  );
}
