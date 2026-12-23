"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import { useSectionTransition, refreshScrollTriggers } from "@/lib/gsap";

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInitialOpen = useRef(true);

  useSectionTransition(sectionRef);

  useEffect(() => {
    if (isInitialOpen.current) {
      isInitialOpen.current = false;
      return;
    }
    const timer = refreshScrollTriggers(280);
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [openIndex]);

  const faqs = [
    {
      q: "What is required before starting a penetration test or security review?",
      a: "All security testing requires written authorization, an agreed scope (target URLs, APIs, or repositories), and a defined testing window before any assessment begins.",
    },
    {
      q: "What deliverables do I receive after a security assessment?",
      a: "You receive a clear report covering verified findings, reproduction steps, affected endpoints or code paths, severity, and concrete remediation patches—followed by verification retesting.",
    },
    {
      q: "What does an AI Application Security engagement cover?",
      a: "It focuses on secure AI implementation—checking RAG retrieval permissions so users only access authorized data, validating API inputs and outputs, and testing foundational prompt-injection safeguards.",
    },
    {
      q: "Do you build web applications from scratch as well as improve existing ones?",
      a: "Yes. I build full-stack web applications, SaaS platforms, dashboards, and REST APIs with Next.js, React, and Node.js, and also help existing teams fix bugs and harden production code.",
    },
    {
      q: "How quickly do you respond to service inquiries?",
      a: "Most project and security inquiries receive an initial response within 24 hours to align on scope, timeline, and next steps.",
    },
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-14 sm:py-16 md:py-20 relative border-t border-zinc-800 bg-[#050505]/74 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8">
          <EditorialHeading
            as="h2"
            text="Frequently Asked Questions"
            highlightWord="Questions"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] font-array"
          />
        </div>

        <div className="max-w-3xl space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                data-gsap-card
                className="rounded-[2px] bg-[#0B0B0D]/95 backdrop-blur-sm border border-zinc-800 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-zinc-900/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-array font-semibold text-sm sm:text-base text-white tracking-wide">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-[2px] bg-[#050505] border border-zinc-800 flex items-center justify-center shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-white border-zinc-600" : ""
                    }`}
                  >
                    <ChevronDown aria-hidden="true" className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed border-t border-zinc-800 pt-3.5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
