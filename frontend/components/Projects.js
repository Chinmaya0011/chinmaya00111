"use client";

import { useRef, useState } from "react";
import {
  FolderGit2,
  ExternalLink,
  Github,
  ArrowRight,
} from "lucide-react";
import { projects } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import dynamic from "next/dynamic";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });

export default function Projects({ projects: propProjects }) {
  const projectList = propProjects || projects;
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const tabRefs = useRef([]);
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef);

  const filterTabs = [
    { id: "all", label: "All" },
    { id: "sec", label: "Security" },
    { id: "ai", label: "AI" },
    { id: "saas", label: "Platforms" },
  ];

  const filteredProjects = projectList.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "sec") return p.id.includes("scanner") || p.technologies?.includes("Semgrep");
    if (activeFilter === "ai") return p.id.includes("assistant") || p.technologies?.includes("OpenAI API") || p.technologies?.includes("RAG");
    if (activeFilter === "saas") return p.id.includes("booksaathi") || p.technologies?.includes("Socket.IO");
    return true;
  });

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % filterTabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + filterTabs.length) % filterTabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = filterTabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveFilter(filterTabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="relative z-20 border-t border-zinc-800 bg-[#050505]/55 scroll-mt-20 overflow-x-clip"
      >
        <SectionDivider />
        <div
          data-gsap-stage
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 relative z-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
            <EditorialHeading
              as="h2"
              text="Selected Work"
              highlightWord="Work"
              className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.06] font-display"
            />

            <div
              data-gsap-header
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 self-start sm:self-auto max-w-full"
            >
              {filterTabs.map((tab, idx) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`project-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="projects-tabpanel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveFilter(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-h-[36px] px-3 py-1 text-[11px] font-terminal uppercase tracking-wider rounded-[2px] transition-colors ${
                      isSelected
                        ? "text-[#050505] font-bold bg-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="projects-tabpanel"
            role="tabpanel"
            aria-labelledby={`project-tab-${activeFilter}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filteredProjects.map((proj, idx) => {
              const showExternalLinks = proj.id === "booksaathi" && (proj.liveUrl || proj.githubUrl);

              return (
                <div key={proj.id} data-gsap-card className="h-full">
                  <SpotlightCard className="bg-[#0B0B0D]/90 backdrop-blur-[2px] border border-zinc-800 hover:border-zinc-500 p-5 sm:p-6 flex flex-col justify-between h-full group">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-5 border-b border-zinc-800">
                        <div className="flex items-center gap-2 text-zinc-400 font-terminal text-[11px] uppercase tracking-wider">
                          <FolderGit2 aria-hidden="true" className="w-4 h-4 text-white" />
                          <span>{String(idx + 1).padStart(2, "0")}</span>
                        </div>
                        <span className="text-zinc-400 font-terminal text-[11px] uppercase tracking-wider">
                          {proj.status || "Project"}
                        </span>
                      </div>

                      <h3 className="heading-optical text-xl sm:text-[1.35rem] font-semibold text-white font-array tracking-wide mb-2">
                        {proj.title}
                      </h3>

                      <p className="text-sm text-zinc-300 font-sans leading-relaxed mb-6">
                        {proj.description || proj.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
                      {showExternalLinks ? (
                        <div className="flex items-center gap-2">
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[40px] py-1.5 px-3 rounded-[2px] bg-[#050505] hover:bg-white border border-zinc-700 hover:border-white text-white hover:text-[#050505] text-[11px] font-mono uppercase tracking-wider font-bold transition-colors flex items-center gap-1.5"
                            >
                              <span>Live</span>
                              <ExternalLink aria-hidden="true" className="w-3 h-3" />
                            </a>
                          )}

                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[2px] bg-[#050505] hover:bg-white border border-zinc-800 hover:border-white text-zinc-400 hover:text-[#050505] transition-colors"
                              title="GitHub"
                              aria-label={`GitHub Repository for ${proj.title}`}
                            >
                              <Github aria-hidden="true" className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      ) : (
                        <span className="text-[11px] font-terminal uppercase tracking-wider text-zinc-500">
                          {proj.technologies?.[0] || "Architecture"}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="min-h-[40px] px-2.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-white hover:underline flex items-center gap-1 ml-auto"
                      >
                        <span>Details</span>
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
