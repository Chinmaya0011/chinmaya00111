"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, CheckCircle2, ShieldCheck, ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const testimonials = [
  {
    id: 1,
    name: "Dr. A. Pattanaik",
    role: "Founder & Healthcare Director",
    project: "BookSaathi Practice SaaS",
    content:
      "Chinmaya engineered our multi-tenant SaaS frontend and real-time backend with outstanding precision. His emphasis on data isolation, secure authentication, and seamless UX made our platform launch flawlessly.",
    tags: ["Full-Stack", "Socket.IO", "HIPAA/Data Security"],
    rating: 5,
  },
  {
    id: 2,
    name: "Alex V.",
    role: "Engineering Lead & Security Researcher",
    project: "Security Tooling & SAST Workflow",
    content:
      "A rare developer who writes clean full-stack code while genuinely thinking like an application security engineer. He identified critical authorization edge-cases and delivered robust Semgrep AST rules with clear documentation.",
    tags: ["AppSec", "Semgrep AST", "API Hardening"],
    rating: 5,
  },
  {
    id: 3,
    name: "R. Sharma",
    role: "Product Manager",
    project: "AI Repository Assistant",
    content:
      "Chinmaya built an AI-driven repository assistant that exceeded our expectations. Fast turnarounds, proactive communication, and an unwavering commitment to writing clean, maintainable code.",
    tags: ["Next.js", "OpenAI / RAG", "GitHub API"],
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#3B5BFF]" />
              <span>CLIENT FEEDBACK &amp; ENDORSEMENTS // 07</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans">
              Trusted by Founders &amp; Engineers
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#666666] font-sans max-w-sm">
            What founders, managers, and collaborators say about my development speed, security rigor, and architectural reliability.
          </p>
        </motion.div>

        {/* 3 Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              variants={fadeInUp}
              transition={{ delay: idx * 0.1 }}
            >
              <SpotlightCard
                spotlightColor="rgba(59, 91, 255, 0.08)"
                borderColor="rgba(59, 91, 255, 0.35)"
                className="bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/50 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Top Quote & Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#E7E5E0] group-hover:text-[#3B5BFF]/40 transition-colors" />
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed mb-6 italic">
                    &ldquo;{item.content}&rdquo;
                  </p>
                </div>

                {/* Author Info & Verified Badge */}
                <div className="pt-4 border-t border-[#E7E5E0]">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-bold text-[#171717] font-sans tracking-tight">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#666666] font-sans">
                        {item.role}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5E0] text-[#555555]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
