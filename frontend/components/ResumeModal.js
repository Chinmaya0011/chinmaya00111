"use client";

import { X, FileDown, FileText, ArrowDownToLine, ExternalLink } from "lucide-react";
import AccessibleModal from "./ui/AccessibleModal";

const resume = {
  id: "ai-appsec",
  title: "Chinmaya Kumar Mishra — Resume",
  focus: "Application Security, Vulnerability Analysis & Engineering.",
  previewUrl: "/api/resume/preview?variant=ai-appsec",
  downloadUrl: "/api/resume/download?variant=ai-appsec",
  downloadName: "Chinmaya_Kumar_Mishra_Resume.pdf",
  badge: "PDF",
};

export default function ResumeModal({ isOpen, onClose }) {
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
        className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[#09090B] text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
        aria-label="Close resume dialog"
      >
        <X aria-hidden="true" className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 text-zinc-400 font-terminal text-xs uppercase mb-2 pr-12">
        <FileDown aria-hidden="true" className="w-4 h-4 text-white" />
        <span>RESUME // PDF</span>
      </div>

      <h2 id="resume-modal-title" className="text-xl font-semibold text-white tracking-wide mb-4 font-array pr-10">
        Download Resume
      </h2>

      <div className="py-4 border-y border-zinc-800 mb-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shrink-0 mt-0.5">
            <FileText aria-hidden="true" className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-sm font-bold text-white font-mono">
                {resume.title}
              </h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-terminal border border-zinc-700 bg-[#09090B] text-white font-semibold">
                {resume.badge}
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-sans">
              {resume.focus}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={resume.downloadUrl}
            download={resume.downloadName}
            className="min-h-[42px] flex-1 sm:flex-initial px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-[#09090B] text-xs font-mono font-bold transition-colors flex items-center justify-center gap-2"
          >
            <ArrowDownToLine aria-hidden="true" className="w-4 h-4" />
            <span>Download PDF</span>
          </a>

          <a
            href={resume.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-xs font-mono font-medium transition-colors flex items-center justify-center gap-2"
          >
            <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Preview</span>
          </a>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500 font-terminal">
        <span>FORMAT: PDF</span>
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
