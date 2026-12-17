"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, ExternalLink, Github, ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import dynamic from "next/dynamic";
import SectionDivider from "./SectionDivider";
import { useSectionTransition, refreshScrollTriggers } from "@/lib/gsap";

const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });

export default function Projects({ projects: propProjects }) {
  const projectList = propProjects || projects;
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const tabRefs = useRef([]);
  const sectionRef = useRef(null);
  const isInitialFilter = useRef(true);

  useSectionTransition(sectionRef);

  useEffect(() => {
    if (isInitialFilter.current) {
      isInitialFilter.current = false;
      return;
    }
    const timer = refreshScrollTriggers(300);
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [activeFilter]);

  const filterTabs = [
    { id: "all", label: "All Projects" },
    { id: "sec", label: "Security Scanning" },
    { id: "ai", label: "AI & RAG" },
    { id: "saas", label: "Full-Stack SaaS" },
  ];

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

  const filteredProjects = projectList.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "sec") return p.id.includes("scanner") || p.technologies.includes("Semgrep");
    if (activeFilter === "ai") return p.id.includes("assistant") || p.technologies.includes("OpenAI API") || p.technologies.includes("RAG");
    if (activeFilter === "saas") return p.id.includes("booksaathi") || p.technologies.includes("Socket.IO");
    return true;
  });

  const gridColsClass =
    filteredProjects.length === 1
      ? "grid-cols-1 max-w-2xl"
      : filteredProjects.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20 overflow-x-clip"
      >
        <SectionDivider tone="emerald" />
        <div data-gsap-stage className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2
                data-gsap-header
                className="heading-optical text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight font-sans mb-2"
              >
                Projects
              </h2>
              <p
                data-gsap-header
                className="text-sm sm:text-base text-[#555555] font-sans max-w-[60ch]"
              >
                Full-stack web applications, GitHub security scanning tools, and AI repository workflows I have built.
              </p>
            </div>

            <div
              data-gsap-header
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white border border-[#E7E5E0] shadow-xs self-start md:self-auto"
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
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-mono font-medium rounded-lg transition-colors ${
                      isSelected
                        ? "text-[#2548D9] font-semibold bg-[#365CF5]/10 border border-[#365CF5]/25 shadow-xs"
                        : "text-[#555555] hover:text-[#171717] border border-transparent"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-gsap-item
            id="projects-tabpanel"
            role="tabpanel"
            aria-labelledby={`project-tab-${activeFilter}`}
            className={`grid ${gridColsClass} gap-6 sm:gap-8`}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="h-full"
                >
                  <SpotlightCard
                    spotlightColor="rgba(54, 92, 245, 0.09)"
                    borderColor="rgba(54, 92, 245, 0.35)"
                    className="rounded-2xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-7 shadow-xs flex flex-col justify-between h-full group"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                        <div className="flex items-center gap-2 text-[#5C5B56] font-mono text-xs font-bold">
                          <FolderGit2 aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                          <span>{proj.number}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[11px] font-semibold">
                          {proj.status || "Open Source"}
                        </span>
                      </div>

                      <h3 className="heading-optical text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-3 group-hover:text-[#2548D9] transition-colors">
                        {proj.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6">
                        {proj.description}
                      </p>

                      <div className="mb-6">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#5C5B56] font-bold block mb-2">
                          Core Architecture &amp; Stack
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] py-2 px-3.5 rounded-lg bg-[#171717] hover:bg-[#365CF5] text-white text-xs font-mono font-medium tracking-wide transition-colors flex items-center gap-1.5 shadow-xs group/btn"
                          >
                            <span>Live Demo</span>
                            <ExternalLink aria-hidden="true" className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        )}

                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#FAF9F6] hover:bg-white border border-[#E7E5E0] text-[#555555] hover:text-[#171717] transition-colors shadow-xs"
                            title="GitHub Source Code"
                            aria-label={`GitHub Repository for ${proj.title}`}
                          >
                            <Github aria-hidden="true" className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="min-h-[44px] px-2 text-xs font-mono font-semibold text-[#2548D9] hover:underline flex items-center gap-1"
                      >
                        <span>Inspect</span>
                        <ArrowRight aria-hidden="true" className="w-3 h-3" />
                      </button>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
