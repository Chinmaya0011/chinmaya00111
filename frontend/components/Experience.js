"use client";

import { useRef } from "react";
import { Calendar, MapPin, Building2 } from "lucide-react";
import { experiences } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import DeckIndexNav from "./DeckIndexNav";
import { usePinnedDeck, jumpToDeckCard } from "@/lib/gsap";

export default function Experience({ experiences: propExperiences }) {
  const expList = propExperiences || experiences;
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);

  usePinnedDeck(sectionRef, pinTriggerRef);

  const indexItems = expList.map((exp, idx) => ({
    key: exp.id,
    num: String(idx + 1).padStart(2, "0"),
    title: exp.company,
    meta: exp.isCurrent ? "Current" : exp.period.split("–")[0].trim(),
  }));

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-30 -mt-4 md:-mt-8 bg-[#FAF9F6] md:rounded-t-[2.25rem] border-t border-[#E7E5E0] md:shadow-[0_-20px_50px_-20px_rgba(23,23,23,0.06)] scroll-mt-20 overflow-x-clip"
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
                text="Experience"
                className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] font-sans mb-4"
              />
              <p
                data-gsap-header
                className="text-sm sm:text-base text-[#555555] font-sans max-w-[42ch] leading-relaxed"
              >
                Roles and freelance work across full-stack web development, AI integrations, and application security workflows.
              </p>
            </div>

            <DeckIndexNav
              label="Career Timeline"
              items={indexItems}
              onSelect={(idx) => jumpToDeckCard(sectionRef, pinTriggerRef, idx, expList.length)}
            />
          </div>

          {/* Right Overlapping Experience Deck */}
          <div className="lg:col-span-7">
            <div data-deck-stage className="space-y-6">
              {expList.map((exp, idx) => (
                <div key={exp.id} data-deck-card>
                  <SpotlightCard
                    spotlightColor="rgba(54, 92, 245, 0.08)"
                    borderColor={exp.isCurrent ? "rgba(54, 92, 245, 0.45)" : "rgba(54, 92, 245, 0.25)"}
                    className={`rounded-3xl border p-6 sm:p-8 shadow-sm transition-colors flex flex-col justify-between h-full ${
                      exp.isCurrent
                        ? "bg-white border-[#365CF5]/35"
                        : "bg-white border-[#E7E5E0] hover:border-[#D5D3CC]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E7E5E0]">
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <div className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] flex items-center justify-center text-[#171717] font-bold">
                              <Building2 aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#171717] font-sans tracking-tight">
                              {exp.company}
                            </h3>
                            {exp.isCurrent && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-[#171717] text-white flex items-center gap-1.5 shadow-xs">
                                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                <span>Current</span>
                              </span>
                            )}
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-[#171717] mt-2 font-mono flex items-center gap-2 flex-wrap">
                            <span>{exp.role}</span>
                            <span className="text-[#D5D3CC]" aria-hidden="true">•</span>
                            <span className="text-[#5C5B56] font-normal flex items-center gap-1">
                              <MapPin aria-hidden="true" className="w-3 h-3 text-[#5C5B56]" />
                              <span>{exp.location}</span>
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-[#171717] bg-[#FAF9F6] px-3 py-1.5 rounded-lg border border-[#E7E5E0] shadow-2xs">
                            <Calendar aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                            <span>{exp.period}</span>
                          </div>
                          <span className="text-2xl font-mono font-bold text-[#E7E5E0] select-none hidden sm:inline" aria-hidden="true">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-[#444444] font-sans leading-relaxed mb-6 max-w-[60ch]">
                        {exp.description}
                      </p>
                    </div>

                    {exp.tags && (
                      <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
