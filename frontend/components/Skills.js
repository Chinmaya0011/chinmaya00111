"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Code2, CheckCircle2 } from "lucide-react";
import { expertiseAreas } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

export default function Skills({ expertiseAreas: propExpertiseAreas }) {
  const areas = propExpertiseAreas || expertiseAreas;
  const areaIcons = {
    fullstack: Code2,
    "software-eng": Code2,
    appsec: ShieldCheck,
    "ai-sec": Cpu,
  };

  const accentStyles = {
    fullstack: "bg-emerald-500/10 border-emerald-600/25 text-emerald-800",
    "software-eng": "bg-emerald-500/10 border-emerald-600/25 text-emerald-800",
    appsec: "bg-[#365CF5]/10 border-[#365CF5]/25 text-[#2548D9]",
    "ai-sec": "bg-[#F3F2EE] border-[#D5D3CC] text-[#171717]",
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
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight font-sans mb-3">
            Technical Skills
          </h2>
          <p className="text-sm sm:text-base text-[#555555] font-sans max-w-[68ch] leading-relaxed">
            Technologies and security topics I work with across full-stack web development, application security, and AI tooling.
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
                  className="rounded-2xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-7 shadow-xs flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-10 h-10 rounded-lg ${iconStyle} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                          <Icon aria-hidden="true" className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold text-[#5C5B56] uppercase tracking-wider">
                          Area {area.areaNumber}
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
                          <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E7E5E0]">
                    <span className="text-xs font-mono text-[#5C5B56] uppercase tracking-wider block mb-2.5 font-bold">
                      Skills &amp; Tools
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
