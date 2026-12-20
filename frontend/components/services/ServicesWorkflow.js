"use client";

import { useRef } from "react";
import { Compass, Layers, Cpu, Rocket } from "lucide-react";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

export default function ServicesWorkflow() {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef);

  const steps = [
    { number: "01", title: "Scope & Authorization", icon: Compass, tag: "Written Scope" },
    { number: "02", title: "Attack-Surface Map", icon: Layers, tag: "Routes & AuthZ" },
    { number: "03", title: "Testing & Hardening", icon: Cpu, tag: "PoC & SAST" },
    { number: "04", title: "Report & Handover", icon: Rocket, tag: "Fixes & Retest" },
  ];

  return (
    <section
      ref={sectionRef}
      id="workflow"
      className="relative z-20 border-t border-zinc-800 bg-[#0C0C0F] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div
        data-gsap-stage
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 relative z-10"
      >
        <div className="mb-8">
          <EditorialHeading
            as="h2"
            text="Workflow"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] font-array"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                data-gsap-card
                className="p-5 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors"
              >
                <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-zinc-800">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center">
                    <Icon aria-hidden="true" className="w-4 h-4" />
                  </div>
                  <span className="font-terminal text-xs font-bold text-zinc-400">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white font-array tracking-wide mb-1">
                  {step.title}
                </h3>
                <span className="text-xs font-terminal text-zinc-400">{step.tag}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
