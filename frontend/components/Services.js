"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

export default function Services({ servicesData: propServicesData }) {
  const services = propServicesData || servicesData;
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef);

  const serviceIcons = {
    "app-security": "/icons/01-application-security.png",
    "ai-llm-sec": "/icons/02-ai-llm-security.png",
    "fullstack-dev": "/icons/03-full-stack-engineering.png",
    "app-dev": "/icons/06-practical-remediation.png",
    "web-app-dev": "/icons/03-full-stack-engineering.png",
    "freelance-engineering": "/icons/06-practical-remediation.png",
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
    <section
      ref={sectionRef}
      id="services"
      className="relative z-20 border-t border-zinc-800 bg-[#08080A] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />

      <div
        data-gsap-stage
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 relative z-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
          <EditorialHeading
            as="h2"
            text="Services"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] font-array"
          />

          <a
            data-gsap-header
            href="/services"
            className="min-h-[40px] px-4 py-2 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-[11px] font-mono uppercase tracking-wider font-semibold text-white transition-colors inline-flex items-center gap-2 self-start sm:self-auto"
          >
            <span>Scope &amp; FAQ</span>
            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {services.map((item) => {
            const iconSrc = serviceIcons[item.id] || "/icons/01-application-security.png";

            return (
              <div key={item.id} data-gsap-card className="h-full">
                <SpotlightCard className="bg-[#0B0B0D] border border-zinc-800 hover:border-zinc-500 p-5 flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                      <div className="w-12 h-12 rounded-[2px] bg-black border border-zinc-800 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                        <Image
                          src={iconSrc}
                          alt=""
                          aria-hidden="true"
                          width={48}
                          height={48}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="font-terminal text-[11px] text-zinc-500">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-white font-array tracking-wide mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-300 font-hand leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-800">
                    <a
                      href={`/#contact?topic=${encodeURIComponent(item.contactTopic || "Application Security / Code Audit")}`}
                      onClick={(e) => handleInquireClick(e, item.contactTopic)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-white hover:underline transition-colors"
                    >
                      <span>Inquire</span>
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </a>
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
