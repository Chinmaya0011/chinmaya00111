"use client";

import { useRef } from "react";
import { ShieldCheck, Cpu, Code2 } from "lucide-react";
import { expertiseAreas } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

export default function Skills({ expertiseAreas: propExpertiseAreas }) {
  const areas = propExpertiseAreas || expertiseAreas;
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef);

  const areaIcons = {
    appsec: ShieldCheck,
    "ai-sec": Cpu,
    fullstack: Code2,
    "software-eng": Code2,
  };

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="relative z-20 border-t border-zinc-800 bg-[#08080A] overflow-x-clip scroll-mt-20"
    >
      <SectionDivider />
      <div id="skills" className="scroll-mt-20">
        <div
          data-gsap-stage
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 relative z-10"
        >
          <div className="mb-7 sm:mb-8">
            <EditorialHeading
              as="h2"
              text="Areas of Expertise"
              highlightWord="Expertise"
              className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white tracking-wide leading-[1.06] font-array"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {areas.map((area) => {
              const Icon = areaIcons[area.id] || ShieldCheck;

              return (
                <div key={area.id} data-gsap-card className="h-full">
                  <SpotlightCard className="bg-[#0B0B0D] border border-zinc-800 hover:border-zinc-500 p-5 sm:p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                        <div className="w-8 h-8 rounded-[2px] bg-[#050505] border border-zinc-700 text-white flex items-center justify-center shrink-0">
                          <Icon aria-hidden="true" className="w-4 h-4" />
                        </div>
                        <span className="font-terminal text-[11px] text-zinc-500">
                          {area.areaNumber}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-white tracking-wide font-array mb-2">
                        {area.title}
                      </h3>

                      <p className="text-base text-zinc-300 font-hand leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
