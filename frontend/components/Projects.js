"use client";

import { useEffect, useRef, useState } from "react";
import {
  FolderGit2,
  ExternalLink,
  Github,
  ArrowRight,
  ShieldAlert,
  GitBranch,
  CalendarClock,
  Sparkles,
} from "lucide-react";
import { projects } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import dynamic from "next/dynamic";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import DeckIndexNav from "./DeckIndexNav";
import { usePinnedDeck, jumpToDeckCard, refreshScrollTriggers } from "@/lib/gsap";

const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });

function ProjectVisualStrip({ project }) {
  const id = project.id || "";

  if (id.includes("scanner")) {
    return (
      <div className="rounded-2xl p-4 sm:p-5 bg-[#111110] text-stone-200 font-mono text-xs border border-[#2B2B27] mb-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
          <div className="flex items-center gap-2 text-[#7C9BFF] font-semibold">
            <ShieldAlert aria-hidden="true" className="w-4 h-4" />
            <span>semgrep // scan-pipeline</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px]">
            Active Check
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
          <div className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-between">
            <span className="text-stone-300 truncate">routes/repoScan.js</span>
            <span className="text-amber-300 shrink-0 ml-2">2 rules</span>
          </div>
          <div className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-between">
            <span className="text-stone-300 truncate">middleware/orgScope.js</span>
            <span className="text-emerald-300 shrink-0 ml-2">Verified</span>
          </div>
        </div>
      </div>
    );
  }

  if (id.includes("assistant")) {
    return (
      <div className="rounded-2xl p-4 sm:p-5 bg-[#14171F] text-stone-200 font-mono text-xs border border-[#272D3B] mb-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
          <div className="flex items-center gap-2 text-[#7C9BFF] font-semibold">
            <GitBranch aria-hidden="true" className="w-4 h-4" />
            <span>rag // repo-context</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#365CF5]/25 text-[#9BB4FF] text-[11px]">
            Permission Scoped
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
          <div className="px-3 py-2 rounded-lg bg-white/[0.05] border border-white/10 truncate text-white">
            &ldquo;Where is tenant ownership checked?&rdquo;
          </div>
          <div className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-1.5 text-emerald-300 truncate">
            <Sparkles aria-hidden="true" className="w-3 h-3 shrink-0" />
            <span className="truncate">Document.findOne(&#123; orgId &#125;)</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-4 sm:p-5 bg-[#F3F2EE] text-[#171717] font-mono text-xs border border-[#E7E5E0] mb-5">
      <div className="flex items-center justify-between border-b border-[#D5D3CC] pb-2.5 mb-3">
        <div className="flex items-center gap-2 text-[#2548D9] font-semibold">
          <CalendarClock aria-hidden="true" className="w-4 h-4" />
          <span>booksaathi // multi-tenant</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[11px] font-semibold">
          Socket.IO Live
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
        <div className="px-3 py-2 rounded-lg bg-white border border-[#E7E5E0] flex items-center justify-between">
          <span className="font-semibold">Org Isolation</span>
          <span className="text-emerald-700 font-semibold">orgId enforced</span>
        </div>
        <div className="px-3 py-2 rounded-lg bg-white border border-[#E7E5E0] flex items-center justify-between">
          <span className="font-semibold">Schedule Sync</span>
          <span className="text-[#2548D9] font-semibold">Room verified</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ projects: propProjects }) {
  const projectList = propProjects || projects;
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const tabRefs = useRef([]);
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);
  const isInitialFilter = useRef(true);

  const filterTabs = [
    { id: "all", label: "All Projects" },
    { id: "sec", label: "Security Scanning" },
    { id: "ai", label: "AI & RAG" },
    { id: "saas", label: "Full-Stack SaaS" },
  ];

  const filteredProjects = projectList.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "sec") return p.id.includes("scanner") || p.technologies.includes("Semgrep");
    if (activeFilter === "ai") return p.id.includes("assistant") || p.technologies.includes("OpenAI API") || p.technologies.includes("RAG");
    if (activeFilter === "saas") return p.id.includes("booksaathi") || p.technologies.includes("Socket.IO");
    return true;
  });

  usePinnedDeck(sectionRef, pinTriggerRef, {
    enabled: filteredProjects.length > 1,
    dependencies: [activeFilter],
  });

  useEffect(() => {
    if (isInitialFilter.current) {
      isInitialFilter.current = false;
      return;
    }
    const timer = refreshScrollTriggers(250);
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [activeFilter]);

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

  const indexItems = filteredProjects.map((proj, idx) => ({
    key: proj.id,
    num: String(idx + 1).padStart(2, "0"),
    title: proj.title,
    meta: proj.status || "Open Source",
  }));

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="relative z-30 -mt-6 md:-mt-10 bg-[#FAF9F6] md:rounded-t-[2.25rem] border-t border-[#E7E5E0] md:shadow-[0_-24px_60px_-20px_rgba(23,23,23,0.1)] scroll-mt-20 overflow-x-clip"
      >
        <SectionDivider tone="emerald" />
        <div
          data-deck-pin
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-28 relative z-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Pinned Editorial Column */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-7">
              <div>
                <EditorialHeading
                  as="h2"
                  text="Selected Projects"
                  highlightWord="Projects"
                  className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] font-sans mb-4"
                />
                <p
                  data-gsap-header
                  className="text-sm sm:text-base text-[#555555] font-sans max-w-[44ch] leading-relaxed mb-6"
                >
                  Full-stack web applications, GitHub security scanning tools, and AI repository workflows I have built.
                </p>

                <div
                  data-gsap-header
                  role="tablist"
                  aria-label="Filter projects by domain"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white border border-[#E7E5E0] shadow-xs"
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
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-mono font-medium rounded-lg transition-colors ${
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

              <DeckIndexNav
                label="Project Index"
                items={indexItems}
                onSelect={(idx) =>
                  jumpToDeckCard(sectionRef, pinTriggerRef, idx, filteredProjects.length)
                }
              />
            </div>

            {/* Right Overlapping Project Deck */}
            <div className="lg:col-span-7">
              <div
                id="projects-tabpanel"
                role="tabpanel"
                aria-labelledby={`project-tab-${activeFilter}`}
                data-deck-stage
                className="space-y-6"
              >
                {filteredProjects.map((proj, idx) => (
                  <div key={proj.id} data-deck-card>
                    <SpotlightCard
                      spotlightColor="rgba(54, 92, 245, 0.09)"
                      borderColor="rgba(54, 92, 245, 0.35)"
                      className="rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full group"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                          <div className="flex items-center gap-2.5 text-[#5C5B56] font-mono text-xs font-bold">
                            <FolderGit2 aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                            <span>{proj.number}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[11px] font-semibold">
                              {proj.status || "Open Source"}
                            </span>
                            <span className="text-2xl font-mono font-bold text-[#E7E5E0] select-none hidden sm:inline" aria-hidden="true">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </div>

                        <ProjectVisualStrip project={proj} />

                        <h3 className="heading-optical text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-2 group-hover:text-[#2548D9] transition-colors">
                          {proj.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed mb-5 max-w-[58ch]">
                          {proj.description}
                        </p>

                        <div className="mb-5">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#5C5B56] font-bold block mb-2">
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

                      <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] py-2 px-4 rounded-lg bg-[#171717] hover:bg-[#365CF5] text-white text-xs font-mono font-medium tracking-wide transition-colors flex items-center gap-1.5 shadow-xs group/btn"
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
                          className="min-h-[44px] px-2.5 text-xs font-mono font-semibold text-[#2548D9] hover:underline flex items-center gap-1.5"
                        >
                          <span>Inspect Architecture</span>
                          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
