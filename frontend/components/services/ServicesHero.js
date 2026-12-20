"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Layers, Clock, Cpu } from "lucide-react";
import { buttonMotionProps } from "@/lib/motion";
import { gsap, useGSAP, EASE_CINEMATIC } from "@/lib/gsap";

export default function ServicesHero({ onSelectService }) {
  const sectionRef = useRef(null);

  const capabilities = [
    {
      id: "appsec",
      title: "Application Security",
      subtitle: "Web & API Reviews · SAST",
      icon: ShieldCheck,
      status: "Authorized Scope",
      serviceTarget: "Application Security Assessment",
    },
    {
      id: "aisec",
      title: "AI & LLM Security",
      subtitle: "Prompt Injection · RAG AuthZ",
      icon: Cpu,
      status: "Authorized Reviews",
      serviceTarget: "Secure Code Review",
    },
    {
      id: "fullstack",
      title: "Hardened Full-Stack",
      subtitle: "Next.js · Node.js · MongoDB",
      icon: Layers,
      status: "Systems Engineering",
      serviceTarget: "Web Application Development",
    },
  ];

  const handleStartProject = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName || "Application Security Assessment");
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
          y: 16,
          opacity: 0,
          duration: 0.58,
          stagger: 0.08,
          ease: EASE_CINEMATIC,
          clearProps: "transform",
        });
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          y: 10,
          opacity: 0,
          duration: 0.4,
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
    <section ref={sectionRef} className="pt-28 pb-16 sm:pt-32 sm:pb-20 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
          <div data-hero-left className="lg:col-span-7">
            <div data-hero-reveal>
              <h1 className="heading-optical text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-white tracking-wide font-array leading-[1.1] mb-4">
                Security Reviews &amp;{" "}
                <span className="font-aktura font-normal tracking-normal text-zinc-200">Resilient Systems.</span>
              </h1>

              <p className="text-zinc-400 text-sm sm:text-base font-sans leading-relaxed max-w-xl mb-7">
                Authorized web, API, and LLM security reviews alongside Next.js and Node.js engineering.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  {...buttonMotionProps}
                  onClick={() => handleStartProject("Application Security Assessment")}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-[#09090B] font-mono text-xs sm:text-sm font-bold tracking-wide transition-colors flex items-center gap-2"
                >
                  <span>Start Inquiry</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  {...buttonMotionProps}
                  onClick={handleExploreServices}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111114] hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-white font-mono text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2"
                >
                  <span>Scope</span>
                </motion.button>
              </div>
            </div>
          </div>

          <div data-hero-right className="lg:col-span-5">
            <div data-hero-reveal className="rounded-xl bg-[#050507] text-white p-5 sm:p-6 border border-zinc-800 font-terminal">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-800 text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-zinc-700" />
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-zinc-500" />
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-white" />
                  <span className="text-zinc-300 ml-1">engagement // scope</span>
                </div>
                <span className="text-white font-semibold">AVAILABLE</span>
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed">
                <div className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-white font-bold">›</span>
                  <div>
                    <span className="text-zinc-500 text-[10px] block font-semibold">APPSEC</span>
                    <span className="text-white">OWASP Top 10 · BOLA/IDOR · Semgrep</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-white font-bold">›</span>
                  <div>
                    <span className="text-zinc-500 text-[10px] block font-semibold">AI SECURITY</span>
                    <span className="text-zinc-300">Prompt Injection · RAG Access Control</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-white font-bold">›</span>
                  <div>
                    <span className="text-zinc-500 text-[10px] block font-semibold">STACK</span>
                    <span className="text-zinc-300">Next.js · React · Node.js · MongoDB</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                  <span>&lt; 24h Reply</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-white text-[10px] font-bold">
                  Authorized Only
                </span>
              </div>
            </div>
          </div>
        </div>

        <div data-hero-reveal className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleStartProject(item.serviceTarget)}
                className="text-left p-4 sm:p-5 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer group flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-zinc-900 text-white border border-zinc-700 flex items-center justify-center shrink-0">
                  <Icon aria-hidden="true" className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-white font-array tracking-wide truncate mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans truncate mb-1">
                    {item.subtitle}
                  </p>
                  <span className="text-[11px] font-terminal text-white block">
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
