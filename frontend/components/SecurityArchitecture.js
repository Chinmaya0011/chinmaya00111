"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ChevronDown, Terminal, Cpu, CheckCircle2 } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import { useSectionTransition, refreshScrollTriggers } from "@/lib/gsap";

const caseStudies = [
  {
    id: "case-01",
    num: "Case Study 01",
    title: "Automated Security Scanning with Semgrep and GitHub Actions",
    subtitle: "Catching potentially insecure patterns early in development workflows",
    icon: Terminal,
    accent: "text-[#2548D9] bg-[#365CF5]/10 border-[#365CF5]/20",
    challenge:
      "When multiple features ship through pull requests every week, subtle issues like missing authorization checks, unsafe database queries, or XSS sinks are easy to miss during manual reviews alone.",
    solution:
      "Connecting GitHub repositories with automated Semgrep static analysis checks helps flag common vulnerability patterns directly against source code. Findings can then be surfaced in a dashboard or CI workflow so developers inspect potential issues before code moves forward.",
    impact: [
      "Implemented: GitHub integration and Semgrep scanning workflows in GitHub Security Scanner",
      "Implemented: Backend API and dashboard view to store and inspect vulnerability findings",
      "Workflow practice: Running Semgrep rules inside GitHub Actions to surface static findings during development",
    ],
    technologies: ["Semgrep", "GitHub Actions", "GitHub Integration", "Node.js", "OWASP Top 10"],
  },
  {
    id: "case-02",
    num: "Case Study 02",
    title: "Multi-Tenant Application Security",
    subtitle: "Enforcing authentication, authorization, and tenant isolation across shared backends",
    icon: ShieldCheck,
    accent: "text-emerald-800 bg-emerald-500/10 border-emerald-600/20",
    challenge:
      "In a multi-tenant web app like BookSaathi, different organizations share the same database and real-time connections. Checking whether a user is logged in is not enough—if an API route fails to check organization ownership, a user could access another organization's records.",
    solution:
      "Backend routes derive the current user and organization from the authenticated session, pass tenant filters into database queries, and validate session permissions before allowing access to appointments or Socket.IO room updates.",
    impact: [
      "Implemented: Authentication and organization-scoped MongoDB queries across API routes",
      "Implemented: Authorization checks on practice endpoints and Socket.IO updates to reduce IDOR/BOLA risk",
      "Code review habit: Checking object IDs on every route so client input never overrides tenant ownership",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "Authentication & Authorization", "Socket.IO", "IDOR / BOLA"],
  },
  {
    id: "case-03",
    num: "Case Study 03",
    title: "LLM Application Security",
    subtitle: "Studying prompt injection, unauthorized data retrieval, and RAG permission checks",
    icon: Cpu,
    accent: "text-[#171717] bg-[#F3F2EE] border-[#D5D3CC]",
    challenge:
      "In an AI-powered repository assistant, retrieved repository files are untrusted text. If retrieval is not filtered by repository permissions, users could pull restricted context; and if repository content mixes with instructions, prompt injection can affect model output.",
    solution:
      "In the AI GitHub Repository Assistant, repository access checks run on the backend before retrieving context for the OpenAI API. Beyond the app itself, I study prompt injection behavior, RAG permission models, and tool-calling authorization through hands-on experiments and research.",
    impact: [
      "Implemented: Repository permission scoping on backend APIs before RAG context retrieval",
      "Experiments & research: Testing indirect prompt injection inside code comments and markdown files",
      "Experiments & research: Evaluating RAG access checks and AI tool-calling authorization patterns",
    ],
    technologies: ["OpenAI API", "Retrieval-Augmented Generation (RAG)", "Prompt Injection Research", "LLM Application Security", "Node.js"],
  },
];

export default function SecurityArchitecture() {
  const [activeAccordion, setActiveAccordion] = useState("case-01");
  const sectionRef = useRef(null);
  const isInitialAccordion = useRef(true);

  useSectionTransition(sectionRef);

  useEffect(() => {
    if (isInitialAccordion.current) {
      isInitialAccordion.current = false;
      return;
    }
    const timer = refreshScrollTriggers(280);
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [activeAccordion]);

  const toggleAccordion = (id) => {
    setActiveAccordion((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="architecture"
      className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="blue" />
      <div data-gsap-stage className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12">
          <h2
            data-gsap-header
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight mb-3 font-sans"
          >
            Security Case Studies
          </h2>

          <p
            data-gsap-header
            className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed max-w-[68ch]"
          >
            Practical notes from building applications and security tools—covering what is implemented in code alongside areas I am actively testing and researching.
          </p>
        </div>

        <div className="space-y-4">
          {caseStudies.map((cs) => {
            const isOpen = activeAccordion === cs.id;
            const Icon = cs.icon;

            return (
              <div key={cs.id} data-gsap-card>
                <SpotlightCard
                  spotlightColor="rgba(54, 92, 245, 0.08)"
                  borderColor={isOpen ? "rgba(54, 92, 245, 0.45)" : "rgba(54, 92, 245, 0.2)"}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "bg-white border-[#365CF5]/40 shadow-md"
                      : "bg-white border-[#E7E5E0] hover:border-[#D5D3CC]"
                  }`}
                >
                <button
                  type="button"
                  onClick={() => toggleAccordion(cs.id)}
                  className="w-full p-5 sm:p-7 flex items-center justify-between text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${cs.accent} flex items-center justify-center shrink-0 border`}>
                      <Icon aria-hidden="true" className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-[#5C5B56] uppercase tracking-wider block mb-1">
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
                      <ChevronDown aria-hidden="true" className="w-4 h-4" />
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
                              The Problem
                            </span>
                            <p className="text-sm text-[#444444] font-sans leading-relaxed max-w-[65ch]">
                              {cs.challenge}
                            </p>
                          </div>

                          <div>
                            <span className="text-xs font-mono font-bold text-[#171717] uppercase tracking-wider block mb-1.5">
                              Practical Approach
                            </span>
                            <p className="text-sm text-[#444444] font-sans leading-relaxed max-w-[65ch]">
                              {cs.solution}
                            </p>
                          </div>
                        </div>

                        <div>
                          <span className="text-xs font-mono font-bold text-[#5C5B56] uppercase tracking-wider block mb-2.5">
                            Implementation &amp; Research Notes
                          </span>
                          <div className="space-y-2">
                            {cs.impact.map((imp, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm text-[#333333] font-sans">
                                <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
