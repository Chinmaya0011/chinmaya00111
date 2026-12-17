"use client";

import { useRef } from "react";
import { 
  Compass, 
  Layers, 
  Cpu, 
  Rocket, 
  CheckCircle2
} from "lucide-react";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import DeckIndexNav from "../DeckIndexNav";
import SpotlightCard from "../ui/SpotlightCard";
import { usePinnedDeck, jumpToDeckCard } from "@/lib/gsap";

export default function ServicesWorkflow() {
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);

  usePinnedDeck(sectionRef, pinTriggerRef, { scrollPerTransitionPct: 52 });

  const steps = [
    {
      number: "01",
      title: "Discovery",
      subtitle: "Scope & Objectives",
      icon: Compass,
      color: "text-[#3B5BFF]",
      border: "border-[#3B5BFF]/30",
      bg: "bg-[#3B5BFF]/10",
      description:
        "Understand what you want to build or review, confirm technical constraints, and agree on the exact scope before starting.",
      highlights: [
        "Requirement walkthrough and goal alignment",
        "Technical scope and authorization review",
        "Agreed timeline and deliverables"
      ]
    },
    {
      number: "02",
      title: "Planning & Structure",
      subtitle: "Routes, Data & Checks",
      icon: Layers,
      color: "text-[#2548D9]",
      border: "border-[#365CF5]/30",
      bg: "bg-[#365CF5]/10",
      description:
        "Decide on the data models, API routes, authentication checks, and folder structure before writing features.",
      highlights: [
        "Database collections and REST API structure",
        "Auth and tenant permission boundaries",
        "Practical stack choices without bloat"
      ]
    },
    {
      number: "03",
      title: "Build & Review",
      subtitle: "Implementation & Testing",
      icon: Cpu,
      color: "text-amber-700",
      border: "border-amber-600/30",
      bg: "bg-amber-500/10",
      description:
        "Build features step by step, connect third-party APIs, test user flows, and run security and Semgrep checks on key routes.",
      highlights: [
        "Regular progress updates",
        "Functional and API testing",
        "Code review and security checks"
      ]
    },
    {
      number: "04",
      title: "Delivery & Support",
      subtitle: "Deployment & Handover",
      icon: Rocket,
      color: "text-emerald-700",
      border: "border-emerald-600/30",
      bg: "bg-emerald-500/10",
      description:
        "Deploy the application or deliver documented findings, explain how everything is set up, and help with ongoing fixes.",
      highlights: [
        "Production deployment support",
        "Documentation and codebase handover",
        "Ongoing maintenance and bug fixes"
      ]
    }
  ];

  const indexItems = steps.map((step) => ({
    key: step.number,
    num: step.number,
    title: step.title,
    meta: step.subtitle,
  }));

  return (
    <section
      ref={sectionRef}
      id="workflow"
      className="relative z-20 border-t border-[#E7E5E0] bg-[#FAF9F6] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="cyan" />
      <div
        data-deck-pin
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-28 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Pinned Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <div data-gsap-header className="flex items-center gap-2 text-[#2548D9] font-mono text-xs font-bold uppercase tracking-widest mb-3">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#365CF5]" />
                <span>How I Work // Process</span>
              </div>

              <EditorialHeading
                as="h2"
                text="Clear Steps From Start to Handover"
                highlightWord="Handover"
                className="heading-optical text-3xl sm:text-4xl lg:text-[3rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] mb-4 font-sans"
              />

              <p data-gsap-header className="text-[#555555] text-sm sm:text-base leading-relaxed font-sans max-w-[44ch]">
                A straightforward four-step workflow so scope, progress, and code quality stay clear throughout the project.
              </p>
            </div>

            <DeckIndexNav
              label="Workflow Steps"
              items={indexItems}
              onSelect={(idx) => jumpToDeckCard(sectionRef, pinTriggerRef, idx, steps.length)}
            />
          </div>

          {/* Right Overlapping Workflow Deck */}
          <div className="lg:col-span-7">
            <div data-deck-stage className="space-y-6">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} data-deck-card>
                    <SpotlightCard
                      spotlightColor="rgba(54, 92, 245, 0.08)"
                      borderColor="rgba(54, 92, 245, 0.35)"
                      className="p-7 sm:p-8 rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 shadow-sm transition-colors flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${step.bg} ${step.color} ${step.border} border flex items-center justify-center shrink-0`}>
                              <Icon aria-hidden="true" className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-mono text-[#2548D9] font-semibold uppercase tracking-wider">
                              {step.subtitle}
                            </span>
                          </div>
                          <span className="font-mono text-2xl font-bold text-[#E7E5E0] select-none" aria-hidden="true">
                            {step.number}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-2.5">
                          {step.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6 max-w-[56ch]">
                          {step.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E7E5E0] space-y-2.5">
                        {step.highlights.map((item, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#333333] font-sans">
                            <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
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
