"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  FileDown,
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import dynamic from "next/dynamic";
import MagneticButton from "./ui/MagneticButton";
import { gsap, useGSAP, EASE_CINEMATIC, EASE_EDITORIAL } from "@/lib/gsap";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });

export default function Hero({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  useReducedMotion();
  const sectionRef = useRef(null);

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
          duration: 0.65,
          stagger: 0.06,
          ease: EASE_EDITORIAL,
          clearProps: "transform",
        });
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: EASE_CINEMATIC,
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="relative flex flex-col justify-center min-h-dvh pt-20 pb-12 sm:pt-24 sm:pb-14 overflow-hidden bg-transparent z-10"
      >
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="relative flex flex-col items-center text-center px-3 py-8 sm:px-10 sm:py-12 rounded-[2px] bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.86)_0%,rgba(5,5,5,0.62)_62%,transparent_100%)]">
            <div data-hero-reveal className="mb-6">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[2px] bg-[#0B0B0D]/90 border border-zinc-800 text-[11px] font-terminal uppercase tracking-[0.14em] text-zinc-300">
                <span className="block h-1.5 w-1.5 bg-white shrink-0" aria-hidden="true" />
                <span>{info.location || "Bhubaneswar, Odisha, India"}</span>
              </span>
            </div>

            <h1
              data-hero-reveal
              className="text-[2.15rem] sm:text-5xl md:text-6xl lg:text-[4.35rem] font-bold text-white tracking-tight leading-[1.06] mb-5 font-display max-w-[16ch]"
            >
              Full-Stack &amp; AppSec{" "}
              <span className="text-zinc-400">
                Engineer.
              </span>
            </h1>

            <p
              data-hero-reveal
              className="text-sm sm:text-lg text-zinc-300 font-sans leading-relaxed max-w-[46ch] mb-9"
            >
              {info.heroIntro || "Building web applications, backend APIs, and securing modern SaaS and AI-enabled products."}
            </p>

            <div
              data-hero-reveal
              className="w-full max-w-[360px] sm:max-w-none grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2.5 sm:gap-3"
            >
              <MagneticButton
                as="button"
                type="button"
                onClick={() => setResumeModalOpen(true)}
                strength={0.15}
                className="flex min-h-[46px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-display font-semibold uppercase text-xs tracking-wider transition-colors items-center justify-center gap-2"
              >
                <FileDown aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>Resume</span>
              </MagneticButton>

              <a
                href="/#contact"
                className="flex min-h-[46px] px-5 py-2.5 rounded-[2px] bg-[#0B0B0D]/90 border border-zinc-700 text-white font-display font-semibold uppercase text-xs tracking-wider hover:bg-white hover:text-[#050505] hover:border-white transition-colors items-center justify-center gap-2"
              >
                <Mail aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>Contact</span>
              </a>

              <span className="hidden sm:block h-6 w-px bg-zinc-800 mx-1" aria-hidden="true" />

              <a
                href={info.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] px-4 py-2.5 rounded-[2px] bg-[#0B0B0D]/90 hover:bg-white border border-zinc-800 hover:border-white text-zinc-200 hover:text-[#050505] font-terminal text-xs uppercase tracking-wider transition-colors items-center justify-center gap-2"
                aria-label="GitHub Profile"
                title="GitHub: chinmaya0011"
              >
                <Github aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 opacity-60 shrink-0" />
              </a>

              <a
                href={info.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] px-4 py-2.5 rounded-[2px] bg-[#0B0B0D]/90 hover:bg-white border border-zinc-800 hover:border-white text-zinc-200 hover:text-[#050505] font-terminal text-xs uppercase tracking-wider transition-colors items-center justify-center gap-2"
                aria-label="LinkedIn Profile"
                title="LinkedIn: chinmaya00111"
              >
                <Linkedin aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 opacity-60 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
