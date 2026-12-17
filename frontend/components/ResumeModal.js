"use client";

import { X, FileDown, FileText, ArrowDownToLine, ExternalLink } from "lucide-react";
import AccessibleModal from "./ui/AccessibleModal";

const resume = {
  id: "ai-appsec",
  title: "Chinmaya Kumar Mishra — Resume",
  focus:
    "Full-Stack Development, Application Security, and AI developer tools experience across Secure Code LLC, Metadee AI, and client projects.",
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
      containerClassName="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-[#E7E5E0] rounded-2xl shadow-2xl p-6 md:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#FAF9F6] text-[#5C5B56] hover:text-[#171717] border border-[#E7E5E0] transition-colors"
        aria-label="Close resume dialog"
      >
        <X aria-hidden="true" className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 text-[#444444] font-mono text-xs font-bold uppercase mb-2 pr-12">
        <FileDown aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
        <span>Resume // PDF</span>
      </div>

      <h2 id="resume-modal-title" className="text-xl md:text-2xl font-bold text-[#171717] tracking-tight mb-2 font-sans pr-10">
        Download Resume
      </h2>

      <p className="text-xs sm:text-sm text-[#555555] mb-5 leading-relaxed font-sans">
        Preview or download my latest resume in PDF format.
      </p>

      <div className="py-4 border-y border-[#E7E5E0] mb-5">
        <div className="flex items-start gap-3.5 mb-4">
          <div className="w-9 h-9 rounded-lg bg-[#365CF5]/10 border border-[#365CF5]/20 flex items-center justify-center text-[#2548D9] shrink-0 mt-0.5">
            <FileText aria-hidden="true" className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-sm font-bold text-[#171717] font-mono">
                {resume.title}
              </h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono border border-[#E7E5E0] bg-[#FAF9F6] text-[#444444] font-semibold">
                {resume.badge}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed font-sans">
              {resume.focus}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pl-0 sm:pl-12">
          <a
            href={resume.downloadUrl}
            download={resume.downloadName}
            className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-bold transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <ArrowDownToLine aria-hidden="true" className="w-4 h-4" />
            <span>Download PDF</span>
          </a>

          <a
            href={resume.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FAF9F6] hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#171717] text-xs font-mono font-medium transition-colors flex items-center justify-center gap-2"
          >
            <ExternalLink aria-hidden="true" className="w-3 h-3 text-[#555555]" />
            <span>Preview</span>
          </a>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#5C5B56] font-mono">
        <span className="uppercase">Format: PDF</span>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] px-3 text-[#555555] hover:text-[#171717] transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </AccessibleModal>
  );
}
