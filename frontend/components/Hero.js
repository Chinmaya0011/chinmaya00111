"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  FileDown,
  Mail,
  Github,
  Linkedin,
  ArrowRight,
  Terminal,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import dynamic from "next/dynamic";
import MagneticButton from "./ui/MagneticButton";
import { gsap, useGSAP, EASE_CINEMATIC, EASE_EDITORIAL } from "@/lib/gsap";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });

const profileRows = [
  { label: "Current", value: "Founding Engineer · Secure Code LLC" },
  { label: "Delivery", value: "30+ Client Web & Android Builds" },
  { label: "Stack", value: "Next.js · React · Express.js · AWS" },
  { label: "Security", value: "Web · API · Cloud · AI/RAG · SBOM · IaC" },
];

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
        className="relative flex flex-col justify-center min-h-dvh pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-24 lg:pb-12 overflow-hidden bg-transparent z-10"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 relative flex flex-col items-center text-center lg:items-start lg:text-left min-w-0 p-4 sm:p-6 lg:p-8 rounded-[2px] bg-[#050505]/60 backdrop-blur-[2px]">
              <div data-hero-reveal className="mb-5">
                <span className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-[11px] font-terminal uppercase tracking-[0.1em] text-zinc-300">
                  <span className="block h-1.5 w-1.5 bg-white shrink-0" aria-hidden="true" />
                  <span>{info.location || "Bhubaneswar, Odisha, India"}</span>
                </span>
              </div>

              <h1
                data-hero-reveal
                className="text-[2.2rem] sm:text-5xl lg:text-[4.1rem] font-bold text-white tracking-tight leading-[1.06] mb-5 font-display max-w-[15ch]"
              >
                Full-Stack &amp; AppSec{" "}
                <span className="text-zinc-400">
                  Engineer.
                </span>
              </h1>

              <p
                data-hero-reveal
                className="text-sm sm:text-lg text-zinc-300 font-sans leading-relaxed max-w-[44ch] mb-8"
              >
                {info.heroIntro || "Building web applications, backend APIs, and securing modern SaaS and AI-enabled products."}
              </p>

              <div
                data-hero-reveal
                className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 w-full"
              >
                <MagneticButton
                  as="button"
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  strength={0.15}
                  className="flex min-h-[44px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-display font-semibold uppercase text-xs tracking-wider transition-colors items-center gap-2"
                >
                  <FileDown aria-hidden="true" className="w-4 h-4" />
                  <span>Resume</span>
                </MagneticButton>

                <a
                  href="/#contact"
                  className="flex min-h-[44px] px-4 py-2.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 text-white font-display font-semibold uppercase text-xs tracking-wider hover:bg-white hover:text-[#050505] hover:border-white transition-colors items-center gap-2"
                >
                  <Mail aria-hidden="true" className="w-4 h-4" />
                  <span>Contact</span>
                </a>

                <div className="flex items-center gap-2 sm:pl-2 sm:border-l sm:border-zinc-800">
                  <a
                    href={info.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[2px] bg-[#0B0B0D] hover:bg-white border border-zinc-800 hover:border-white text-zinc-300 hover:text-[#050505] transition-colors"
                    aria-label="GitHub Profile"
                    title="GitHub: chinmaya0011"
                  >
                    <Github aria-hidden="true" className="w-4 h-4" />
                  </a>

                  <a
                    href={info.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[2px] bg-[#0B0B0D] hover:bg-white border border-zinc-800 hover:border-white text-zinc-300 hover:text-[#050505] transition-colors"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn: chinmaya00111"
                  >
                    <Linkedin aria-hidden="true" className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Professional Engineering & Security Specification Card */}
            <div data-hero-reveal className="lg:col-span-5 w-full">
              <div className="rounded-[2px] bg-[#0B0B0D]/92 backdrop-blur-sm border border-zinc-800 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2 text-xs font-terminal uppercase tracking-wider text-white">
                    <Terminal aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
                    <span>Engineering Brief</span>
                  </div>
                  <span className="text-[11px] font-terminal uppercase tracking-wider text-zinc-400">
                    Chinmaya K. Mishra
                  </span>
                </div>

                <dl className="divide-y divide-zinc-800/80 text-xs sm:text-sm">
                  {profileRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                    >
                      <dt className="font-terminal text-[11px] uppercase tracking-wider text-zinc-500 shrink-0">
                        {row.label}
                      </dt>
                      <dd className="font-sans text-zinc-200 sm:text-right leading-snug">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/about"
                    className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white hover:underline"
                  >
                    <span>Read My Story</span>
                    <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href="/services"
                    className="min-h-[38px] px-3 py-1.5 rounded-[2px] bg-[#050505] border border-zinc-700 hover:border-white text-[11px] font-mono uppercase tracking-wider text-zinc-200 hover:text-white transition-colors inline-flex items-center"
                  >
                    Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
