"use client";

import { motion } from "framer-motion";
import { personalInfo, education, certifications } from "@/data/portfolioData";
import { Shield, Lock, Cpu, GraduationCap, Award, ExternalLink } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const principles = [
  {
    title: "Security by Architecture",
    desc: "Preventing flaws at design time with strict trust boundaries, input validation, and least-privilege access control.",
    icon: Lock,
  },
  {
    title: "Data Flow Traceability",
    desc: "Mapping untrusted client inputs through source-to-sink analysis to catch injection, IDOR/BOLA, and logic bypasses.",
    icon: Shield,
  },
  {
    title: "Maintainable Systems",
    desc: "Shipping modular Next.js, React, and Node.js architectures that product teams can audit, test, and scale.",
    icon: Cpu,
  },
];

export default function About({
  personalInfo: propPersonalInfo,
  education: propEducation,
  certifications: propCertifications,
}) {
  const info = propPersonalInfo || personalInfo;
  const edu = propEducation || education;
  const certs = propCertifications || certifications;

  return (
    <section id="about" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans mb-3">
            {info.aboutHeading}
          </h2>

          <p className="text-sm sm:text-base text-[#555555] font-sans max-w-[68ch] leading-relaxed">
            AI Application Security Engineer &amp; Full-Stack Builder with 2+ years of experience shipping web platforms, backend APIs, and LLM-driven security tooling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="lg:col-span-7"
          >
            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.08)"
              borderColor="rgba(54, 92, 245, 0.3)"
              className="p-6 sm:p-8 bg-white/95 backdrop-blur-md border border-[#E7E5E0] shadow-xs rounded-2xl"
            >
              <div className="space-y-4 text-sm sm:text-base text-[#333333] font-sans leading-relaxed max-w-[68ch]">
                <p>
                  I am a Full-Stack Engineer working at the intersection of Application Security and AI, with 2+ years of production experience building web applications and developer-focused security tools.
                </p>
                <p>
                  At <span className="font-semibold text-[#171717]">Secure Code LLC</span>, I build AI-powered application security workflows that connect GitHub repositories with automated Semgrep AST scanning and LLM-driven vulnerability triage.
                </p>
                <p>
                  Rather than treating security as a post-release checklist, I approach it as systems engineering: tracing architecture and data flows, validating trust boundaries, and preventing cross-tenant access control failures at the code level.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 mt-7 border-t border-[#E7E5E0]">
                {principles.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[#2548D9]">
                        <Icon className="w-4 h-4 shrink-0" />
                        <h3 className="text-sm font-bold text-[#171717] font-sans">
                          {p.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="lg:col-span-5 space-y-6"
          >
            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.08)"
              borderColor="rgba(54, 92, 245, 0.3)"
              className="p-6 sm:p-7 bg-white/95 backdrop-blur-md border border-[#E7E5E0] shadow-xs rounded-2xl space-y-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2548D9] uppercase tracking-wider mb-3">
                  <GraduationCap className="w-4 h-4" />
                  <h3>Education</h3>
                </div>
                <p className="text-sm font-bold text-[#171717] font-sans">
                  {edu.degree}
                </p>
                <p className="text-sm font-medium text-[#333333] font-sans">
                  {edu.institution}
                </p>
                <p className="text-xs font-mono text-[#5C5B56] mt-1">
                  {edu.location} · {edu.period}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E7E5E0]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2548D9] uppercase tracking-wider mb-3">
                  <Award className="w-4 h-4" />
                  <h3>Verified Certifications</h3>
                </div>

                <div className="divide-y divide-[#E7E5E0]">
                  {certs.map((cert) => (
                    <a
                      key={cert.name}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.name} credential on ${cert.title}`}
                      className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 group min-h-[44px]"
                    >
                      <div className="min-w-0">
                        <span className="text-[11px] font-mono font-bold text-[#2548D9] block">
                          {cert.title}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#171717] font-sans group-hover:text-[#2548D9] transition-colors block">
                          {cert.name}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-800 font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 shrink-0">
                        <span>{cert.status}</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
