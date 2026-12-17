"use client";

import { useRef } from "react";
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
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import DeckIndexNav from "./DeckIndexNav";
import { usePinnedDeck, jumpToDeckCard } from "@/lib/gsap";

export default function Services({
  servicesData: propServicesData,
  clientExperience: propClientExperience,
  servicesCta: propServicesCta,
}) {
  const services = propServicesData || servicesData;
  const clientExp = propClientExperience || clientExperience;
  const cta = propServicesCta || servicesCta;
  const sectionRef = useRef(null);
  const pinTriggerRef = useRef(null);

  usePinnedDeck(sectionRef, pinTriggerRef, { scrollPerTransitionPct: 52 });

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

  const indexItems = services.map((item) => ({
    key: item.id,
    num: item.number,
    title: item.title,
  }));

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative z-30 border-t border-[#E7E5E0] bg-[#FAF9F6] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="cyan" />

      <div
        data-deck-pin
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-24 lg:pt-28 pb-12 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Pinned Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <EditorialHeading
                as="h2"
                text="Services"
                className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] mb-4 font-sans"
              />

              <p
                data-gsap-header
                className="text-xs sm:text-sm font-semibold text-[#444444] font-mono tracking-wide mb-3"
              >
                Full-Stack Development · Application Development · Application Security · AI &amp; LLM Security
              </p>

              <p
                data-gsap-header
                className="text-[#555555] text-sm sm:text-base leading-relaxed font-sans max-w-[44ch]"
              >
                Available for web and application development, bug fixing, API integrations, and authorized application and AI security reviews.
              </p>
            </div>

            <DeckIndexNav
              label="Service Tracks"
              items={indexItems}
              onSelect={(idx) => jumpToDeckCard(sectionRef, pinTriggerRef, idx, services.length)}
            />
          </div>

          {/* Right Overlapping Service Deck */}
          <div className="lg:col-span-7">
            <div data-deck-stage className="space-y-6">
              {services.map((item) => {
                const Icon = serviceIcons[item.id] || Globe;
                const badgeStyle = serviceBadgeStyles[item.id] || serviceBadgeStyles["fullstack-dev"];

                return (
                  <div key={item.id} data-deck-card>
                    <SpotlightCard
                      spotlightColor="rgba(54, 92, 245, 0.08)"
                      borderColor="rgba(54, 92, 245, 0.35)"
                      className="rounded-3xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/50 p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full group"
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
                          <span className="text-2xl font-mono font-bold text-[#E7E5E0] select-none" aria-hidden="true">
                            {item.number}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-2.5">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-6 max-w-[58ch]">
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dark Contrast Client Track-Record CTA Band (Outside Pin Stage) */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-28 relative z-10">
        <div data-surface="dark">
          <SpotlightCard
            spotlightColor="rgba(124, 155, 255, 0.14)"
            borderColor="rgba(124, 155, 255, 0.35)"
            className="rounded-3xl bg-[#111110] border border-[#2B2B27] p-7 sm:p-10 shadow-xl text-white"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#365CF5]/20 text-[#7C9BFF] border border-[#7C9BFF]/30 flex items-center justify-center shrink-0">
                  <Award aria-hidden="true" className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-sans tracking-tight mb-1.5">
                    {clientExp.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 font-sans max-w-[60ch] leading-relaxed">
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
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#1A1A17] border border-[#2F2F2A] text-stone-200 text-xs font-mono font-medium hover:text-white hover:border-[#7C9BFF]/50 transition-colors shadow-xs flex items-center gap-2"
                >
                  <Phone aria-hidden="true" className="w-3 h-3 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
