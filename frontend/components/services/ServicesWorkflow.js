"use client";

import { motion } from "framer-motion";
import { 
  Compass, 
  Layers, 
  Cpu, 
  Rocket, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { fadeInUp, defaultViewport, cardHoverProps } from "@/lib/motion";

export default function ServicesWorkflow() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      subtitle: "Scope & Objectives",
      icon: Compass,
      color: "text-[#3B5BFF]",
      border: "border-[#3B5BFF]/30",
      bg: "bg-[#3B5BFF]/10",
      description:
        "Understand what you want to build or review, confirm technical constraints, and agree on the exact scope before starting.",
      highlights: [
        "Requirement walkthrough and goal alignment",
        "Technical scope and authorization review",
        "Agreed timeline and deliverables"
      ]
    },
    {
      number: "02",
      title: "Planning & Structure",
      subtitle: "Routes, Data & Checks",
      icon: Layers,
      color: "text-[#2548D9]",
      border: "border-[#365CF5]/30",
      bg: "bg-[#365CF5]/10",
      description:
        "Decide on the data models, API routes, authentication checks, and folder structure before writing features.",
      highlights: [
        "Database collections and REST API structure",
        "Auth and tenant permission boundaries",
        "Practical stack choices without bloat"
      ]
    },
    {
      number: "03",
      title: "Build & Review",
      subtitle: "Implementation & Testing",
      icon: Cpu,
      color: "text-amber-700",
      border: "border-amber-600/30",
      bg: "bg-amber-500/10",
      description:
        "Build features step by step, connect third-party APIs, test user flows, and run security and Semgrep checks on key routes.",
      highlights: [
        "Regular progress updates",
        "Functional and API testing",
        "Code review and security checks"
      ]
    },
    {
      number: "04",
      title: "Delivery & Support",
      subtitle: "Deployment & Handover",
      icon: Rocket,
      color: "text-emerald-700",
      border: "border-emerald-600/30",
      bg: "bg-emerald-500/10",
      description:
        "Deploy the application or deliver documented findings, explain how everything is set up, and help with ongoing fixes.",
      highlights: [
        "Production deployment support",
        "Documentation and codebase handover",
        "Ongoing maintenance and bug fixes"
      ]
    }
  ];

  return (
    <section id="workflow" className="py-20 md:py-28 relative border-t border-[#E7E5E0] scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-3xl mb-14 sm:mb-18"
        >
          <div className="flex items-center gap-2 text-[#2548D9] font-mono text-xs font-bold uppercase tracking-widest mb-3">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#365CF5]" />
            <span>How I Work // Process</span>
          </div>

          <h2 className="heading-optical text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight mb-4 font-sans">
            Clear Steps From Start to Handover
          </h2>

          <p className="text-[#555555] text-base sm:text-lg leading-relaxed font-sans max-w-[68ch]">
            A straightforward four-step workflow so scope, progress, and code quality stay clear throughout the project.
          </p>
        </motion.div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeInUp}
                transition={{ delay: idx * 0.08 }}
                {...cardHoverProps}
                className="p-7 rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 shadow-xs transition-colors flex flex-col justify-between"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                    <span className="font-mono text-2xl font-bold text-[#171717] tracking-tighter">
                      {step.number}
                    </span>
                    <div className={`w-10 h-10 rounded-lg ${step.bg} ${step.color} ${step.border} border flex items-center justify-center shrink-0`}>
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#171717] font-sans tracking-tight mb-1">
                    {step.title}
                  </h3>
                  <span className="text-[11px] font-mono text-[#2548D9] font-semibold block mb-3 uppercase tracking-wider">
                    {step.subtitle}
                  </span>

                  <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7E5E0] space-y-2">
                  {step.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-[#555555] font-sans">
                      <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
