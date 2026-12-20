"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import dynamic from "next/dynamic";
import MagneticButton from "./ui/MagneticButton";
import { gsap, useGSAP, EASE_CINEMATIC, EASE_EDITORIAL } from "@/lib/gsap";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });

export default function Hero({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 22, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-3deg", "3deg"]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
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
        className="relative flex flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[82dvh] lg:pt-32 lg:pb-20 overflow-hidden bg-transparent z-10"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start min-w-0">
              <div data-hero-reveal className="mb-4 sm:mb-5">
                <span className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-[11px] font-terminal uppercase tracking-[0.1em] text-zinc-300">
                  <span className="block h-1.5 w-1.5 bg-white shrink-0" aria-hidden="true" />
                  <span>{info.location || "Bhubaneswar, India"}</span>
                </span>
              </div>

              <h1
                data-hero-reveal
                className="heading-optical text-[2.45rem] sm:text-5xl lg:text-[4.35rem] font-semibold text-white tracking-[0.01em] leading-[1.06] mb-4 font-array max-w-[14ch]"
              >
                Application Security{" "}
                <span className="font-aktura font-normal tracking-normal text-zinc-200">
                  Engineer.
                </span>
              </h1>

              <p
                data-hero-reveal
                className="text-lg sm:text-xl text-zinc-300 font-hand leading-relaxed max-w-[40ch] mb-8"
              >
                {info.heroIntro || "Securing web applications, backend APIs, and AI-enabled products."}
              </p>

              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-2.5 w-full"
              >
                <MagneticButton
                  as="a"
                  href="/#projects"
                  strength={0.15}
                  className="flex min-h-[44px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-array font-semibold uppercase text-xs tracking-wider transition-colors items-center gap-2"
                >
                  <span>Projects</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  as="button"
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  strength={0.15}
                  className="flex min-h-[44px] px-4 py-2.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 text-white font-array font-semibold uppercase text-xs tracking-wider hover:bg-white hover:text-[#050505] hover:border-white transition-colors items-center gap-2"
                >
                  <FileDown aria-hidden="true" className="w-4 h-4" />
                  <span>Resume</span>
                </MagneticButton>

                <a
                  href="/#contact"
                  className="flex min-h-[44px] px-4 py-2.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-zinc-300 font-array font-semibold uppercase text-xs tracking-wider hover:border-white hover:text-white transition-colors items-center gap-2"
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

            {/* Right Column: Clean Monochrome Portrait Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="relative w-full max-w-[340px] sm:max-w-[380px]"
                style={{ perspective: 1000 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <motion.div
                  style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="rounded-[2px] bg-[#0B0B0D] border border-zinc-700 overflow-hidden"
                >
                  <div className="p-3 bg-[#0B0B0D]">
                    <div className="relative aspect-[5/5] w-full overflow-hidden bg-[#020203] border border-zinc-800">
                      <Image
                        src="/chinmaya-kumar-mishra-portrait.png"
                        alt="Chinmaya Kumar Mishra — Application Security Engineer"
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 380px"
                        priority
                        className="object-cover object-top filter grayscale contrast-[1.18] brightness-[0.95]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                        <span className="block font-aktura font-normal text-xl text-white tracking-wide">
                          {info.name}
                        </span>
                        <span className="block font-hand text-sm text-zinc-300">
                          Application Security Engineer
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-3.5 pt-1 space-y-1.5 font-terminal text-[11px] uppercase tracking-wider">
                    <div className="flex items-center justify-between gap-2 py-1 border-b border-zinc-800">
                      <span className="text-zinc-500">Role</span>
                      <span className="text-white text-right">Secure Code LLC</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="text-zinc-500">Location</span>
                      <span className="text-zinc-300 text-right">Bhubaneswar, India</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
