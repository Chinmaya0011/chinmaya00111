"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Code2, CheckCircle2, Award, Zap, Sparkles } from "lucide-react";
import AnimatedCounter from "./ui/AnimatedCounter";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const stats = [
  {
    target: "2",
    suffix: "+",
    label: "Years Engineering",
    sublabel: "Specializing in Full-Stack & Application Security",
    icon: Code2,
    accent: "from-blue-500/10 to-indigo-500/10",
    iconColor: "text-blue-600",
  },
  {
    target: "20",
    suffix: "+",
    label: "Solutions Delivered",
    sublabel: "Production web applications, APIs & SaaS systems",
    icon: Award,
    accent: "from-emerald-500/10 to-teal-500/10",
    iconColor: "text-emerald-600",
  },
  {
    target: "15",
    suffix: "+",
    label: "Vulnerability Patterns Mitigated",
    sublabel: "OWASP Top 10, AST security rules & SAST scanning",
    icon: ShieldCheck,
    accent: "from-purple-500/10 to-indigo-500/10",
    iconColor: "text-purple-600",
  },
  {
    target: "99.9",
    suffix: "%",
    decimals: 1,
    label: "System Uptime & Quality",
    sublabel: "High reliability, clean architecture & automated tests",
    icon: Zap,
    accent: "from-amber-500/10 to-orange-500/10",
    iconColor: "text-amber-600",
  },
];

export default function Statistics() {
  return (
    <section className="py-14 sm:py-20 relative border-t border-[#E7E5E0] bg-transparent">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#3B5BFF]" />
              <span>KEY METRICS &amp; IMPACT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] tracking-tight font-sans">
              Measurable Engineering Results
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#666666] font-sans max-w-sm">
            Proven track record of delivering resilient full-stack systems, automated security tooling, and client satisfaction.
          </p>
        </motion.div>

        {/* 4 Bento Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeInUp}
                transition={{ delay: idx * 0.08 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 91, 255, 0.08)"
                  borderColor="rgba(59, 91, 255, 0.3)"
                  className="bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/40 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.accent} border border-black/5 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                      <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                    </div>
                    <span className="text-[10px] font-mono text-[#888888] font-bold tracking-wider">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#171717] font-sans tracking-tight mb-1.5 flex items-baseline">
                      <AnimatedCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        decimals={stat.decimals || 0}
                      />
                    </div>
                    <h3 className="text-sm font-bold text-[#171717] font-sans tracking-tight mb-1">
                      {stat.label}
                    </h3>
                    <p className="text-xs text-[#666666] font-sans leading-relaxed">
                      {stat.sublabel}
                    </p>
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
