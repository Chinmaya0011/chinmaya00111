"use client";

import { useRef } from "react";
import Image from "next/image";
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
    appsec: "/icons/01-application-security.png",
    "ai-sec": "/icons/02-ai-llm-security.png",
    fullstack: "/icons/03-full-stack-engineering.png",
    "software-eng": "/icons/03-full-stack-engineering.png",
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
              const iconSrc = areaIcons[area.id] || "/icons/01-application-security.png";

              return (
                <div key={area.id} data-gsap-card className="h-full">
                  <SpotlightCard className="bg-[#0B0B0D] border border-zinc-800 hover:border-zinc-500 p-5 sm:p-6 flex flex-col justify-between h-full group">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[2px] bg-black border border-zinc-800 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                          <Image
                            src={iconSrc}
                            alt=""
                            aria-hidden="true"
                            width={56}
                            height={56}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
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
