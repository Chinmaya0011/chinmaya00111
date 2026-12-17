"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Code2,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Server,
  Check
} from "lucide-react";
import { fadeInUp, defaultViewport, cardHoverProps, buttonMotionProps } from "@/lib/motion";

export default function ServicesOverview({ onSelectService }) {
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
    <section id="services-overview" className="py-20 md:py-28 relative border-t border-[#E7E5E0] scroll-mt-20">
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
            <span>Services // 04 Core Areas</span>
          </div>

          <h2 className="heading-optical text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight mb-4 font-sans">
            Development &amp; Application Security Services
          </h2>

          <p className="text-[#555555] text-base sm:text-lg leading-relaxed font-sans max-w-[68ch]">
            Practical help building web applications, improving existing software, and reviewing web, API, and LLM-based features for security weaknesses.
          </p>
        </motion.div>

        <div className="space-y-12 sm:space-y-16">

          {/* SERVICE 01: Full-Stack Development */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            {...cardHoverProps}
            className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 shadow-xs transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-[#2548D9] font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#365CF5]/10 text-[#2548D9] flex items-center justify-center">
                      <Globe aria-hidden="true" className="w-4 h-4" />
                    </div>
                    <span>Service 01 // Full-Stack Development</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight font-sans mb-4">
                    Web Applications, SaaS Platforms &amp; APIs
                  </h3>

                  <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed mb-6">
                    Building business websites, SaaS tools, admin dashboards, and database-backed web applications from start to deployment.
                  </p>

                  <div className="mb-8">
                    <span className="text-[11px] font-mono text-[#5C5B56] uppercase tracking-wider font-bold block mb-2.5">
                      Technologies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {["JavaScript", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Socket.IO", "Docker"].map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <motion.button
                    type="button"
                    {...buttonMotionProps}
                    onClick={() => handleCtaClick("Web Application Development")}
                    className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white font-mono text-xs font-semibold tracking-wide transition-colors shadow-xs flex items-center justify-center gap-2"
                  >
                    <span>Discuss Full-Stack Work</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FAF9F6] p-6 sm:p-8 rounded-2xl border border-[#E7E5E0]">
                <span className="text-xs font-mono text-[#171717] uppercase tracking-wider font-bold block mb-4">
                  What This Covers
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    "Business websites.",
                    "Web applications.",
                    "SaaS platforms.",
                    "Admin dashboards.",
                    "Backend APIs.",
                    "Database integration with MongoDB.",
                    "Authentication and role checks.",
                    "Real-time features using Socket.IO.",
                    "Deployment and maintenance."
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                      <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* SERVICE 02: Application Development */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            {...cardHoverProps}
            className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-white border border-[#E7E5E0] hover:border-amber-600/45 shadow-xs transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-amber-800 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-800 flex items-center justify-center">
                      <Code2 aria-hidden="true" className="w-4 h-4" />
                    </div>
                    <span>Service 02 // Application Development</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight font-sans mb-4">
                    Custom Features, Integrations &amp; Bug Fixes
                  </h3>

                  <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed mb-6">
                    Support for custom application builds, adding features to an existing codebase, connecting third-party APIs, and fixing bugs.
                  </p>

                  <div className="mb-8">
                    <span className="text-[11px] font-mono text-[#5C5B56] uppercase tracking-wider font-bold block mb-2.5">
                      Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Frontend & Backend", "Third-Party APIs", "Git Workflows", "Debugging", "Maintenance"].map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <motion.button
                    type="button"
                    {...buttonMotionProps}
                    onClick={() => handleCtaClick("Other")}
                    className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-[#171717] hover:bg-[#333333] text-white font-mono text-xs font-semibold tracking-wide transition-colors shadow-xs flex items-center justify-center gap-2"
                  >
                    <span>Discuss Application Work</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FAF9F6] p-6 sm:p-8 rounded-2xl border border-[#E7E5E0]">
                <span className="text-xs font-mono text-[#171717] uppercase tracking-wider font-bold block mb-4">
                  What This Covers
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    "Custom application development.",
                    "Frontend and backend development.",
                    "Third-party API integrations.",
                    "Improvements to existing applications.",
                    "Bug fixing and debugging.",
                    "20+ prior client projects shipped."
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                      <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* SERVICE 03: Application Security */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            {...cardHoverProps}
            className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-white border border-[#E7E5E0] hover:border-emerald-600/45 shadow-xs transition-colors"
          >
            <div className="max-w-3xl mb-8">
              <div className="flex items-center gap-2.5 text-emerald-800 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-800 flex items-center justify-center">
                  <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                </div>
                <span>Service 03 // Application Security</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171717] tracking-tight font-sans mb-3">
                Web &amp; API Security Reviews
              </h3>

              <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed">
                Checking web applications, APIs, and codebases for common security weaknesses, with clear documentation on what was found and how to fix it.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717] uppercase tracking-wider mb-3 pb-2 border-b border-[#E7E5E0]">
                    <Globe aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                    <span>Web Security Reviews</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#555555] font-sans">
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#365CF5] font-bold">•</span>
                      <span>OWASP Top 10 assessments.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#365CF5] font-bold">•</span>
                      <span>Authentication and session handling checks.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#365CF5] font-bold">•</span>
                      <span>SQL Injection and Cross-Site Scripting (XSS) checks.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717] uppercase tracking-wider mb-3 pb-2 border-b border-[#E7E5E0]">
                    <Server aria-hidden="true" className="w-4 h-4 text-emerald-700" />
                    <span>API Security Testing</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#555555] font-sans">
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-emerald-700 font-bold">•</span>
                      <span>IDOR / BOLA testing on object endpoints.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-emerald-700 font-bold">•</span>
                      <span>Authorization and role access checks.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-emerald-700 font-bold">•</span>
                      <span>Input validation and response payload review.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717] uppercase tracking-wider mb-3 pb-2 border-b border-[#E7E5E0]">
                    <Code2 aria-hidden="true" className="w-4 h-4 text-[#171717]" />
                    <span>Secure Code Review</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#555555] font-sans">
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#171717] font-bold">•</span>
                      <span>Manual source code review on backend routes.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#171717] font-bold">•</span>
                      <span>Static code scanning with Semgrep.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#171717] font-bold">•</span>
                      <span>Clear vulnerability documentation and fix notes.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 pt-6 border-t border-[#E7E5E0]">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-[11px] font-mono text-[#5C5B56] uppercase tracking-wider font-bold block mb-2">
                    Tools Used
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Burp Suite", "OWASP ZAP", "Semgrep", "Nmap", "Manual Code Review"].map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-[#5C5B56] uppercase tracking-wider font-bold block mb-2">
                    What You Receive
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[#444444]">
                    {[
                      "Clear summary of findings and affected endpoints.",
                      "Reproduction steps showing how each issue behaves.",
                      "Practical code changes to resolve findings.",
                      "Follow-up check after fixes are pushed."
                    ].map((del, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2">
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-amber-900 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                    <AlertCircle aria-hidden="true" className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Authorization &amp; Scope Policy</span>
                  </div>
                  <p className="text-xs text-amber-950/90 font-sans leading-relaxed">
                    Security testing is performed only with <strong>proper written authorization</strong> from the application owner and within an agreed scope.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-amber-500/20 text-[11px] font-mono text-amber-900 font-semibold">
                  <span>Authorized &amp; Scoped Engagements Only</span>
                </div>
              </div>
            </div>

            <div>
              <motion.button
                type="button"
                {...buttonMotionProps}
                onClick={() => handleCtaClick("Application Security Assessment")}
                className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-mono text-xs font-semibold tracking-wide transition-colors shadow-xs flex items-center justify-center gap-2"
              >
                <span>Request AppSec Review</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* SERVICE 04: AI & LLM Security */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            {...cardHoverProps}
            className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 shadow-xs transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-[#171717] font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F3F2EE] text-[#171717] flex items-center justify-center border border-[#E7E5E0]">
                      <Cpu aria-hidden="true" className="w-4 h-4" />
                    </div>
                    <span>Service 04 // AI &amp; LLM Security</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight font-sans mb-4">
                    AI Application, RAG &amp; Prompt Security Reviews
                  </h3>

                  <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed mb-6">
                    Reviewing LLM integrations and RAG workflows for prompt injection risks, unintended data exposure, and missing tool-calling permission checks.
                  </p>

                  <p className="text-xs text-[#555555] italic mb-6">
                    Performed strictly with written authorization and an agreed scope.
                  </p>
                </div>

                <div>
                  <motion.button
                    type="button"
                    {...buttonMotionProps}
                    onClick={() => handleCtaClick("Secure Code Review")}
                    className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white font-mono text-xs font-semibold tracking-wide transition-colors shadow-xs flex items-center justify-center gap-2"
                  >
                    <span>Request AI Security Review</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FAF9F6] p-6 sm:p-8 rounded-2xl border border-[#E7E5E0]">
                <span className="text-xs font-mono text-[#171717] uppercase tracking-wider font-bold block mb-4">
                  What This Covers
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    "AI application security reviews.",
                    "Prompt injection testing.",
                    "RAG security and permission reviews.",
                    "Data leakage analysis.",
                    "AI tool-calling authorization checks."
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                      <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
