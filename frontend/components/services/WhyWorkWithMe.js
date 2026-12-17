"use client";

import { useRef } from "react";
import { 
  Layers, 
  ShieldCheck, 
  Wrench, 
  MessageSquare, 
  CheckCircle2,
  Lock,
  Zap,
  Code2
} from "lucide-react";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

export default function WhyWorkWithMe() {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef);
  const pillars = [
    {
      id: "fullstack-ownership",
      title: "Full-Stack Ownership",
      icon: Layers,
      color: "text-[#2548D9]",
      border: "border-[#365CF5]/30",
      bg: "bg-[#365CF5]/10",
      description:
        "I work across the React and Next.js frontend, Node.js and Express.js APIs, and MongoDB database layer so there are fewer handoff gaps when building features.",
      points: [
        "End-to-end frontend, API, and database implementation",
        "Practical experience from 20+ freelance client projects",
        "Clear documentation and handover"
      ]
    },
    {
      id: "security-aware",
      title: "Security-Aware Development",
      icon: ShieldCheck,
      color: "text-emerald-700",
      border: "border-emerald-600/30",
      bg: "bg-emerald-500/10",
      description:
        "Because I work on application security alongside web development, I check authentication flows, access control, and API inputs while features are being built.",
      points: [
        "Checks for OWASP Top 10 risks during development",
        "Organization and ownership checks to avoid IDOR/BOLA bugs",
        "Static code checks using Semgrep"
      ]
    },
    {
      id: "practical-engineering",
      title: "Practical Implementation",
      icon: Wrench,
      color: "text-[#171717]",
      border: "border-[#D5D3CC]",
      bg: "bg-[#F3F2EE]",
      description:
        "I focus on readable code, reliable third-party integrations, and solving the actual requirement without over-complicating the stack.",
      points: [
        "Maintainable React, Next.js, and Node.js code",
        "Third-party and OpenAI/RAG API integrations",
        "Bug fixing and incremental improvements"
      ]
    },
    {
      id: "direct-communication",
      title: "Direct Communication",
      icon: MessageSquare,
      color: "text-amber-700",
      border: "border-amber-600/30",
      bg: "bg-amber-500/10",
      description:
        "You work directly with the developer writing the code and reviewing the application, with honest updates on scope, tradeoffs, and timelines.",
      points: [
        "Direct discussion with the developer",
        "Regular progress check-ins",
        "Clear and honest scoping"
      ]
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="why-me"
      className="py-20 md:py-28 relative border-t border-[#E7E5E0] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="emerald" />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-18">
          <div data-gsap-header className="flex items-center gap-2 text-[#2548D9] font-mono text-xs font-bold uppercase tracking-widest mb-3">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#365CF5]" />
            <span>Working Style</span>
          </div>

          <EditorialHeading
            as="h2"
            text="How I Approach Development & Security"
            highlightWord="Security"
            className="heading-optical text-3xl sm:text-4xl lg:text-[3.1rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] mb-4 font-sans"
          />

          <p data-gsap-header className="text-[#555555] text-base sm:text-lg leading-relaxed font-sans max-w-[68ch]">
            A straightforward, developer-first approach to shipping full-stack features and catching security issues early.
          </p>
        </div>

        {/* 4 Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                data-gsap-card
                className="p-8 sm:p-9 rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 shadow-xs transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-[#E7E5E0]">
                    <div className={`w-11 h-11 rounded-lg ${item.bg} ${item.color} ${item.border} border flex items-center justify-center shrink-0`}>
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7E5E0] space-y-2">
                  {item.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs text-[#444444] font-sans">
                      <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
