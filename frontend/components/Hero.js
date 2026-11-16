"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Mail,
  Github,
  Linkedin,
  ShieldCheck,
  Terminal,
  Cpu,
  Sparkles,
  CheckCircle2,
  Lock,
  Code2
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import dynamic from "next/dynamic";
import MagneticButton from "./ui/MagneticButton";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });

const techTicker = [
  "React & Next.js",
  "Node.js & Express",
  "Application Security",
  "OWASP Top 10",
  "AST & Semgrep",
  "MongoDB",
  "API Hardening",
  "Docker",
  "LLM Security",
  "OAuth 2.0"
];

export default function Hero() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Smooth 3D tilt tracking for portrait studio card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 20, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-7deg", "7deg"]);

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

  // Stagger variants for word reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <>
      <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden bg-transparent">
        
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

            {/* Left Column (7 cols): Editorial Typography & Actions */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 flex flex-col items-start"
            >
              {/* Badge: Availability Beacon */}
              <motion.div variants={itemVariants} className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E7E5E0] text-xs font-mono text-[#444444] shadow-xs">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="font-semibold text-[#171717]">Available Worldwide</span>
                  <span className="text-[#C8C6BE]">•</span>
                  <span className="text-[#666666]">Full-Stack &amp; AppSec</span>
                </div>
              </motion.div>

              {/* Identity & Sub-badge */}
              <motion.div variants={itemVariants} className="mb-3">
                <span className="text-sm sm:text-base font-bold text-[#171717] tracking-tight block">
                  Chinmaya Kumar Mishra
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#3B5BFF] uppercase tracking-wider">
                    Full-Stack &amp; Application Security Engineer
                  </span>
                </div>
              </motion.div>

              {/* Bold Editorial Headline with Gradient Underline */}
              <motion.h1
                variants={itemVariants}
                className="text-[2.6rem] sm:text-5xl lg:text-[4rem] font-extrabold text-[#171717] tracking-tight leading-[1.08] mb-5 font-sans"
              >
                Building resilient web apps.{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#3B5BFF] via-[#4F75FF] to-[#2563EB]">
                    Securing
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-1.5 left-0 w-full h-2.5 sm:h-3 overflow-visible pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3B5BFF" />
                        <stop offset="100%" stopColor="#60A5FA" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 2 12 Q 110 3 218 10"
                      stroke="url(#heroGradient)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              pathLength: { delay: 0.55, duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                              opacity: { delay: 0.55, duration: 0.2 }
                            }
                      }
                    />
                  </svg>
                </span>{" "}
                production systems.
              </motion.h1>

              {/* Narrative Subtext */}
              <motion.p
                variants={itemVariants}
                className="text-[#555555] text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-8 max-w-xl font-sans"
              >
                Specializing in Next.js, Node.js, and automated application security. Bridging full-stack engineering with deep vulnerability analysis, AST scanners, and defense-in-depth architecture.
              </motion.p>

              {/* Interactive Magnetic CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-10"
              >
                {/* Primary Button: View Work */}
                <MagneticButton
                  as="a"
                  href="/#projects"
                  strength={0.2}
                  className="px-6 py-3.5 rounded-xl bg-[#3B5BFF] text-white font-mono text-xs sm:text-sm font-semibold tracking-wide shadow-md hover:bg-[#2F4EE6] transition-all flex items-center gap-2 group"
                >
                  <span>Explore Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>

                {/* Secondary Button: Terminal Playground */}
                <MagneticButton
                  as="a"
                  href="/#terminal"
                  strength={0.2}
                  className="px-5 py-3.5 rounded-xl bg-white border border-[#E7E5E0] text-[#171717] font-mono text-xs sm:text-sm font-medium tracking-wide shadow-xs hover:bg-[#FAF9F6] hover:border-[#D5D3CC] transition-all flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4 text-[#3B5BFF]" />
                  <span>Launch Terminal</span>
                </MagneticButton>

                {/* Resume Trigger */}
                <MagneticButton
                  as="button"
                  onClick={() => setResumeModalOpen(true)}
                  strength={0.2}
                  className="px-4 py-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#444444] font-mono text-xs font-medium tracking-wide shadow-xs hover:bg-white hover:text-[#171717] transition-all flex items-center gap-2"
                >
                  <FileDown className="w-4 h-4 text-[#3B5BFF]" />
                  <span>CV</span>
                </MagneticButton>

                {/* Social Icon Pills */}
                <div className="flex items-center gap-1.5 ml-0 sm:ml-2">
                  <a
                    href={personalInfo.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#666666] hover:text-[#171717] hover:border-[#D5D3CC] transition-all shadow-xs"
                    aria-label="GitHub Profile"
                    title="GitHub: chinmaya0011"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  <a
                    href={personalInfo.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#666666] hover:text-[#3B5BFF] hover:border-[#3B5BFF]/30 transition-all shadow-xs"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn: chinmaya00111"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>

                  <a
                    href={personalInfo.links.email}
                    className="p-3 rounded-xl bg-white hover:bg-[#F3F2EE] border border-[#E7E5E0] text-[#666666] hover:text-[#171717] hover:border-[#D5D3CC] transition-all shadow-xs"
                    aria-label="Send direct email"
                    title={personalInfo.email}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>

              {/* Quick Tech Pill Ticker */}
              <motion.div variants={itemVariants} className="w-full">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block mb-2.5">
                  Core Technologies &amp; Capabilities
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {techTicker.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/90 border border-[#E7E5E0] text-[11px] font-mono text-[#333333] shadow-2xs hover:border-[#3B5BFF]/40 hover:text-[#3B5BFF] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column (5 cols): 3D Perspective Studio Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="relative w-full max-w-[340px] sm:max-w-[380px]"
                style={{ perspective: 1000 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* 3D tilt + gentle floating spring */}
                <motion.div
                  style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                  animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
                  transition={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: { duration: 6, ease: "easeInOut", repeat: Infinity }
                        }
                  }
                  className="relative will-change-transform"
                >
                  {/* Outer Bezel Card */}
                  <div className="relative aspect-[4/5] w-full rounded-[32px] p-3 bg-white/90 backdrop-blur-xl border border-[#E7E5E0] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12)] transition-all">

                    {/* Inner Photo Container */}
                    <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-gradient-to-b from-[#EDEDF2] to-[#DFDFE6]">
                      <Image
                        src="/chinmaya.png"
                        alt="Chinmaya Kumar Mishra — Full-Stack & Application Security Engineer"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                        priority
                        className="object-cover object-top filter contrast-[1.03] saturate-[1.02]"
                      />

                      {/* Vignette Overlay */}
                      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />

                      {/* Studio Bottom Bar */}
                      <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/50 shadow-sm flex items-center justify-between pointer-events-none">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-xs font-mono font-bold text-[#171717] tracking-tight">
                            Chinmaya K. Mishra
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-semibold text-[#3B5BFF]">
                          Full-Stack · AppSec
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Stat Chip 1: 2+ Yrs Experience (Top-Right) */}
                  <motion.div
                    animate={shouldReduceMotion ? {} : { y: [-4, 4, -4] }}
                    transition={
                      shouldReduceMotion
                        ? {}
                        : { duration: 3.8, ease: "easeInOut", repeat: Infinity }
                    }
                    className="absolute -top-4 -right-4 sm:-right-6 z-20"
                  >
                    <div className="px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-[#E7E5E0] shadow-md flex items-center gap-2.5 hover:border-[#3B5BFF]/40 transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-[#3B5BFF]/10 text-[#3B5BFF] flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-xs font-bold text-[#171717] whitespace-nowrap leading-tight">
                          2+ Yrs Experience
                        </span>
                        <span className="text-[9px] font-mono text-[#888888] uppercase tracking-wider">
                          Full-Stack Dev
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating Stat Chip 2: OWASP & AppSec (Bottom-Left) */}
                  <motion.div
                    animate={shouldReduceMotion ? {} : { y: [4, -4, 4] }}
                    transition={
                      shouldReduceMotion
                        ? {}
                        : { duration: 4.2, ease: "easeInOut", repeat: Infinity, delay: 0.3 }
                    }
                    className="absolute -bottom-4 -left-4 sm:-left-6 z-20"
                  >
                    <div className="px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-[#E7E5E0] shadow-md flex items-center gap-2.5 hover:border-[#3B5BFF]/40 transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-xs font-bold text-[#171717] whitespace-nowrap leading-tight">
                          OWASP &amp; AppSec
                        </span>
                        <span className="text-[9px] font-mono text-[#888888] uppercase tracking-wider">
                          Vulnerability Hunter
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Modals */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
