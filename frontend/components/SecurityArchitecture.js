"use client";

import { useRef } from "react";
import { ShieldCheck, Terminal, Cpu, CheckCircle2 } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import DeckIndexNav from "./DeckIndexNav";
import { usePinnedDeck, jumpToDeckCard } from "@/lib/gsap";

const caseStudies = [
  {
    id: "case-01",
    num: "01",
    label: "Case Study 01",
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
    num: "02",
    label: "Case Study 02",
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
    num: "03",
    label: "Case Study 03",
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
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);

  usePinnedDeck(sectionRef, pinTriggerRef);

  const indexItems = caseStudies.map((cs) => ({
    key: cs.id,
    num: cs.num,
    title: cs.title,
  }));

  return (
    <section
      ref={sectionRef}
      id="architecture"
      className="relative z-30 border-t border-[#E7E5E0] bg-[#FAF9F6] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="blue" />
      <div
        data-deck-pin
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-28 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Pinned Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <EditorialHeading
                as="h2"
                text="Security Case Studies"
                highlightWord="Security"
                className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] mb-4 font-sans"
              />
              <p
                data-gsap-header
                className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed max-w-[44ch]"
              >
                Practical notes from building applications and security tools—covering what is implemented in code alongside areas I am actively testing and researching.
              </p>
            </div>

            <DeckIndexNav
              label="Case Studies"
              items={indexItems}
              onSelect={(idx) => jumpToDeckCard(sectionRef, pinTriggerRef, idx, caseStudies.length)}
            />
          </div>

          {/* Right Overlapping Case Study Deck */}
          <div className="lg:col-span-7">
            <div data-deck-stage className="space-y-6">
              {caseStudies.map((cs) => {
                const Icon = cs.icon;

                return (
                  <div key={cs.id} data-deck-card>
                    <SpotlightCard
                      spotlightColor="rgba(54, 92, 245, 0.08)"
                      borderColor="rgba(54, 92, 245, 0.35)"
                      className="rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/45 p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${cs.accent} flex items-center justify-center shrink-0 border`}>
                              <Icon aria-hidden="true" className="w-5 h-5" />
                            </div>
                            <span className="font-mono text-xs font-bold text-[#5C5B56] uppercase tracking-wider">
                              {cs.label}
                            </span>
                          </div>
                          <span className="text-2xl font-mono font-bold text-[#E7E5E0] select-none" aria-hidden="true">
                            {cs.num}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#171717] font-sans tracking-tight mb-1.5">
                          {cs.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#555555] font-sans mb-5">
                          {cs.subtitle}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-5 mb-5 border-b border-[#E7E5E0]">
                          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]">
                            <span className="text-[11px] font-mono font-bold text-rose-700 uppercase tracking-wider block mb-1.5">
                              The Problem
                            </span>
                            <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                              {cs.challenge}
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]">
                            <span className="text-[11px] font-mono font-bold text-[#171717] uppercase tracking-wider block mb-1.5">
                              Practical Approach
                            </span>
                            <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                              {cs.solution}
                            </p>
                          </div>
                        </div>

                        <div className="mb-5">
                          <span className="text-[11px] font-mono font-bold text-[#5C5B56] uppercase tracking-wider block mb-2.5">
                            Implementation &amp; Research Notes
                          </span>
                          <div className="space-y-2">
                            {cs.impact.map((imp, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333] font-sans">
                                <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                                <span>{imp}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap items-center gap-1.5">
                        {cs.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
