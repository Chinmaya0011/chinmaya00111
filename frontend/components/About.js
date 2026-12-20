"use client";

import { useRef } from "react";
import Image from "next/image";
import { education } from "@/data/portfolioData";
import { GraduationCap } from "lucide-react";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

const approachItems = [
  {
    title: "Threat Modeling",
    summary: "Understanding how requests, sessions, and trust boundaries fail.",
    iconSrc: "/icons/04-threat-modeling.png",
  },
  {
    title: "Access & Code Review",
    summary: "Verifying ownership checks and data isolation across APIs.",
    iconSrc: "/icons/05-access-code-review.png",
  },
  {
    title: "Practical Remediation",
    summary: "Shipping clean fixes that hold up in production.",
    iconSrc: "/icons/06-practical-remediation.png",
  },
];

export default function About({ education: propEducation }) {
  const edu = propEducation || education;
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 border-t border-zinc-800 bg-[#050505] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div
        data-gsap-stage
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 mb-7">
          <EditorialHeading
            as="h2"
            text="Engineering Approach"
            highlightWord="Approach"
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white tracking-wide leading-[1.06] font-array"
          />

          <div
            data-gsap-header
            className="inline-flex flex-wrap items-center gap-2 sm:gap-3 px-3.5 py-2.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 self-start lg:self-auto max-w-full"
          >
            <GraduationCap aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
            <span className="text-xs font-mono text-zinc-200">
              {edu.degree} — {edu.institution}
            </span>
            <span className="text-[11px] font-terminal text-zinc-400">
              {edu.period}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {approachItems.map((item) => (
            <div
              key={item.title}
              data-gsap-card
              className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-zinc-500 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-array text-lg font-semibold tracking-wide text-white">
                  {item.title}
                </h3>
                <div className="w-11 h-11 rounded-[2px] bg-black border border-zinc-800 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <Image
                    src={item.iconSrc}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <p className="text-base text-zinc-300 font-hand leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
