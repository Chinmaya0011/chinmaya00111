"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { education } from "@/data/portfolioData";
import { GraduationCap, ArrowRight } from "lucide-react";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

const approachItems = [
  {
    title: "Full-Stack Delivery",
    summary: "Building production web apps, dashboards, Express.js APIs, and AWS-backed systems.",
    iconSrc: "/icons/03-full-stack-engineering.png",
  },
  {
    title: "Application & API Security",
    summary: "Applying OWASP, access control, cloud, SBOM, and IaC security practices across codebases.",
    iconSrc: "/icons/05-access-code-review.png",
  },
  {
    title: "AI & RAG Security",
    summary: "Exploring how AI-enabled applications and RAG pipelines are built, tested, and protected.",
    iconSrc: "/icons/02-ai-llm-security.png",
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
      className="relative z-20 border-t border-zinc-800 bg-[#050505]/55 scroll-mt-20 overflow-x-clip"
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
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.06] font-display"
          />

          <div
            data-gsap-header
            className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto max-w-full"
          >
            <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 px-3.5 py-2.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <GraduationCap aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
              <span className="text-xs font-mono text-zinc-200">
                {edu.degree} — {edu.institution}
              </span>
              <span className="text-[11px] font-terminal text-zinc-400">
                {edu.period}
              </span>
            </div>

            <Link
              href="/about"
              className="min-h-[40px] px-4 py-2 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-[11px] font-mono uppercase tracking-wider font-semibold text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>Read My Story</span>
              <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {approachItems.map((item) => (
            <div
              key={item.title}
              data-gsap-card
              className="p-5 rounded-[2px] bg-[#0B0B0D]/90 backdrop-blur-[2px] border border-zinc-800 hover:border-zinc-500 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-array text-lg font-semibold tracking-wide text-white">
                  {item.title}
                </h3>
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
                  <Image
                    src={item.iconSrc}
                    alt=""
                    aria-hidden="true"
                    width={56}
                    height={56}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
