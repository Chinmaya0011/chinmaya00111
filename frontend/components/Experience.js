"use client";

import { useRef } from "react";
import { Calendar, MapPin, Building2 } from "lucide-react";
import { experiences } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import { useSectionTransition } from "@/lib/gsap";

export default function Experience({ experiences: propExperiences }) {
  const expList = propExperiences || experiences;
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="blue" />
      <div data-gsap-stage className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2
            data-gsap-header
            className="heading-optical text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight font-sans mb-3"
          >
            Experience
          </h2>
          <p
            data-gsap-header
            className="text-sm sm:text-base text-[#555555] font-sans max-w-[68ch] leading-relaxed"
          >
            Roles and freelance work across full-stack web development, AI integrations, and application security workflows.
          </p>
        </div>

        <div className="relative space-y-6 max-w-4xl md:pl-7">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1.5 top-2 bottom-2 w-px bg-[#E7E5E0]"
          >
            <div
              data-gsap-rail
              className="w-full h-full bg-gradient-to-b from-[#365CF5] via-[#365CF5]/70 to-emerald-500/70"
            />
          </div>
          {expList.map((exp) => (
            <div key={exp.id} data-gsap-card className="relative">
              <span
                aria-hidden="true"
                className={`hidden md:block absolute -left-[25px] top-8 w-2.5 h-2.5 rounded-full border-2 ${
                  exp.isCurrent
                    ? "bg-[#365CF5] border-[#FAF9F6] ring-2 ring-[#365CF5]/25"
                    : "bg-white border-[#D5D3CC]"
                }`}
              />
              <SpotlightCard
                spotlightColor="rgba(54, 92, 245, 0.08)"
                borderColor={exp.isCurrent ? "rgba(54, 92, 245, 0.45)" : "rgba(54, 92, 245, 0.25)"}
                className={`rounded-2xl border p-6 sm:p-7 shadow-xs transition-colors ${
                  exp.isCurrent
                    ? "bg-white border-[#365CF5]/35"
                    : "bg-white border-[#E7E5E0] hover:border-[#D5D3CC]"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E7E5E0]">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] flex items-center justify-center text-[#171717] font-bold">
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
                    <div className="text-xs sm:text-sm font-semibold text-[#171717] mt-1.5 font-mono flex items-center gap-2 flex-wrap">
                      <span>{exp.role}</span>
                      <span className="text-[#D5D3CC]" aria-hidden="true">•</span>
                      <span className="text-[#5C5B56] font-normal flex items-center gap-1">
                        <MapPin aria-hidden="true" className="w-3 h-3 text-[#5C5B56]" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#171717] bg-[#FAF9F6] px-3 py-1.5 rounded-lg border border-[#E7E5E0] self-start sm:self-auto shrink-0 shadow-2xs">
                    <Calendar aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-sm text-[#444444] font-sans leading-relaxed mb-5 max-w-[68ch]">
                  {exp.description}
                </p>

                {exp.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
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
    </section>
  );
}
