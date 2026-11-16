"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Code2, CheckCircle2, Terminal, Layers, Sparkles } from "lucide-react";
import { expertiseAreas } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

export default function Skills() {
  const areaIcons = {
    appsec: ShieldCheck,
    "ai-sec": Cpu,
    "software-eng": Code2,
  };

  const accentGradients = {
    appsec: "from-blue-500/10 to-indigo-500/10 border-blue-500/20 text-blue-600",
    "ai-sec": "from-purple-500/10 to-pink-500/10 border-purple-500/20 text-purple-600",
    "software-eng": "from-emerald-500/10 to-teal-500/10 border-emerald-500/20 text-emerald-600",
  };

  return (
    <section id="expertise" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div id="skills" className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
            <Layers className="w-3.5 h-3.5 text-[#3B5BFF]" />
            <span>TECHNICAL DOMAINS // 02</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans mb-3">
            Technical Expertise &amp; Core Stack
          </h2>
          <p className="text-sm sm:text-base text-[#666666] font-sans">
            Three focused engineering pillars combining production full-stack systems, application security rigor, and AI workflow intelligence.
          </p>
        </motion.div>

        {/* 3 Focused Expertise Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {expertiseAreas.map((area, idx) => {
            const Icon = areaIcons[area.id] || ShieldCheck;
            const gradientStyle = accentGradients[area.id] || accentGradients.appsec;

            return (
              <motion.div
                key={area.id}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeInUp}
                transition={{ delay: idx * 0.09 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 91, 255, 0.08)"
                  borderColor="rgba(59, 91, 255, 0.35)"
                  className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/50 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    {/* Header: Area Number & Icon */}
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradientStyle} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-mono font-bold text-[#3B5BFF]">
                          PILLAR {area.areaNumber}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#171717] tracking-tight mb-2 font-sans">
                      {area.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#666666] font-sans leading-relaxed mb-5">
                      {area.description}
                    </p>

                    {/* Points list */}
                    <ul className="space-y-2.5 mb-6">
                      {area.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#3B5BFF] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevant Technologies Pills */}
                  <div className="pt-4 border-t border-[#E7E5E0]">
                    <span className="text-[10px] font-mono text-[#888888] uppercase tracking-wider block mb-2.5 font-bold">
                      Verified Technologies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {area.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] font-mono text-[#171717] group-hover:border-[#3B5BFF]/20 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
