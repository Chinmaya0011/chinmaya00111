"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  ChevronDown, 
  Lock, 
  Terminal, 
  Cpu, 
  CheckCircle2, 
  Layers,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const caseStudies = [
  {
    id: "case-01",
    num: "CASE STUDY 01",
    title: "Automated AST & Semgrep CI/CD Security Gates",
    subtitle: "Eliminating IDOR and injection vulnerabilities at the pull-request stage",
    icon: Terminal,
    accent: "text-[#3B5BFF] bg-[#3B5BFF]/10",
    challenge:
      "Modern agile teams move fast, often introducing subtle authorization flaws (IDOR/BOLA) and unsanitized parameters that dynamic vulnerability scanners miss until post-deployment.",
    solution:
      "Authored custom Abstract Syntax Tree (AST) rules in Semgrep integrated into GitHub Actions. Scanned code diffs automatically to enforce tenant ID checks on all database mutation queries and verified JWT authorization claims.",
    impact: [
      "100% automated scanning on every PR without slowing developer workflows",
      "Intercepted 15+ potential authorization bypasses before reaching staging",
      "Decreased post-release remediation cycles by over 75%"
    ],
    technologies: ["Semgrep AST", "GitHub Actions", "Node.js", "OWASP Top 10", "Docker"]
  },
  {
    id: "case-02",
    num: "CASE STUDY 02",
    title: "Zero-Trust Multi-Tenant Architecture in MERN Stack",
    subtitle: "Enforcing tenant-level data isolation and preventing cross-account access",
    icon: ShieldCheck,
    accent: "text-emerald-600 bg-emerald-500/10",
    challenge:
      "In multi-tenant SaaS platforms (such as BookSaathi), a single missing filter in a backend query can expose sensitive patient or customer data across business accounts.",
    solution:
      "Architected global Mongoose query interceptors and middleware that automatically inject cryptographic tenant identifiers into all read, write, and atomic update operations.",
    impact: [
      "Guaranteed zero data leakage between independent organization workspaces",
      "Defended against parameter tampering and direct object reference exploitation",
      "Passed end-to-end security audits with zero data leakage findings"
    ],
    technologies: ["MongoDB", "Express.js", "JWT / RBAC", "Socket.IO", "Next.js"]
  },
  {
    id: "case-03",
    num: "CASE STUDY 03",
    title: "LLM Security & Adversarial Prompt Defense",
    subtitle: "Hardening AI repository chatbots against prompt injection and data exfiltration",
    icon: Cpu,
    accent: "text-purple-600 bg-purple-500/10",
    challenge:
      "AI-powered assistants interacting with private codebases are susceptible to indirect prompt injection, prompt leakage, and unauthorized retrieval across repository boundaries.",
    solution:
      "Implemented strict dual-phase isolation: pre-filtering vector embeddings strictly by user permissions, wrapping inputs with structured delimiter sandboxing, and validating LLM responses with AST schema checkers.",
    impact: [
      "Mitigated indirect injection attacks embedded in repository markdown or commit messages",
      "Protected system instructions and internal API credentials from extraction",
      "Maintained accurate, context-aware code analysis with zero latency overhead"
    ],
    technologies: ["OpenAI API", "RAG Embeddings", "Prompt Sandboxing", "Python", "Node.js"]
  }
];

export default function SecurityArchitecture() {
  const [activeAccordion, setActiveAccordion] = useState("case-01");

  const toggleAccordion = (id) => {
    setActiveAccordion((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
            <Lock className="w-3.5 h-3.5 text-[#3B5BFF]" />
            <span>ARCHITECTURAL CASE STUDIES // 06</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight mb-3 font-sans">
            Security Engineering Deep-Dives
          </h2>

          <p className="text-sm sm:text-base text-[#666666] font-sans leading-relaxed">
            Real-world architectural challenges, defensive methodologies, and verified outcomes from production engineering and application security audits.
          </p>
        </motion.div>

        {/* Interactive Accordion List */}
        <div className="space-y-4">
          {caseStudies.map((cs) => {
            const isOpen = activeAccordion === cs.id;
            const Icon = cs.icon;

            return (
              <SpotlightCard
                key={cs.id}
                spotlightColor="rgba(59, 91, 255, 0.08)"
                borderColor={isOpen ? "rgba(59, 91, 255, 0.45)" : "rgba(59, 91, 255, 0.2)"}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-white/95 border-[#3B5BFF]/40 shadow-md"
                    : "bg-white/85 border-[#E7E5E0] hover:border-[#D5D3CC]"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleAccordion(cs.id)}
                  className="w-full p-5 sm:p-7 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl ${cs.accent} flex items-center justify-center shrink-0 border border-black/5`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-[#3B5BFF] uppercase tracking-wider">
                          {cs.num}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold text-[#171717] font-sans tracking-tight">
                        {cs.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#666666] font-sans mt-0.5">
                        {cs.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="ml-4 shrink-0">
                    <div className={`w-8 h-8 rounded-full bg-[#FAF9F6] border border-[#E7E5E0] flex items-center justify-center text-[#171717] transition-transform duration-300 ${isOpen ? "rotate-180 bg-[#3B5BFF] text-white border-transparent" : ""}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Accordion Expandable Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 pt-2 border-t border-[#E7E5E0]/70 space-y-5">
                        
                        {/* 2-Column Challenge & Solution */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
                          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                            <span className="text-[10px] font-mono font-bold text-rose-600 uppercase tracking-wider block mb-1">
                              The Architectural Challenge
                            </span>
                            <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                              {cs.challenge}
                            </p>
                          </div>

                          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]">
                            <span className="text-[10px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider block mb-1">
                              Engineering Defense Strategy
                            </span>
                            <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                              {cs.solution}
                            </p>
                          </div>
                        </div>

                        {/* Measurable Results */}
                        <div>
                          <span className="text-[10px] font-mono font-bold text-[#888888] uppercase tracking-wider block mb-2">
                            Measurable Impact &amp; Security Outcomes
                          </span>
                          <div className="space-y-2">
                            {cs.impact.map((imp, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333] font-sans">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{imp}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technology Stack Pills */}
                        <div className="pt-2 flex flex-wrap items-center gap-1.5">
                          {cs.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
