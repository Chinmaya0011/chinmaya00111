"use client";

import { useRef } from "react";
import { personalInfo, education } from "@/data/portfolioData";
import { Shield, Lock, Cpu, GraduationCap, CheckCircle2 } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import DeckIndexNav from "./DeckIndexNav";
import { usePinnedDeck, jumpToDeckCard } from "@/lib/gsap";

const principleMeta = [
  {
    num: "01",
    label: "Foundation",
    title: "Full-Stack Builds",
    desc: "Shipping web applications, REST APIs, and multi-tenant features with React, Next.js, Node.js, and MongoDB.",
    icon: Cpu,
    accent: "bg-[#365CF5]/10 border-[#365CF5]/25 text-[#2548D9]",
    highlights: [
      "Frontend interfaces with React & Next.js",
      "REST APIs & database-driven services in Node.js",
    ],
    tags: ["JavaScript", "React", "Next.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    num: "02",
    label: "Security Mindset",
    title: "Secure Code",
    desc: "Checking authentication flows, tenant access rules, and user inputs carefully during development and review.",
    icon: Lock,
    accent: "bg-emerald-500/10 border-emerald-600/25 text-emerald-800",
    highlights: [
      "Consistent request & tenant boundary checks",
      "Endpoint testing & practical code reviews",
    ],
    tags: ["Auth & Authz", "Tenant Isolation", "Input Validation", "Code Review"],
  },
  {
    num: "03",
    label: "Modern Workflows",
    title: "AI Tooling",
    desc: "Using static analysis and LLMs as practical helpers to triage findings and explain unfamiliar codebases.",
    icon: Shield,
    accent: "bg-[#F3F2EE] border-[#D5D3CC] text-[#171717]",
    highlights: [
      "Clean backend boundaries & predictable queries",
      "Semgrep static analysis & LLM-assisted triage",
    ],
    tags: ["Semgrep", "LLM Integrations", "Static Analysis", "Clean Boundaries"],
  },
];

export default function About({
  personalInfo: propPersonalInfo,
  education: propEducation,
}) {
  const info = propPersonalInfo || personalInfo;
  const edu = propEducation || education;
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);

  usePinnedDeck(sectionRef, pinTriggerRef);

  const bioParagraphs = info.aboutBio || personalInfo.aboutBio;
  const cards = principleMeta.map((item, idx) => ({
    ...item,
    bio: bioParagraphs[idx] || "",
  }));

  const indexItems = cards.map((card) => ({
    key: card.num,
    num: card.num,
    title: card.title,
    meta: card.label,
  }));

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 -mt-6 md:-mt-10 bg-[#FAF9F6] md:rounded-t-[2.25rem] border-t border-[#E7E5E0] md:shadow-[0_-24px_60px_-20px_rgba(23,23,23,0.08)] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="blue" />
      <div
        data-deck-pin
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-28 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Pinned Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <EditorialHeading
                as="h2"
                text={info.aboutHeading}
                highlightWord="break"
                className="heading-optical text-3xl sm:text-4xl lg:text-[3.1rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] font-sans mb-4"
              />

              <p
                data-gsap-header
                className="text-sm sm:text-base text-[#555555] font-sans max-w-[44ch] leading-relaxed mb-5"
              >
                Full-Stack Developer building web applications and backend APIs, with a practical focus on application security and AI-assisted developer tools.
              </p>

              {/* Compact Editorial Education Strip */}
              <div
                data-gsap-header
                className="inline-flex items-start gap-3 px-4 py-3 rounded-2xl bg-white border border-[#E7E5E0] shadow-xs"
              >
                <div className="w-8 h-8 rounded-lg bg-[#365CF5]/10 text-[#365CF5] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap aria-hidden="true" className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#171717] font-sans leading-snug">
                    {edu.degree} — {edu.institution}
                  </p>
                  <p className="text-[11px] font-mono text-[#5C5B56] mt-0.5">
                    {edu.location} · {edu.period}
                  </p>
                </div>
              </div>
            </div>

            <DeckIndexNav
              label="Engineering Approach"
              items={indexItems}
              onSelect={(idx) => jumpToDeckCard(sectionRef, pinTriggerRef, idx, cards.length)}
            />
          </div>

          {/* Right Overlapping Approach Deck */}
          <div className="lg:col-span-7">
            <div data-deck-stage className="space-y-6">
              {cards.map((card) => {
                const Icon = card.icon;

                return (
                  <div key={card.num} data-deck-card>
                    <SpotlightCard
                      spotlightColor="rgba(54, 92, 245, 0.08)"
                      borderColor="rgba(54, 92, 245, 0.35)"
                      className="rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full group"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${card.accent} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                              <Icon aria-hidden="true" className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-mono font-bold text-[#5C5B56] uppercase tracking-wider">
                              {card.label} · {card.num}
                            </span>
                          </div>
                          <span className="text-2xl font-mono font-bold text-[#E7E5E0] select-none" aria-hidden="true">
                            {card.num}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#171717] tracking-tight mb-2 font-sans">
                          {card.title}
                        </h3>

                        <p className="text-xs sm:text-sm font-medium text-[#2548D9] font-sans leading-relaxed mb-4 max-w-[58ch]">
                          {card.desc}
                        </p>

                        {card.bio && (
                          <p className="text-sm sm:text-[15px] text-[#333333] font-sans leading-[1.7] mb-5 max-w-[60ch]">
                            {card.bio}
                          </p>
                        )}

                        <ul className="space-y-2 mb-6">
                          {card.highlights.map((pt) => (
                            <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#444444] font-sans">
                              <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap gap-1.5">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                          >
                            {tag}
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
