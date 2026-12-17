"use client";

import { X, Github, ExternalLink, Code2, ShieldCheck, AlertCircle, Wrench } from "lucide-react";
import AccessibleModal from "./ui/AccessibleModal";

export default function ProjectModal({ project, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(project)}
      onClose={onClose}
      labelledBy="project-modal-title"
      containerClassName="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-[#E7E5E0] rounded-2xl shadow-xl p-6 md:p-8"
    >
      {project && (
        <>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#FAF9F6] text-[#5C5B56] hover:text-[#171717] border border-[#E7E5E0] transition-colors"
            aria-label="Close project details"
          >
            <X aria-hidden="true" className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 text-[#444444] font-mono text-xs font-bold uppercase mb-2 pr-12">
            <Code2 aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
            <span>Project Specification</span>
          </div>

          <h2 id="project-modal-title" className="text-xl md:text-2xl font-bold text-[#171717] tracking-tight mb-1 font-sans pr-10">
            {project.title}
          </h2>

          {project.subtitle && (
            <p className="text-xs font-mono text-[#444444] font-semibold mb-4">
              {project.subtitle}
            </p>
          )}

          <p className="text-sm text-[#555555] font-sans leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="divide-y divide-[#E7E5E0] border-y border-[#E7E5E0] mb-5">
            {project.problem && (
              <div className="py-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-bold flex items-center gap-1.5 mb-1.5">
                  <AlertCircle aria-hidden="true" className="w-3 h-3 text-[#DC2626]" />
                  <span>Problem Statement</span>
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed font-sans">
                  {project.problem}
                </p>
              </div>
            )}

            {project.implementation && (
              <div className="py-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-bold flex items-center gap-1.5 mb-1.5">
                  <Wrench aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                  <span>Technical Implementation</span>
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed font-sans">
                  {project.implementation}
                </p>
              </div>
            )}

            {project.securityConsiderations && (
              <div className="py-4 bg-[#365CF5]/[0.04] -mx-2 px-2 rounded-lg">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-bold flex items-center gap-1.5 mb-1.5">
                  <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                  <span>Security Notes</span>
                </h3>
                <p className="text-sm text-[#171717] font-sans leading-relaxed">
                  {project.securityConsiderations}
                </p>
              </div>
            )}
          </div>

          {project.stack?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-mono uppercase text-[#5C5B56] mb-2 font-semibold">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FAF9F6] hover:bg-[#F3F2EE] border border-[#E7E5E0] text-xs font-mono text-[#171717] transition-colors flex items-center gap-1.5"
                >
                  <Github aria-hidden="true" className="w-3 h-3 text-[#555555]" />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-[#171717] hover:bg-[#365CF5] text-white text-xs font-mono font-medium transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink aria-hidden="true" className="w-3 h-3" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-3 text-xs text-[#555555] hover:text-[#171717] transition-colors font-mono"
            >
              Close
            </button>
          </div>
        </>
      )}
    </AccessibleModal>
  );
}
