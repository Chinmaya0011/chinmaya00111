"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  FileDown,
  Mail,
  Github,
  Linkedin,
  ShieldCheck,
  Sparkles,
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

  const springConfig = { stiffness: 160, damping: 20, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-6deg", "6deg"]);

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
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          clearProps: "transform",
        });

        gsap.fromTo(
          "[data-hero-portrait-mask]",
          { clipPath: "inset(100% 0% 0% 0% round 22px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            duration: 1.0,
            delay: 0.12,
            ease: EASE_EDITORIAL,
            clearProps: "clipPath",
          }
        );

        gsap.from("[data-hero-badge]", {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          delay: 0.45,
          ease: EASE_CINEMATIC,
          clearProps: "transform",
        });

        gsap.fromTo(
          "[data-hero-portrait-img]",
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.02,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );

        gsap.fromTo(
          "[data-hero-left]",
          { y: 0, opacity: 1 },
          {
            y: -46,
            opacity: 0.34,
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
            y: -22,
            scale: 0.945,
            opacity: 0.38,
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
          y: 14,
          opacity: 0,
          duration: 0.48,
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
    <>
      <section
        ref={sectionRef}
        className="relative min-h-[92dvh] flex flex-col justify-center pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-transparent z-10"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div
              data-hero-left
              className="lg:col-span-7 flex flex-col items-start"
            >
              <div data-hero-reveal className="mb-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E5E0] text-xs font-mono text-[#444444] shadow-xs">
                  <span className="block rounded-full h-2 w-2 bg-emerald-600" aria-hidden="true" />
                  <span className="font-semibold text-[#171717]">Open to Opportunities</span>
                  <span className="text-[#C8C6BE]" aria-hidden="true">•</span>
                  <span className="text-[#555555]">Bhubaneswar, India</span>
                </div>
              </div>

              <div data-hero-reveal className="mb-4">
                <span className="text-sm sm:text-base font-bold text-[#171717] tracking-tight block">
                  {info.name}
                </span>
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#444444] tracking-wide mt-1">
                  Full-Stack Developer | Application Security | Cybersecurity
                </p>
              </div>

              <h1
                data-hero-reveal
                className="heading-optical text-[2.55rem] sm:text-5xl lg:text-[4.25rem] font-bold text-[#171717] tracking-[-0.03em] leading-[1.03] mb-9 font-sans max-w-[15ch]"
              >
                Building web apps and{" "}
                <span className="relative inline-block whitespace-nowrap text-[#365CF5]">
                  <span>securing</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-1.5 left-0 w-full h-2.5 sm:h-3 overflow-visible pointer-events-none"
                  >
                    <motion.path
                      d="M 2 12 Q 110 3 218 10"
                      stroke="#365CF5"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              pathLength: { delay: 0.55, duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                              opacity: { delay: 0.55, duration: 0.2 },
                            }
                      }
                    />
                  </svg>
                </span>{" "}
                the code behind them.
              </h1>

              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-3 w-full sm:w-auto"
              >
                <MagneticButton
                  as="a"
                  href="/#projects"
                  strength={0.2}
                  className="flex min-h-[44px] px-5 py-3 rounded-lg bg-[#365CF5] text-white font-mono text-xs sm:text-sm font-semibold tracking-wide shadow-md hover:bg-[#2548D9] transition-colors items-center gap-2 group"
                >
                  <span>Explore My Work</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  as="button"
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  strength={0.2}
                  className="flex min-h-[44px] px-5 py-3 rounded-lg bg-white border border-[#E7E5E0] text-[#171717] font-mono text-xs sm:text-sm font-medium tracking-wide shadow-xs hover:bg-[#FAF9F6] hover:border-[#D5D3CC] transition-colors items-center gap-2"
                >
                  <FileDown aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                  <span>Download Resume</span>
                </MagneticButton>

                <a
                  href="/#contact"
                  className="flex min-h-[44px] px-4 py-3 rounded-lg bg-white border border-[#E7E5E0] text-[#171717] font-mono text-xs sm:text-sm font-medium tracking-wide shadow-xs hover:bg-[#FAF9F6] hover:border-[#D5D3CC] hover:text-[#2548D9] transition-colors items-center gap-2"
                >
                  <Mail aria-hidden="true" className="w-4 h-4 text-[#555555]" />
                  <span>Contact Me</span>
                </a>

                <div className="flex items-center gap-2 sm:pl-2 sm:border-l sm:border-[#E7E5E0]">
                  <a
                    href={info.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-white hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#555555] hover:text-[#171717] hover:border-[#D5D3CC] transition-colors shadow-xs"
                    aria-label="GitHub Profile"
                    title="GitHub: chinmaya0011"
                  >
                    <Github aria-hidden="true" className="w-4 h-4" />
                  </a>

                  <a
                    href={info.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-white hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#555555] hover:text-[#2548D9] hover:border-[#365CF5]/30 transition-colors shadow-xs"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn: chinmaya00111"
                  >
                    <Linkedin aria-hidden="true" className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div data-hero-reveal className="hidden lg:flex items-center gap-3 mt-12 text-xs font-mono text-[#5C5B56]">
                <a
                  href="/#about"
                  className="inline-flex items-center gap-2 hover:text-[#2548D9] transition-colors"
                >
                  <ArrowDown aria-hidden="true" className="w-3.5 h-3.5 text-[#365CF5]" />
                  <span>Scroll to explore</span>
                </a>
              </div>
            </div>

            <div data-hero-right className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="relative w-full max-w-[360px] sm:max-w-[410px]"
                style={{ perspective: 1000 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <motion.div
                  style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative"
                >
                  <div className="relative aspect-[4/5] w-full rounded-[32px] p-3 bg-white border border-[#E7E5E0] shadow-[0_30px_70px_-18px_rgba(23,23,23,0.14)]">
                    <div
                      data-hero-portrait-mask
                      className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#F3F2EE]"
                    >
                      <div data-hero-portrait-img className="relative w-full h-full">
                        <Image
                          src="/chinmaya-kumar-mishra-portrait.png"
                          alt="Chinmaya Kumar Mishra — Full-Stack Developer"
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 410px"
                          priority
                          className="object-cover object-top filter contrast-[1.03] saturate-[1.02]"
                        />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />

                      <div className="absolute bottom-3 inset-x-3 p-3 rounded-lg bg-white border border-[#E7E5E0] shadow-sm flex items-center justify-between pointer-events-none">
                        <div className="flex items-center gap-2">
                          <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                          <span className="text-xs font-mono font-bold text-[#171717] tracking-tight">
                            Chinmaya K. Mishra
                          </span>
                        </div>
                        <span className="text-xs font-mono font-semibold text-[#444444]">
                          Full-Stack · AppSec
                        </span>
                      </div>
                    </div>
                  </div>

                  <div data-hero-badge className="absolute -top-4 -right-3 sm:-right-6 z-20">
                    <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E7E5E0] shadow-md flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#365CF5]/10 text-[#2548D9] flex items-center justify-center shrink-0">
                        <Sparkles aria-hidden="true" className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-xs font-bold text-[#171717] whitespace-nowrap leading-tight">
                          20+ Client Projects
                        </span>
                        <span className="text-[11px] font-mono text-[#5C5B56] tracking-wide">
                          Full-Stack Builder
                        </span>
                      </div>
                    </div>
                  </div>

                  <div data-hero-badge className="absolute -bottom-4 -left-3 sm:-left-6 z-20">
                    <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E7E5E0] shadow-md flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-700 flex items-center justify-center shrink-0">
                        <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-xs font-bold text-[#171717] whitespace-nowrap leading-tight">
                          OWASP &amp; AppSec
                        </span>
                        <span className="text-[11px] font-mono text-[#5C5B56] tracking-wide">
                          Secure Code Review
                        </span>
                      </div>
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
