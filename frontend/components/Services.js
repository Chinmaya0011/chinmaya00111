"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Cpu,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Phone,
  AlertCircle,
  Award,
} from "lucide-react";
import { servicesData, clientExperience, servicesCta } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import { fadeInUp, defaultViewport } from "@/lib/motion";

export default function Services({
  servicesData: propServicesData,
  clientExperience: propClientExperience,
  servicesCta: propServicesCta,
}) {
  const services = propServicesData || servicesData;
  const clientExp = propClientExperience || clientExperience;
  const cta = propServicesCta || servicesCta;

  const serviceIcons = {
    "fullstack-dev": Globe,
    "app-dev": Briefcase,
    "app-security": ShieldCheck,
    "ai-llm-sec": Cpu,
    "web-app-dev": Globe,
    "freelance-engineering": Briefcase,
  };

  const serviceBadgeStyles = {
    "fullstack-dev": "bg-[#365CF5]/10 text-[#2548D9] border-[#365CF5]/20",
    "app-dev": "bg-amber-500/10 text-amber-800 border-amber-600/20",
    "app-security": "bg-emerald-500/10 text-emerald-800 border-emerald-600/20",
    "ai-llm-sec": "bg-[#F3F2EE] text-[#171717] border-[#D5D3CC]",
    "web-app-dev": "bg-[#365CF5]/10 text-[#2548D9] border-[#365CF5]/20",
    "freelance-engineering": "bg-amber-500/10 text-amber-800 border-amber-600/20",
  };

  const handleInquireClick = (e, topic) => {
    e.preventDefault();
    if (topic) {
      window.dispatchEvent(new CustomEvent("selectContactTopic", { detail: topic }));
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#contact`;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight mb-3 font-sans">
            Services
          </h2>

          <p className="text-xs sm:text-sm font-semibold text-[#444444] font-mono tracking-wide mb-3">
            Full-Stack Development · Application Development · Application Security · AI &amp; LLM Security
          </p>

          <p className="text-[#555555] text-base leading-relaxed font-sans max-w-[58ch]">
            Available for web and application development, bug fixing, API integrations, and authorized application and AI security reviews.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {services.map((item, idx) => {
            const Icon = serviceIcons[item.id] || Globe;
            const badgeStyle = serviceBadgeStyles[item.id] || serviceBadgeStyles["fullstack-dev"];

            return (
              <motion.div
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
                variants={fadeInUp}
                transition={{ delay: idx * 0.08 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(54, 92, 245, 0.08)"
                  borderColor="rgba(54, 92, 245, 0.35)"
                  className="rounded-2xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-8 shadow-xs flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${badgeStyle} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                          <Icon aria-hidden="true" className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#5C5B56] uppercase tracking-wider">
                          Track {item.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-2.5">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6">
                      {item.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#5C5B56] font-bold block mb-2">
                        Scope of Deliverables
                      </span>
                      {item.services.map((srv, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333] font-sans">
                          <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0 mt-0.5" />
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>

                    {item.disclaimer && (
                      <div className="pt-3 mt-2 border-t border-amber-200/80 text-amber-900 text-xs sm:text-sm font-sans mb-6 flex items-start gap-2">
                        <AlertCircle aria-hidden="true" className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <span>{item.disclaimer}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#E7E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href={`/#contact?topic=${encodeURIComponent(item.contactTopic || "Full-Stack Development Project")}`}
                      onClick={(e) => handleInquireClick(e, item.contactTopic)}
                      className="min-h-[44px] px-2 flex items-center gap-1.5 text-xs font-mono font-semibold text-[#2548D9] hover:text-[#1E3BB3] transition-colors self-start sm:self-auto shrink-0"
                    >
                      <span>Inquire</span>
                      <ArrowRight aria-hidden="true" className="w-3 h-3" />
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
        >
          <SpotlightCard
            spotlightColor="rgba(54, 92, 245, 0.09)"
            borderColor="rgba(54, 92, 245, 0.35)"
            className="rounded-2xl bg-white border border-[#E7E5E0] p-6 sm:p-8 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#365CF5]/10 text-[#2548D9] border border-[#365CF5]/20 flex items-center justify-center shrink-0">
                  <Award aria-hidden="true" className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#171717] font-sans tracking-tight mb-1">
                    {clientExp.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] font-sans max-w-[60ch] leading-relaxed">
                    {clientExp.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  as="a"
                  href="/#contact"
                  strength={0.2}
                  className="flex min-h-[44px] px-5 py-2.5 rounded-lg bg-[#365CF5] text-white text-xs font-mono font-semibold hover:bg-[#2548D9] transition-colors shadow-xs items-center gap-2"
                >
                  <MessageSquare aria-hidden="true" className="w-3 h-3" />
                  <span>Start a Discussion</span>
                </MagneticButton>
                <a
                  href={cta.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-white border border-[#E7E5E0] text-[#171717] text-xs font-mono font-medium hover:bg-[#FAF9F6] transition-colors shadow-xs flex items-center gap-2"
                >
                  <Phone aria-hidden="true" className="w-3 h-3 text-emerald-700" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
