"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Terminal, 
  ShieldCheck, 
  Layers, 
  Smartphone, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Code2,
  Lock,
  Cpu
} from "lucide-react";
import { buttonMotionProps } from "@/lib/motion";
import { gsap, useGSAP, EASE_CINEMATIC } from "@/lib/gsap";

export default function ServicesHero({ onSelectService }) {
  const sectionRef = useRef(null);
  const capabilities = [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      subtitle: "React · Next.js · Node.js · MongoDB",
      icon: Layers,
      color: "text-[#2548D9]",
      bg: "bg-[#365CF5]/10",
      border: "border-[#365CF5]/25",
      status: "Web Apps & APIs",
      serviceTarget: "Web Application Development"
    },
    {
      id: "appsec",
      title: "Application Security",
      subtitle: "Web & API Reviews · Secure Code Review",
      icon: ShieldCheck,
      color: "text-emerald-700",
      bg: "bg-emerald-500/10",
      border: "border-emerald-600/25",
      status: "Authorized Scope",
      serviceTarget: "Application Security Assessment"
    },
    {
      id: "aisec",
      title: "AI & LLM Security",
      subtitle: "Prompt Injection · RAG & Tool-Calling Checks",
      icon: Cpu,
      color: "text-[#171717]",
      bg: "bg-[#F3F2EE]",
      border: "border-[#D5D3CC]",
      status: "Authorized Reviews",
      serviceTarget: "Secure Code Review"
    }
  ];

  const handleStartProject = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName || "Web Application Development");
    }
    const target = document.getElementById("inquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExploreServices = () => {
    const target = document.getElementById("services-overview");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.from("[data-hero-reveal]", {
          opacity: 0,
          duration: 0.25,
          ease: "power1.out",
        });
      });

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: EASE_CINEMATIC,
          clearProps: "transform",
        });

        gsap.fromTo(
          "[data-hero-left]",
          { y: 0, opacity: 1 },
          {
            y: -30,
            opacity: 0.45,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.35,
            },
          }
        );

        gsap.fromTo(
          "[data-hero-right]",
          { y: 0, scale: 1, opacity: 1 },
          {
            y: -16,
            scale: 0.965,
            opacity: 0.5,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.35,
            },
          }
        );
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Eyebrow Badge */}
        <div
          data-hero-reveal
          className="flex items-center gap-2 text-[#2548D9] font-mono text-xs font-bold uppercase tracking-widest mb-4"
        >
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#365CF5]" />
          <span>Services // Full-Stack &amp; AppSec</span>
        </div>

        {/* Main Headline & Supporting Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 sm:mb-18">
          <div data-hero-left className="lg:col-span-7">
            <div data-hero-reveal>
            <h1 className="heading-optical text-3xl sm:text-5xl lg:text-6xl font-bold text-[#171717] tracking-tight font-sans leading-[1.12] mb-6">
              I Build Web Applications. <br />
              <span className="text-[#2548D9]">
                I Check How They Break.
              </span>
            </h1>

            <p className="text-[#555555] text-base sm:text-lg lg:text-xl font-sans leading-relaxed max-w-2xl mb-8">
              I help startups, small businesses, and teams build web applications, fix bugs, integrate APIs, and review web, API, and AI features for security weaknesses.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.button
                type="button"
                {...buttonMotionProps}
                onClick={() => handleStartProject("Web Application Development")}
                className="min-h-[44px] px-6 py-3 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white font-mono text-xs sm:text-sm font-semibold tracking-wide transition-colors shadow-md flex items-center gap-2"
              >
                <span>Start a Discussion</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                {...buttonMotionProps}
                onClick={handleExploreServices}
                className="min-h-[44px] px-6 py-3 rounded-lg bg-white hover:bg-[#FAF9F6] border border-[#E7E5E0] text-[#171717] font-mono text-xs sm:text-sm font-semibold transition-colors shadow-xs flex items-center gap-2"
              >
                <span>View Services</span>
              </motion.button>
            </div>
            </div>
          </div>

          {/* Right Column: Summary Card */}
          <div data-hero-right className="lg:col-span-5">
            <div data-hero-reveal data-surface="dark" className="rounded-3xl bg-[#171717] text-white p-5 sm:p-6 shadow-2xl border border-zinc-800 font-mono relative overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800 text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <div aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-zinc-400 ml-1">services // overview</span>
                </div>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Open to Work
                </span>
              </div>

              {/* Capability Summary */}
              <div className="space-y-3 text-xs leading-relaxed">
                <div className="flex items-start gap-2 text-zinc-300">
                  <span aria-hidden="true" className="text-[#7C9BFF] font-bold">›</span>
                  <div>
                    <span className="text-zinc-400 text-[10px] block font-semibold">FULL-STACK STACK</span>
                    <span className="text-white">JavaScript, React, Next.js, Node.js, MongoDB</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-zinc-300">
                  <span aria-hidden="true" className="text-[#7C9BFF] font-bold">›</span>
                  <div>
                    <span className="text-zinc-400 text-[10px] block font-semibold">CLIENT EXPERIENCE</span>
                    <span className="text-white">20+ freelance projects shipped &amp; maintained</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-zinc-300">
                  <span aria-hidden="true" className="text-emerald-400 font-bold">›</span>
                  <div>
                    <span className="text-zinc-400 text-[10px] block font-semibold">APPLICATION SECURITY</span>
                    <span className="text-emerald-300">OWASP Top 10, API Reviews, IDOR/BOLA, Semgrep</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-zinc-300">
                  <span aria-hidden="true" className="text-emerald-400 font-bold">›</span>
                  <div>
                    <span className="text-zinc-400 text-[10px] block font-semibold">AI &amp; LLM SECURITY</span>
                    <span className="text-white">Prompt Injection, RAG Permissions &amp; Leakage Checks</span>
                  </div>
                </div>
              </div>

              {/* Status Footer Tile */}
              <div className="mt-5 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#7C9BFF]" />
                  <span>Reply within 24 hours</span>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 text-[10px] font-bold">
                  Authorized Scope Only
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Compact Capability Indicators */}
        <div data-hero-reveal className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleStartProject(item.serviceTarget)}
                className="text-left p-5 rounded-2xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 shadow-xs transition-colors cursor-pointer group flex items-start gap-3.5"
              >
                <div className={`w-10 h-10 rounded-lg ${item.bg} ${item.color} ${item.border} border flex items-center justify-center shrink-0`}>
                  <Icon aria-hidden="true" className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <h3 className="text-sm font-bold text-[#171717] font-sans group-hover:text-[#2548D9] transition-colors truncate">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#555555] font-sans truncate mb-1">
                    {item.subtitle}
                  </p>
                  <span className="text-[11px] font-mono font-semibold tracking-wide text-[#2548D9] block">
                    {item.status} →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
