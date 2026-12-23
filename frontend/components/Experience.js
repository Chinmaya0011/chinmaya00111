"use client";

import { useRef } from "react";
import { Calendar, MapPin, Building2 } from "lucide-react";
import { experiences } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

export default function Experience({ experiences: propExperiences }) {
  const expList = propExperiences || experiences;
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-20 bg-[#050505]/55 border-t border-zinc-800 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div
        data-gsap-stage
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 relative z-10"
      >
        <div className="mb-7 sm:mb-8">
          <EditorialHeading
            as="h2"
            text="Experience"
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.06] font-display"
          />
        </div>

        <div className="relative pl-5 sm:pl-8 space-y-4">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-zinc-800"
          />

          {expList.map((exp) => (
            <div key={exp.id} data-gsap-card className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[17px] sm:-left-[25px] top-6 w-2.5 h-2.5 border ${
                  exp.isCurrent
                    ? "bg-white border-white"
                    : "bg-[#050505] border-zinc-600"
                }`}
              />

              <SpotlightCard className="border border-zinc-800 hover:border-zinc-500 bg-[#0B0B0D]/90 backdrop-blur-[2px] p-4 sm:p-5 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <Building2 aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
                      <h3 className="text-base sm:text-lg font-semibold text-white font-array tracking-wide">
                        {exp.company}
                      </h3>
                      {exp.isCurrent && (
                        <span className="px-2 py-0.5 text-[10px] font-terminal uppercase tracking-wider font-bold bg-white text-[#050505]">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-zinc-300 mt-1.5 flex items-center gap-2 flex-wrap">
                      <span className="font-sans text-sm sm:text-base text-zinc-200">{exp.role}</span>
                      <span className="text-zinc-600" aria-hidden="true">/</span>
                      <span className="text-zinc-400 font-terminal flex items-center gap-1">
                        <MapPin aria-hidden="true" className="w-3 h-3 text-zinc-400 shrink-0" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-terminal uppercase tracking-wider text-zinc-300 bg-[#050505] px-3 py-1.5 border border-zinc-800">
                      <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
