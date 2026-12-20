"use client";

import { useRef } from "react";
import { Layers, ShieldCheck, Wrench, MessageSquare } from "lucide-react";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

export default function WhyWorkWithMe() {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef);

  const pillars = [
    { id: "security-aware", title: "Security-First Design", tag: "OWASP · BOLA · SAST", icon: ShieldCheck },
    { id: "fullstack-ownership", title: "Full-Stack Depth", tag: "Next.js · Node.js · MongoDB", icon: Layers },
    { id: "practical-engineering", title: "Actionable Fixes", tag: "Minimal Code Diffs", icon: Wrench },
    { id: "direct-communication", title: "Direct Engineering", tag: "Zero Handoff Gaps", icon: MessageSquare },
  ];

  return (
    <section
      ref={sectionRef}
      id="why-me"
      className="py-14 sm:py-16 relative border-t border-zinc-800 bg-[#09090B] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8">
          <EditorialHeading
            as="h2"
            text="Principles"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] font-array"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                data-gsap-card
                className="p-5 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-zinc-900 text-white border border-zinc-700 flex items-center justify-center mb-3.5">
                  <Icon aria-hidden="true" className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-white font-array tracking-wide mb-1">
                  {item.title}
                </h3>
                <span className="text-xs font-terminal text-zinc-400">{item.tag}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
