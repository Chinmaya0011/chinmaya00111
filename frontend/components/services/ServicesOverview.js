"use client";

import { useRef } from "react";
import { ArrowRight, ShieldCheck, Globe, Crosshair, Cpu, Check } from "lucide-react";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import SpotlightCard from "../ui/SpotlightCard";
import { useSectionTransition } from "@/lib/gsap";

const serviceCatalog = [
  {
    number: "01",
    id: "web-app-dev",
    title: "Web & Application Development",
    selectValue: "Web Application Development",
    icon: Globe,
    summary:
      "End-to-end engineering for web applications, SaaS platforms, dashboards, and scalable backend APIs built with security boundaries in mind.",
    deliverables: [
      "Custom web apps & SaaS platforms (Next.js, React, Node.js)",
      "REST API architecture, database design & integrations",
      "Feature upgrades, bug fixing & production hardening",
    ],
    note: null,
  },
  {
    number: "02",
    id: "app-security",
    title: "Application Security",
    selectValue: "Application Security Assessment",
    icon: ShieldCheck,
    summary:
      "Proactive security reviews of web applications, backend APIs, and source code to catch design, session, and authorization flaws before release.",
    deliverables: [
      "Authentication, session & role-based access control reviews",
      "Manual source code review paired with Semgrep SAST workflows",
      "Actionable remediation guidance & fix verification",
    ],
    note: "Performed strictly under written authorization and an agreed scope.",
  },
  {
    number: "03",
    id: "pentest",
    title: "Penetration Testing",
    selectValue: "API Penetration Testing",
    icon: Crosshair,
    summary:
      "Authorized black-box and grey-box penetration testing for web applications and APIs to validate real-world exploitability and business-logic risks.",
    deliverables: [
      "OWASP Top 10 & API Top 10 testing (IDOR/BOLA, injection, XSS)",
      "Multi-tenant isolation & privilege escalation checks",
      "Reproducible PoC report with severity ratings & code fixes",
    ],
    note: "Performed strictly under written authorization and an agreed scope.",
  },
  {
    number: "04",
    id: "ai-llm-sec",
    title: "AI Application Security",
    selectValue: "Secure Code Review",
    icon: Cpu,
    summary:
      "Practical security implementation for AI-powered features and RAG workflows, focused on access boundaries and safe data handling.",
    deliverables: [
      "Secure AI integration & API input/output validation",
      "RAG security with permission-scoped document retrieval",
      "Foundational prompt-injection & data-leakage checks",
    ],
    note: "Performed strictly under written authorization and an agreed scope.",
  },
];

export default function ServicesOverview({ onSelectService }) {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef);

  const handleCtaClick = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const target = document.getElementById("inquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services-overview"
      className="py-14 sm:py-16 md:py-20 relative border-t border-zinc-800 bg-[#08080A]/74 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8">
          <EditorialHeading
            as="h2"
            text="What I Provide"
            highlightWord="Provide"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] font-array"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {serviceCatalog.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} data-gsap-card className="h-full">
                <SpotlightCard className="p-6 sm:p-7 bg-[#0B0B0D]/95 backdrop-blur-sm border border-zinc-800 hover:border-zinc-500 transition-colors flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-zinc-800">
                      <div className="flex items-center gap-2.5">
                        <Icon aria-hidden="true" className="w-4 h-4 text-white" />
                        <span className="font-terminal text-[11px] uppercase tracking-wider text-zinc-400">
                          Service {service.number}
                        </span>
                      </div>
                      {service.note && (
                        <span className="font-terminal text-[10px] uppercase tracking-wider text-zinc-400 border border-zinc-800 px-2 py-0.5 bg-[#050505]">
                          Authorized Scope
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-wide font-array mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-sm text-zinc-300 font-sans leading-relaxed mb-5">
                      {service.summary}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 font-sans">
                          <Check aria-hidden="true" className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                    {service.note ? (
                      <span className="text-[11px] font-terminal text-zinc-500">
                        {service.note}
                      </span>
                    ) : (
                      <span className="text-[11px] font-terminal text-zinc-500">
                        Milestone or ongoing delivery
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCtaClick(service.selectValue)}
                      className="min-h-[40px] px-4 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-mono text-[11px] uppercase tracking-wider font-bold transition-colors inline-flex items-center gap-1.5 ml-auto"
                    >
                      <span>Inquire</span>
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
