"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import { gsap, useGSAP, EASE_CINEMATIC } from "@/lib/gsap";

export default function ServicesHero({ onSelectService }) {
  const sectionRef = useRef(null);

  const handleStartProject = () => {
    if (onSelectService) {
      onSelectService("Web Application Development");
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

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          y: 14,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: EASE_CINEMATIC,
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="pt-28 pb-12 sm:pt-32 sm:pb-16 relative overflow-hidden bg-[#050505]/65">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl p-4 sm:p-6 rounded-[2px] bg-[#050505]/60 backdrop-blur-[2px]">
          <h1
            data-hero-reveal
            className="heading-optical text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold text-white tracking-wide font-array leading-[1.08] mb-4"
          >
            Services &amp;{" "}
            <span className="text-zinc-300">
              Consulting.
            </span>
          </h1>

          <p
            data-hero-reveal
            className="text-zinc-300 text-base sm:text-lg font-sans leading-relaxed max-w-[60ch] mb-7"
          >
            Focused engineering and security engagements across web and application development, application security, penetration testing, and AI security.
          </p>

          <div data-hero-reveal className="flex flex-wrap items-center gap-3">
            <MagneticButton
              as="button"
              type="button"
              onClick={handleStartProject}
              strength={0.15}
              className="min-h-[44px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-array font-semibold uppercase text-xs tracking-wider transition-colors flex items-center gap-2"
            >
              <span>Request Consultation</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleExploreServices}
              className="min-h-[44px] px-5 py-2.5 rounded-[2px] bg-[#0B0B0D] hover:bg-zinc-900 border border-zinc-800 hover:border-white text-white font-array font-semibold uppercase text-xs tracking-wider transition-colors"
            >
              View Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
