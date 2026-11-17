"use client";

import { motion, useReducedMotion } from "framer-motion";
import { 
  ShieldCheck, 
  Code2, 
  Cpu, 
  Terminal, 
  Lock, 
  Server, 
  Database, 
  Layers,
  Sparkles
} from "lucide-react";

const marqueeItems = [
  { name: "Next.js 15 App Router", icon: Code2, color: "text-[#171717]" },
  { name: "React 19 & Tailwind", icon: Layers, color: "text-[#3B5BFF]" },
  { name: "Node.js & Express APIs", icon: Server, color: "text-emerald-600" },
  { name: "AST & Semgrep Scanning", icon: ShieldCheck, color: "text-purple-600" },
  { name: "OWASP Top 10 Mitigation", icon: Lock, color: "text-rose-600" },
  { name: "MongoDB & Vector Stores", icon: Database, color: "text-emerald-700" },
  { name: "OAuth 2.0 & JWT Security", icon: Lock, color: "text-amber-600" },
  { name: "LLM Security & RAG", icon: Cpu, color: "text-blue-600" },
  { name: "Docker & CI/CD Pipelines", icon: Terminal, color: "text-indigo-600" },
  { name: "Zero-Trust Architecture", icon: ShieldCheck, color: "text-teal-600" },
];

export default function InfiniteMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full overflow-hidden py-4 border-y border-[#E7E5E0] bg-white/70 backdrop-blur-md select-none group">
      {/* Left and Right Fade Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex w-max items-center gap-6 animate-marquee group-hover:[animation-play-state:paused]">
        {/* Render twice for continuous loop */}
        {[...marqueeItems, ...marqueeItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono font-medium text-[#171717] hover:border-[#3B5BFF]/40 hover:text-[#3B5BFF] transition-all shadow-2xs whitespace-nowrap cursor-default"
            >
              <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
