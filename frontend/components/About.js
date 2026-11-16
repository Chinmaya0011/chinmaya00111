"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo, education, certifications } from "@/data/portfolioData";
import { Shield, Terminal, ArrowUpRight, CheckCircle2, Lock, Cpu, Sparkles, GraduationCap, Award } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const principles = [
  {
    title: "Security by Architecture",
    desc: "Vulnerabilities are prevented at the blueprint stage through strict trust boundaries, sanitization, and least-privilege access control.",
    icon: Lock,
  },
  {
    title: "Data Flow Traceability",
    desc: "Every untrusted client payload is mapped through source-to-sink AST analysis to prevent injection, IDOR, and logic flaws.",
    icon: Shield,
  },
  {
    title: "Clean, Maintainable Code",
    desc: "Writing modular, scalable React, Next.js, and Node.js systems that teams love to maintain, deploy, and scale.",
    icon: Cpu,
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("philosophy");

  return (
    <section id="about" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#3B5BFF]" />
            <span>ABOUT &amp; PHILOSOPHY // 01</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans mb-3">
            {personalInfo.aboutHeading}
          </h2>

          <p className="text-sm sm:text-base text-[#666666] font-sans">
            Full-Stack Developer with 2+ years of production experience based in Odisha, India, building modern web systems with an uncompromising security mindset.
          </p>
        </motion.div>

        {/* Bento Grid: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column (7 cols): Editorial Narrative Storytelling */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="lg:col-span-7 space-y-6"
          >
            {/* Main Narrative Card */}
            <SpotlightCard
              spotlightColor="rgba(59, 91, 255, 0.08)"
              borderColor="rgba(59, 91, 255, 0.3)"
              className="p-6 sm:p-8 bg-white/90 backdrop-blur-md border border-[#E7E5E0] shadow-xs rounded-2xl"
            >
              <div className="space-y-4 text-sm sm:text-base text-[#444444] font-sans leading-relaxed">
                <p>
                  I am a Full-Stack Engineer with over 2 years of experience building scalable web applications, robust backend APIs, and developer-focused security platforms.
                </p>
                <p>
                  At <span className="font-semibold text-[#171717]">Secure Code LLC</span>, I engineer AI-assisted security tooling that bridges code repositories with automated static scanning workflows, AST parsing, and remediation engines to pinpoint and mitigate vulnerabilities before they hit production.
                </p>
                <p>
                  Rather than treating security as an afterthought or a compliance checklist, I approach security from an engineering perspective: dissecting architecture, verifying trust boundaries, preventing IDOR/broken access controls, and ensuring zero-trust data flows.
                </p>
              </div>

              {/* 3 Principles Horizontal Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 mt-6 border-t border-[#E7E5E0]">
                {principles.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                      <Icon className="w-4 h-4 text-[#3B5BFF] mb-2" />
                      <h4 className="text-xs font-bold text-[#171717] font-sans mb-1">
                        {p.title}
                      </h4>
                      <p className="text-[11px] text-[#666666] font-sans leading-normal">
                        {p.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column (5 cols): Interactive Inspector Tabs & Credentials */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="lg:col-span-5 space-y-6"
          >
            {/* Interactive Tab Box */}
            <SpotlightCard
              spotlightColor="rgba(59, 91, 255, 0.08)"
              borderColor="rgba(59, 91, 255, 0.3)"
              className="p-6 sm:p-7 bg-white/90 backdrop-blur-md border border-[#E7E5E0] shadow-xs rounded-2xl"
            >
              {/* Tab Buttons */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] mb-5">
                {[
                  { id: "philosophy", label: "Focus" },
                  { id: "education", label: "Education" },
                  { id: "certifications", label: "Certs" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 py-1.5 text-xs font-mono font-medium rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "text-[#3B5BFF] font-semibold bg-white shadow-xs border border-[#E7E5E0]"
                        : "text-[#666666] hover:text-[#171717]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Engineering Focus */}
              {activeTab === "philosophy" && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                    <span className="text-[10px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider block mb-1">
                      Full-Stack Craft
                    </span>
                    <p className="text-xs text-[#444444] font-sans">
                      Next.js 15, React 19, TypeScript, Node.js, Express, MongoDB, and Tailwind CSS.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                    <span className="text-[10px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider block mb-1">
                      Application Security
                    </span>
                    <p className="text-xs text-[#444444] font-sans">
                      OWASP Top 10 mitigation, Semgrep AST rule authoring, JWT/OAuth 2.0 flows, and RBAC enforcement.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                    <span className="text-[10px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider block mb-1">
                      DevSecOps &amp; Tooling
                    </span>
                    <p className="text-xs text-[#444444] font-sans">
                      Docker containerization, GitHub Actions CI/CD security gates, and automated code review workflows.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 2: Education */}
              {activeTab === "education" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <GraduationCap className="w-4 h-4 text-[#3B5BFF]" />
                      <h4 className="text-xs font-bold font-mono text-[#171717] uppercase">
                        {education.degree}
                      </h4>
                    </div>
                    <p className="text-xs font-sans font-medium text-[#333333]">
                      {education.institution}
                    </p>
                    <p className="text-[11px] font-sans text-[#777777] mt-0.5">
                      {education.location} • {education.period}
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 3: Certifications */}
              {activeTab === "certifications" && (
                <div className="space-y-2.5">
                  {certifications.map((cert) => (
                    <div
                      key={cert.name}
                      className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] flex items-center justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#3B5BFF] block">
                          {cert.title}
                        </span>
                        <h4 className="text-xs font-bold text-[#171717] font-sans">
                          {cert.name}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-600 font-semibold px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                        {cert.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </SpotlightCard>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
