"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";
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
      q: "What types of web applications do you build?",
      a: "I build business websites, web applications, SaaS platforms, admin dashboards, and backend APIs using JavaScript, React, Next.js, Node.js, Express.js, and MongoDB."
    },
    {
      q: "Do you work with startups and small businesses?",
      a: "Yes. I have worked on 20+ freelance client projects across different stages, from building an initial web application to adding features, fixing bugs, and handling deployment."
    },
    {
      q: "Can you help improve an existing application or fix bugs?",
      a: "Yes. I work on existing frontend and backend codebases—debugging issues, integrating third-party APIs, cleaning up authorization checks, and adding new functionality."
    },
    {
      q: "Can you integrate AI and LLM features into an existing app?",
      a: "Yes. I have built product features using the OpenAI API and Retrieval-Augmented Generation (RAG) workflows, and I pay close attention to repository or user permission checks around retrieved context."
    },
    {
      q: "What is included in an Application Security review?",
      a: "An authorized review covers web application security checks (OWASP Top 10), API security testing (including IDOR/BOLA, authentication, and authorization), and secure code review with tools like Semgrep, Burp Suite, OWASP ZAP, and Nmap. All testing is performed strictly with proper authorization and an agreed scope."
    },
    {
      q: "What do you check during an AI & LLM Security review?",
      a: "I review prompt injection risks, RAG retrieval permission boundaries, potential data leakage, and server-side authorization checks for AI tool-calling integrations, within an agreed and authorized scope."
    },
    {
      q: "What deliverables do I get after a security review?",
      a: "You receive clear vulnerability documentation explaining what was tested, where each issue sits, how to reproduce it, and practical code-level fixes."
    },
    {
      q: "Do you offer ongoing maintenance after launch?",
      a: "Yes. I provide ongoing deployment support, bug fixes, and maintenance updates for applications I build or help maintain."
    }
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-20 md:py-28 relative border-t border-[#E7E5E0] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="blue" />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div data-gsap-header className="flex items-center gap-2 text-[#2548D9] font-mono text-xs font-bold uppercase tracking-widest mb-3">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#365CF5]" />
            <span>FAQ</span>
          </div>

          <EditorialHeading
            as="h2"
            text="Common Questions"
            className="heading-optical text-3xl sm:text-4xl lg:text-[3.1rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] mb-4 font-sans"
          />

          <p data-gsap-header className="text-[#555555] text-base sm:text-lg leading-relaxed font-sans max-w-[68ch]">
            Straightforward answers about development projects, timelines, and authorized security reviews.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                data-gsap-card
                className="rounded-2xl bg-white border border-[#E7E5E0] overflow-hidden shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:bg-[#FAF9F6] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans font-bold text-base sm:text-lg text-[#171717] tracking-tight">
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] flex items-center justify-center shrink-0 text-[#555555] transition-transform duration-200 ${isOpen ? "rotate-180 text-[#2548D9] border-[#365CF5]/30" : ""}`}>
                    <ChevronDown aria-hidden="true" className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#666666] font-sans leading-relaxed border-t border-[#F3F2EE] pt-4">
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
