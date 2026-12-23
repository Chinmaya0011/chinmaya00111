"use client";

import { X, Github, ExternalLink, Code2, ShieldCheck, AlertCircle, Wrench } from "lucide-react";
import AccessibleModal from "./ui/AccessibleModal";

export default function ProjectModal({ project, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(project)}
      onClose={onClose}
      labelledBy="project-modal-title"
      containerClassName="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#0B0B0D] border border-zinc-700 rounded-[2px] shadow-2xl p-6"
    >
      {project && (
        <>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[2px] bg-[#050505] text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            aria-label="Close project details"
          >
            <X aria-hidden="true" className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 text-zinc-400 font-terminal text-xs uppercase mb-2 pr-12">
            <Code2 aria-hidden="true" className="w-4 h-4 text-white" />
            <span>SPEC // {project.number}</span>
          </div>

          <h2 id="project-modal-title" className="text-xl md:text-2xl font-semibold text-white tracking-tight mb-1 font-display pr-10">
            {project.title}
          </h2>

          {project.subtitle && (
            <p className="text-xs font-terminal text-zinc-400 mb-4">
              {project.subtitle}
            </p>
          )}

          <p className="text-sm text-zinc-300 font-sans leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="divide-y divide-zinc-800 border-y border-zinc-800 mb-5">
            {project.problem && (
              <div className="py-4">
                <h3 className="text-xs font-terminal uppercase tracking-wider text-white font-semibold flex items-center gap-1.5 mb-1.5">
                  <AlertCircle aria-hidden="true" className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Threat &amp; Problem</span>
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                  {project.problem}
                </p>
              </div>
            )}

            {project.implementation && (
              <div className="py-4">
                <h3 className="text-xs font-terminal uppercase tracking-wider text-white font-semibold flex items-center gap-1.5 mb-1.5">
                  <Wrench aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                  <span>Implementation</span>
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                  {project.implementation}
                </p>
              </div>
            )}

            {project.securityConsiderations && (
              <div className="py-4 bg-zinc-900/60 -mx-2 px-3 rounded-[2px]">
                <h3 className="text-xs font-terminal uppercase tracking-wider text-white font-semibold flex items-center gap-1.5 mb-1.5">
                  <ShieldCheck aria-hidden="true" className="w-4 h-4 text-white" />
                  <span>Security Controls</span>
                </h3>
                <p className="text-sm text-zinc-200 font-sans leading-relaxed">
                  {project.securityConsiderations}
                </p>
              </div>
            )}
          </div>

          {project.stack?.length > 0 && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-[2px] bg-[#050505] border border-zinc-800 text-xs font-mono text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {project.id === "booksaathi" && project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 py-2 rounded-[2px] bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-white transition-colors flex items-center gap-1.5"
                >
                  <Github aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {project.id === "booksaathi" && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#09090B] text-xs font-mono font-bold transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Live</span>
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-3 text-xs text-zinc-400 hover:text-white transition-colors font-terminal ml-auto"
            >
              Close
            </button>
          </div>
        </>
      )}
    </AccessibleModal>
  );
}
