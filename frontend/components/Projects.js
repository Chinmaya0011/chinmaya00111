"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { 
  FolderGit2, 
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { projects } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import dynamic from "next/dynamic";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("carousel"); // "carousel" | "grid"
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const filterTabs = [
    { id: "all", label: "All Projects" },
    { id: "sec", label: "AppSec & AST" },
    { id: "ai", label: "AI Systems" },
    { id: "saas", label: "Full-Stack SaaS" }
  ];

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "sec") return p.id.includes("scanner") || p.technologies.includes("Semgrep");
    if (activeFilter === "ai") return p.id.includes("assistant") || p.technologies.includes("OpenAI API") || p.technologies.includes("RAG");
    if (activeFilter === "saas") return p.id.includes("booksaathi") || p.technologies.includes("Socket.IO");
    return true;
  });

  // Embla Carousel Setup
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
    dragFree: false
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()));
    setScrollProgress(progress * 100);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    onScroll();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("scroll", onScroll);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("scroll", onScroll);
    };
  }, [emblaApi, onSelect, onScroll]);

  // Autoplay on hover-pause interval for carousel mode
  useEffect(() => {
    if (!emblaApi || viewMode !== "carousel") return;
    let isHovered = false;
    const interval = setInterval(() => {
      if (!isHovered && emblaApi) {
        emblaApi.scrollNext();
      }
    }, 5500);

    const rootNode = emblaApi.rootNode();
    const handleEnter = () => { isHovered = true; };
    const handleLeave = () => { isHovered = false; };
    rootNode.addEventListener("mouseenter", handleEnter);
    rootNode.addEventListener("mouseleave", handleLeave);

    return () => {
      clearInterval(interval);
      rootNode.removeEventListener("mouseenter", handleEnter);
      rootNode.removeEventListener("mouseleave", handleLeave);
    };
  }, [emblaApi, viewMode]);

  return (
    <>
      <section id="projects" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
                <FolderGit2 className="w-3.5 h-3.5 text-[#3B5BFF]" />
                <span>SELECTED WORK // 05</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans">
                Featured Engineering Projects
              </h2>
            </div>
            
            {/* Filter Tabs & View Mode Switcher */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/90 border border-[#E7E5E0] shadow-xs">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative px-3 py-1.5 text-xs font-mono font-medium rounded-lg transition-all ${
                      activeFilter === tab.id
                        ? "text-[#3B5BFF] font-semibold bg-[#3B5BFF]/10 border border-[#3B5BFF]/25 shadow-xs"
                        : "text-[#666666] hover:text-[#171717]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* View Mode Toggle Button */}
              <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-white/90 border border-[#E7E5E0] shadow-xs">
                <button
                  onClick={() => setViewMode("carousel")}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "carousel" ? "bg-[#3B5BFF] text-white" : "text-[#666666] hover:text-[#171717]"
                  }`}
                  title="Carousel Slider View"
                  aria-label="Switch to carousel slider view"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "grid" ? "bg-[#3B5BFF] text-white" : "text-[#666666] hover:text-[#171717]"
                  }`}
                  title="Bento Grid View"
                  aria-label="Switch to bento grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* VIEW MODE 1: Interactive Embla Carousel */}
          {viewMode === "carousel" ? (
            <div className="relative">
              {/* Embla Viewport */}
              <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing rounded-2xl">
                <div className="flex -ml-6">
                  {filteredProjects.map((proj, idx) => (
                    <div
                      key={proj.id}
                      className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-6"
                    >
                      <SpotlightCard
                        spotlightColor="rgba(59, 91, 255, 0.09)"
                        borderColor="rgba(59, 91, 255, 0.35)"
                        className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/50 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                      >
                        <div>
                          {/* Header: Project Number + Verified Badge */}
                          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                            <div className="flex items-center gap-2 text-[#3B5BFF] font-mono text-xs font-bold">
                              <FolderGit2 className="w-4 h-4" />
                              <span>{proj.number}</span>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-semibold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Production
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-3 group-hover:text-[#3B5BFF] transition-colors">
                            {proj.title}
                          </h3>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6">
                            {proj.description}
                          </p>

                          {/* Tech Stack Pills */}
                          <div className="mb-6">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block mb-2">
                              Core Architecture &amp; Stack
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {proj.technologies.map((t) => (
                                <span
                                  key={t}
                                  className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons: Live Demo + GitHub + Deep Spec */}
                        <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {proj.liveUrl && (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="py-2 px-3.5 rounded-xl bg-[#171717] hover:bg-[#3B5BFF] text-white text-xs font-mono font-medium tracking-wide transition-colors flex items-center gap-1.5 shadow-xs group/btn"
                              >
                                <span>Live Demo</span>
                                <ExternalLink className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                              </a>
                            )}

                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-xl bg-[#FAF9F6] hover:bg-white border border-[#E7E5E0] text-[#555555] hover:text-[#171717] transition-colors shadow-xs"
                                title="GitHub Source Code"
                                aria-label={`GitHub Repository for ${proj.title}`}
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          <button
                            onClick={() => setSelectedProject(proj)}
                            className="text-xs font-mono font-semibold text-[#3B5BFF] hover:underline flex items-center gap-1"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </SpotlightCard>
                    </div>
                  ))}
                </div>
              </div>

              {/* Carousel Controls: Arrows + Dots + Progress Bar */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Progress Bar */}
                <div className="w-full sm:w-48 h-1.5 bg-[#E7E5E0] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#3B5BFF] rounded-full"
                    style={{ width: `${Math.max(15, scrollProgress)}%` }}
                    transition={{ ease: "easeOut", duration: 0.2 }}
                  />
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {filteredProjects.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => scrollTo(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        selectedIndex === idx
                          ? "w-6 bg-[#3B5BFF]"
                          : "w-2 bg-[#D5D3CC] hover:bg-[#888888]"
                      }`}
                      aria-label={`Jump to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Navigation Arrows */}
                <div className="flex items-center gap-2">
                  <MagneticButton
                    as="button"
                    onClick={scrollPrev}
                    strength={0.25}
                    className="p-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#171717] hover:border-[#3B5BFF]/50 hover:text-[#3B5BFF] transition-colors shadow-xs"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </MagneticButton>
                  <MagneticButton
                    as="button"
                    onClick={scrollNext}
                    strength={0.25}
                    className="p-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#171717] hover:border-[#3B5BFF]/50 hover:text-[#3B5BFF] transition-colors shadow-xs"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </MagneticButton>
                </div>

              </div>
            </div>
          ) : (
            /* VIEW MODE 2: Bento Grid */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((proj) => (
                  <motion.div
                    key={proj.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="h-full"
                  >
                    <SpotlightCard
                      spotlightColor="rgba(59, 91, 255, 0.09)"
                      borderColor="rgba(59, 91, 255, 0.35)"
                      className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/50 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                          <div className="flex items-center gap-2 text-[#3B5BFF] font-mono text-xs font-bold">
                            <FolderGit2 className="w-4 h-4" />
                            <span>{proj.number}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Production
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-3 group-hover:text-[#3B5BFF] transition-colors">
                          {proj.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6">
                          {proj.description}
                        </p>

                        <div className="mb-6">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block mb-2">
                            Core Architecture &amp; Stack
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {proj.technologies.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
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
                              className="py-2 px-3.5 rounded-xl bg-[#171717] hover:bg-[#3B5BFF] text-white text-xs font-mono font-medium tracking-wide transition-colors flex items-center gap-1.5 shadow-xs group/btn"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </a>
                          )}

                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-xl bg-[#FAF9F6] hover:bg-white border border-[#E7E5E0] text-[#555555] hover:text-[#171717] transition-colors shadow-xs"
                              title="GitHub Source Code"
                              aria-label={`GitHub Repository for ${proj.title}`}
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => setSelectedProject(proj)}
                          className="text-xs font-mono font-semibold text-[#3B5BFF] hover:underline flex items-center gap-1"
                        >
                          <span>Inspect</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </section>

      {/* Dynamic Project Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
