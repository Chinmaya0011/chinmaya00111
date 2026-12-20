"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Globe,
  Code2,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Server,
  Check,
} from "lucide-react";
import { buttonMotionProps } from "@/lib/motion";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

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
      className="py-16 md:py-20 relative border-t border-zinc-800 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-10">
          <EditorialHeading
            as="h2"
            text="Scope & Deliverables"
            highlightWord="Deliverables"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] mb-2 font-array"
          />
        </div>

        <div className="space-y-6">
          <div
            data-gsap-card
            className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors"
          >
            <div className="max-w-3xl mb-6">
              <div className="flex items-center gap-3 text-white font-terminal text-xs font-bold uppercase tracking-wider mb-3">
                <div className="w-11 h-11 rounded-[2px] bg-black border border-zinc-800 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  <Image
                    src="/icons/01-application-security.png"
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span>01 // Application Security</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-wide font-array mb-2">
                Web &amp; API Security Reviews
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800">
                <div className="flex items-center gap-2 text-xs font-terminal font-bold text-white uppercase tracking-wider mb-2.5 pb-2 border-b border-zinc-800">
                  <Globe aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Web Security</span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-400 font-sans">
                  <li>OWASP Top 10 assessments</li>
                  <li>Auth &amp; session checks</li>
                  <li>SQLi &amp; XSS verification</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800">
                <div className="flex items-center gap-2 text-xs font-terminal font-bold text-white uppercase tracking-wider mb-2.5 pb-2 border-b border-zinc-800">
                  <Server aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>API Security</span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-400 font-sans">
                  <li>IDOR / BOLA testing</li>
                  <li>Tenant isolation &amp; RBAC</li>
                  <li>Input &amp; payload review</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800">
                <div className="flex items-center gap-2 text-xs font-terminal font-bold text-white uppercase tracking-wider mb-2.5 pb-2 border-b border-zinc-800">
                  <Code2 aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Code Review</span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-400 font-sans">
                  <li>Manual backend route review</li>
                  <li>Semgrep SAST rule sweeps</li>
                  <li>Fix diffs &amp; retest</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-zinc-800">
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-sans">
                <AlertCircle aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
                <span>Written authorization &amp; agreed scope required.</span>
              </div>

              <motion.button
                type="button"
                {...buttonMotionProps}
                onClick={() => handleCtaClick("Application Security Assessment")}
                className="min-h-[42px] px-5 py-2 rounded-lg bg-white hover:bg-zinc-200 text-[#09090B] font-mono text-xs font-bold tracking-wide transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Request AppSec Review</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          <div
            data-gsap-card
            className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3 text-white font-terminal text-xs font-bold uppercase tracking-wider">
                  <div className="w-11 h-11 rounded-[2px] bg-black border border-zinc-800 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src="/icons/02-ai-llm-security.png"
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span>02 // AI &amp; LLM Security</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-wide font-array">
                  AI, RAG &amp; Prompt Security
                </h3>
                <motion.button
                  type="button"
                  {...buttonMotionProps}
                  onClick={() => handleCtaClick("Secure Code Review")}
                  className="min-h-[42px] px-4 py-2 rounded-lg bg-zinc-900 hover:bg-white border border-zinc-700 hover:border-white text-white hover:text-[#09090B] font-mono text-xs font-bold transition-colors inline-flex items-center gap-2"
                >
                  <span>Request AI Review</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="lg:col-span-7 bg-[#09090B] p-5 rounded-lg border border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  "Prompt injection testing",
                  "RAG permission boundaries",
                  "Data leakage analysis",
                  "Tool-calling authorization",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300 font-sans">
                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            data-gsap-card
            className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3 text-white font-terminal text-xs font-bold uppercase tracking-wider">
                  <div className="w-11 h-11 rounded-[2px] bg-black border border-zinc-800 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src="/icons/03-full-stack-engineering.png"
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span>03 // Hardened Systems</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-wide font-array">
                  Web Apps, SaaS &amp; APIs
                </h3>
                <motion.button
                  type="button"
                  {...buttonMotionProps}
                  onClick={() => handleCtaClick("Web Application Development")}
                  className="min-h-[42px] px-4 py-2 rounded-lg bg-zinc-900 hover:bg-white border border-zinc-700 hover:border-white text-white hover:text-[#09090B] font-mono text-xs font-bold transition-colors inline-flex items-center gap-2"
                >
                  <span>Discuss Build</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="lg:col-span-7 bg-[#09090B] p-5 rounded-lg border border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  "Next.js & React dashboards",
                  "Node.js & MongoDB APIs",
                  "Multi-tenant RBAC & Auth",
                  "Socket.IO & Docker deploys",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300 font-sans">
                    <Check aria-hidden="true" className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
