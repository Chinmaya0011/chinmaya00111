"use client";

import { X, FileDown, ShieldCheck, Cpu, Layers, ArrowDownToLine, ExternalLink } from "lucide-react";
import AccessibleModal from "./ui/AccessibleModal";

const resumes = [
  {
    id: "ai-appsec",
    title: "AI Application Security Engineer CV",
    focus: "LLM vulnerability analysis, RAG security, Semgrep SAST workflows, and full-stack security tooling.",
    previewUrl: "/api/resume/preview?variant=ai-appsec",
    downloadUrl: "/api/resume/download?variant=ai-appsec",
    downloadName: "Chinmaya_AI_AppSec_Resume.pdf",
    badge: "AI + AppSec",
    icon: Cpu,
  },
  {
    id: "appsec",
    title: "Application Security Engineer CV",
    focus: "Secure code review, OWASP Top 10 / BOLA mitigation, API authentication, and vulnerability assessment.",
    previewUrl: "/api/resume/preview?variant=appsec",
    downloadUrl: "/api/resume/download?variant=appsec",
    downloadName: "Chinmaya_AppSec_Resume.pdf",
    badge: "AppSec",
    icon: ShieldCheck,
  },
  {
    id: "fullstack",
    title: "AI Full-Stack Engineer CV",
    focus: "Next.js, React, Node.js/Express, MongoDB, RAG pipelines, and multi-tenant web architecture.",
    previewUrl: "/api/resume/preview?variant=fullstack",
    downloadUrl: "/api/resume/download?variant=fullstack",
    downloadName: "Chinmaya_AI_FullStack_Resume.pdf",
    badge: "Full-Stack",
    icon: Layers,
  },
];

export default function ResumeModal({ isOpen, onClose }) {
  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="resume-modal-title"
      containerClassName="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-[#E7E5E0] rounded-2xl shadow-2xl p-6 md:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#FAF9F6] text-[#5C5B56] hover:text-[#171717] border border-[#E7E5E0] transition-colors"
        aria-label="Close resume dialog"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 text-[#2548D9] font-mono text-xs font-bold mb-2 pr-12">
        <FileDown className="w-4 h-4" />
        <span>CURRICULUM VITAE // ROLE-TAILORED PDF</span>
      </div>

      <h2 id="resume-modal-title" className="text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight mb-2 font-sans pr-10">
        Download Engineering CV
      </h2>

      <p className="text-xs sm:text-sm text-[#555555] mb-5 leading-relaxed font-sans">
        Select the resume version aligned with your open role—each PDF covers verified experience at Secure Code LLC, Metadee AI, and full-stack security builds.
      </p>

      <div className="divide-y divide-[#E7E5E0] border-y border-[#E7E5E0] mb-5">
        {resumes.map((resume) => {
          const Icon = resume.icon;
          return (
            <div key={resume.id} className="py-4 first:pt-3 last:pb-3">
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#365CF5]/10 border border-[#365CF5]/20 flex items-center justify-center text-[#2548D9] shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="text-sm font-bold text-[#171717] font-mono">
                      {resume.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono border border-[#365CF5]/25 bg-[#365CF5]/10 text-[#2548D9] font-semibold">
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
                  <ArrowDownToLine className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={resume.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FAF9F6] hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#171717] text-xs font-mono font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#555555]" />
                  <span>Preview</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-[#5C5B56] font-mono">
        <span>FORMAT: PDF</span>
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
