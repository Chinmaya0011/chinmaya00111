"use client";

import { useRef } from "react";
import { ShieldCheck, Cpu, Code2, CheckCircle2 } from "lucide-react";
import { expertiseAreas } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import DeckIndexNav from "./DeckIndexNav";
import { usePinnedDeck, jumpToDeckCard } from "@/lib/gsap";

export default function Skills({ expertiseAreas: propExpertiseAreas }) {
  const areas = propExpertiseAreas || expertiseAreas;
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);

  usePinnedDeck(sectionRef, pinTriggerRef);

  const areaIcons = {
    fullstack: Code2,
    "software-eng": Code2,
    appsec: ShieldCheck,
    "ai-sec": Cpu,
  };

  const accentStyles = {
    fullstack: "bg-emerald-500/10 border-emerald-600/25 text-emerald-800",
    "software-eng": "bg-emerald-500/10 border-emerald-600/25 text-emerald-800",
    appsec: "bg-[#365CF5]/10 border-[#365CF5]/25 text-[#2548D9]",
    "ai-sec": "bg-[#F3F2EE] border-[#D5D3CC] text-[#171717]",
  };

  const indexItems = areas.map((area) => ({
    key: area.id,
    num: area.areaNumber,
    title: area.title,
    meta: `${area.technologies.length} tools`,
  }));

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="relative z-20 border-t border-[#E7E5E0] bg-[#FAF9F6] overflow-x-clip scroll-mt-20"
    >
      <SectionDivider tone="cyan" />
      <div id="skills" className="scroll-mt-20">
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
                text="Technical Skills"
                highlightWord="Skills"
                className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] font-sans mb-4"
              />
              <p
                data-gsap-header
                className="text-sm sm:text-base text-[#555555] font-sans max-w-[44ch] leading-relaxed"
              >
                Technologies and security topics I work with across full-stack web development, application security, and AI tooling.
              </p>
            </div>

            <DeckIndexNav
              label="Core Pillars"
              items={indexItems}
              onSelect={(idx) => jumpToDeckCard(sectionRef, pinTriggerRef, idx, areas.length)}
            />
          </div>

          {/* Right Overlapping Card Deck */}
          <div className="lg:col-span-7">
            <div data-deck-stage className="space-y-6">
              {areas.map((area) => {
                const Icon = areaIcons[area.id] || ShieldCheck;
                const iconStyle = accentStyles[area.id] || accentStyles.appsec;

                return (
                  <div key={area.id} data-deck-card>
                    <SpotlightCard
                      spotlightColor="rgba(54, 92, 245, 0.08)"
                      borderColor="rgba(54, 92, 245, 0.35)"
                      className="rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full group"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${iconStyle} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                              <Icon aria-hidden="true" className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-mono font-bold text-[#5C5B56] uppercase tracking-wider">
                              Area {area.areaNumber}
                            </span>
                          </div>
                          <span className="text-2xl font-mono font-bold text-[#E7E5E0] select-none" aria-hidden="true">
                            {area.areaNumber}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#171717] tracking-tight mb-2 font-sans">
                          {area.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-5 max-w-[58ch]">
                          {area.description}
                        </p>

                        <ul className="space-y-2.5 mb-6">
                          {area.points.map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#333333] font-sans leading-relaxed">
                              <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[#E7E5E0]">
                        <span className="text-xs font-mono text-[#5C5B56] uppercase tracking-wider block mb-2.5 font-bold">
                          Skills &amp; Tools
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {area.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
