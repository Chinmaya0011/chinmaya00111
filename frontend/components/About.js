"use client";

import { motion } from "framer-motion";
import { personalInfo, education } from "@/data/portfolioData";
import { Shield, Lock, Cpu, GraduationCap } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const principles = [
  {
    title: "Full-Stack Builds",
    desc: "Shipping web applications, REST APIs, and multi-tenant features with React, Next.js, Node.js, and MongoDB.",
    icon: Cpu,
  },
  {
    title: "Secure Code",
    desc: "Checking authentication flows, tenant access rules, and user inputs carefully during development and review.",
    icon: Lock,
  },
  {
    title: "AI Tooling",
    desc: "Using static analysis and LLMs as practical helpers to triage findings and explain unfamiliar codebases.",
    icon: Shield,
  },
];

export default function About({
  personalInfo: propPersonalInfo,
  education: propEducation,
}) {
  const info = propPersonalInfo || personalInfo;
  const edu = propEducation || education;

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
          <h2 className="heading-optical text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight font-sans mb-3">
            {info.aboutHeading}
          </h2>

          <p className="text-sm sm:text-base text-[#555555] font-sans max-w-[68ch] leading-relaxed">
            Full-Stack Developer building web applications and backend APIs, with a practical focus on application security and AI-assisted developer tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="lg:col-span-8"
          >
            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.08)"
              borderColor="rgba(54, 92, 245, 0.3)"
              className="p-6 sm:p-8 bg-white border border-[#E7E5E0] shadow-xs rounded-2xl"
            >
              <div className="space-y-4 text-sm sm:text-base text-[#333333] font-sans leading-relaxed max-w-[68ch]">
                {(info.aboutBio || personalInfo.aboutBio).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 mt-7 border-t border-[#E7E5E0]">
                {principles.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="space-y-1.5">
                      <Icon aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                      <h3 className="text-sm font-bold text-[#171717] font-sans whitespace-nowrap">
                        {p.title}
                      </h3>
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
            className="lg:col-span-4 space-y-6"
          >
            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.08)"
              borderColor="rgba(54, 92, 245, 0.3)"
              className="p-6 sm:p-7 bg-white border border-[#E7E5E0] shadow-xs rounded-2xl"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#444444] uppercase tracking-wider mb-3">
                  <GraduationCap aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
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
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
