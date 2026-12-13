"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ChevronDown, Terminal, Cpu, CheckCircle2 } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const caseStudies = [
  {
    id: "case-01",
    num: "CASE STUDY 01",
    title: "Automated AST & Semgrep CI/CD Security Gates",
    subtitle: "Catching IDOR/BOLA and injection patterns before code reaches staging",
    icon: Terminal,
    accent: "text-[#2548D9] bg-[#365CF5]/10 border-[#365CF5]/20",
    challenge:
      "Fast-moving pull requests can introduce subtle authorization flaws (IDOR/BOLA) and unsanitized data sinks that dynamic scanners miss until after deployment.",
    solution:
      "Authored custom Abstract Syntax Tree (AST) rules in Semgrep integrated into GitHub Actions. Diffs are scanned automatically to verify tenant ownership filters on database mutations and session claims on protected routes.",
    impact: [
      "Automated pull-request static analysis gating for authorization patterns",
      "Enforced tenant ownership checks across Mongoose query and mutation handlers",
      "Surfaced remediation guidance directly inside developer review workflows",
    ],
    technologies: ["Semgrep AST", "GitHub Actions", "Node.js", "OWASP Top 10", "Docker"],
  },
  {
    id: "case-02",
    num: "CASE STUDY 02",
    title: "Zero-Trust Multi-Tenant Architecture in MERN Stack",
    subtitle: "Enforcing tenant-level data isolation and preventing cross-account access",
    icon: ShieldCheck,
    accent: "text-emerald-800 bg-emerald-500/10 border-emerald-600/20",
    challenge:
      "In multi-tenant SaaS applications (such as BookSaathi), a single missing tenant filter in a backend query or real-time channel can expose records across business workspaces.",
    solution:
      "Structured tenant-scoped query middleware and authenticated Socket.IO room checks so every read, write, and atomic slot update binds strictly to the verified session organization ID.",
    impact: [
      "Scoped database read and write operations to verified tenant identifiers",
      "Protected against object-reference tampering on appointment and payment endpoints",
      "Paired atomic Mongoose updates with authenticated WebSocket room subscriptions",
    ],
    technologies: ["MongoDB", "Express.js", "JWT / RBAC", "Socket.IO", "Next.js"],
  },
  {
    id: "case-03",
    num: "CASE STUDY 03",
    title: "LLM Security & Adversarial Prompt Defense",
    subtitle: "Hardening AI repository chatbots against prompt injection and unauthorized retrieval",
    icon: Cpu,
    accent: "text-[#171717] bg-slate-900/5 border-slate-900/15",
    challenge:
      "AI assistants connected to code repositories face indirect prompt injection embedded in repository files as well as cross-repository context leakage during RAG retrieval.",
    solution:
      "Applied dual-phase isolation: pre-filtering vector retrieval strictly by repository permissions, separating untrusted repository text from system instructions via delimiters, and validating structured outputs.",
    impact: [
      "Isolated untrusted markdown and commit content from privileged system prompts",
      "Restricted RAG context retrieval to user-authorized GitHub installations",
      "Added output validation guardrails before surfacing AI triage findings",
    ],
    technologies: ["OpenAI API", "RAG Embeddings", "Prompt Sandboxing", "Python", "Node.js"],
  },
];

export default function SecurityArchitecture() {
  const [activeAccordion, setActiveAccordion] = useState("case-01");

  const toggleAccordion = (id) => {
    setActiveAccordion((prev) => (prev === id ? null : id));
  };

  return (
    <section id="architecture" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-3xl mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight mb-3 font-sans">
            Security Engineering Deep-Dives
          </h2>

          <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed max-w-[68ch]">
            Concrete architectural challenges, trust-boundary controls, and defensive patterns applied across full-stack and AI security systems.
          </p>
        </motion.div>

        <div className="space-y-4">
          {caseStudies.map((cs) => {
            const isOpen = activeAccordion === cs.id;
            const Icon = cs.icon;

            return (
              <SpotlightCard
                key={cs.id}
                spotlightColor="rgba(54, 92, 245, 0.08)"
                borderColor={isOpen ? "rgba(54, 92, 245, 0.45)" : "rgba(54, 92, 245, 0.2)"}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-white/95 border-[#365CF5]/40 shadow-md"
                    : "bg-white/90 border-[#E7E5E0] hover:border-[#D5D3CC]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(cs.id)}
                  className="w-full p-5 sm:p-7 flex items-center justify-between text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl ${cs.accent} flex items-center justify-center shrink-0 border`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-[#2548D9] uppercase tracking-wider block mb-1">
                        {cs.num}
                      </span>
                      <h3 className="text-base sm:text-xl font-bold text-[#171717] font-sans tracking-tight">
                        {cs.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555555] font-sans mt-0.5">
                        {cs.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="ml-4 shrink-0">
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#365CF5] text-white border-transparent"
                          : "bg-[#FAF9F6] border-[#E7E5E0] text-[#171717]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 pt-4 border-t border-[#E7E5E0] space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b border-[#E7E5E0]">
                          <div>
                            <span className="text-xs font-mono font-bold text-rose-700 uppercase tracking-wider block mb-1.5">
                              The Architectural Challenge
                            </span>
                            <p className="text-sm text-[#444444] font-sans leading-relaxed">
                              {cs.challenge}
                            </p>
                          </div>

                          <div>
                            <span className="text-xs font-mono font-bold text-[#2548D9] uppercase tracking-wider block mb-1.5">
                              Engineering Defense Strategy
                            </span>
                            <p className="text-sm text-[#444444] font-sans leading-relaxed">
                              {cs.solution}
                            </p>
                          </div>
                        </div>

                        <div>
                          <span className="text-xs font-mono font-bold text-[#5C5B56] uppercase tracking-wider block mb-2.5">
                            Defensive Controls Implemented
                          </span>
                          <div className="space-y-2">
                            {cs.impact.map((imp, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm text-[#333333] font-sans">
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                                <span>{imp}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 flex flex-wrap items-center gap-1.5">
                          {cs.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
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
