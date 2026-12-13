"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Code2, CheckCircle2 } from "lucide-react";
import { expertiseAreas } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

export default function Skills({ expertiseAreas: propExpertiseAreas }) {
  const areas = propExpertiseAreas || expertiseAreas;
  const areaIcons = {
    appsec: ShieldCheck,
    "ai-sec": Cpu,
    "software-eng": Code2,
  };

  const accentStyles = {
    appsec: "bg-[#365CF5]/10 border-[#365CF5]/25 text-[#2548D9]",
    "ai-sec": "bg-slate-900/5 border-slate-900/15 text-[#171717]",
    "software-eng": "bg-emerald-500/10 border-emerald-600/25 text-emerald-800",
  };

  return (
    <section id="expertise" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div id="skills" className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans mb-3">
            Technical Expertise &amp; Core Stack
          </h2>
          <p className="text-sm sm:text-base text-[#555555] font-sans max-w-[68ch] leading-relaxed">
            Three focused engineering pillars combining application security rigor, AI security engineering, and full-stack software delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {areas.map((area, idx) => {
            const Icon = areaIcons[area.id] || ShieldCheck;
            const iconStyle = accentStyles[area.id] || accentStyles.appsec;

            return (
              <motion.div
                key={area.id}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeInUp}
                transition={{ delay: idx * 0.08 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(54, 92, 245, 0.08)"
                  borderColor="rgba(54, 92, 245, 0.35)"
                  className="rounded-2xl bg-white/95 backdrop-blur-md border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl ${iconStyle} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-mono font-bold text-[#2548D9]">
                          PILLAR {area.areaNumber}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#171717] tracking-tight mb-2 font-sans">
                      {area.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-5">
                      {area.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {area.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333] font-sans leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E7E5E0]">
                    <span className="text-xs font-mono text-[#5C5B56] uppercase tracking-wider block mb-2.5 font-bold">
                      Core Technologies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {area.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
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
