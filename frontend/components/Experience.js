"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, Sparkles, Building2, CheckCircle2 } from "lucide-react";
import { experiences } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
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
            <Briefcase className="w-3.5 h-3.5 text-[#3B5BFF]" />
            <span>CAREER JOURNEY // 06</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans mb-3">
            Professional Experience &amp; Impact
          </h2>
          <p className="text-sm sm:text-base text-[#666666] font-sans">
            Engineering application security platforms, AI repository integrations, and client full-stack products.
          </p>
        </motion.div>

        {/* Minimal Timeline */}
        <div className="space-y-6 max-w-4xl">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              variants={fadeInUp}
              transition={{ delay: index * 0.09 }}
            >
              <SpotlightCard
                spotlightColor="rgba(59, 91, 255, 0.08)"
                borderColor={exp.isCurrent ? "rgba(59, 91, 255, 0.45)" : "rgba(59, 91, 255, 0.25)"}
                className={`rounded-2xl border p-6 sm:p-7 shadow-xs hover:shadow-md transition-all ${
                  exp.isCurrent
                    ? "bg-white/95 border-[#3B5BFF]/35"
                    : "bg-white/90 border-[#E7E5E0] hover:border-[#D5D3CC]"
                }`}
              >
                {/* Header: Company, Role, Date, Location */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E7E5E0]">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] flex items-center justify-center text-[#171717] font-bold">
                        <Building2 className="w-4 h-4 text-[#3B5BFF]" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#171717] font-sans tracking-tight">
                        {exp.company}
                      </h3>
                      {exp.isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#171717] text-white flex items-center gap-1.5 shadow-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>CURRENT</span>
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#3B5BFF] mt-1 font-mono flex items-center gap-2 flex-wrap">
                      <span>{exp.role}</span>
                      <span className="text-[#D5D3CC]">•</span>
                      <span className="text-[#666666] font-normal flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#888888]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#171717] bg-[#FAF9F6] px-3 py-1.5 rounded-lg border border-[#E7E5E0] self-start sm:self-auto shrink-0 shadow-2xs">
                    <Calendar className="w-3.5 h-3.5 text-[#3B5BFF]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Tags */}
                {exp.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
