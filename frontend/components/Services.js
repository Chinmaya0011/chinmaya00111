"use client";

import { motion } from "framer-motion";
import { 
  Globe, 
  Smartphone, 
  ShieldCheck, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Phone,
  AlertCircle,
  Award,
  Sparkles
} from "lucide-react";
import { servicesData, clientExperience, servicesCta } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import { fadeInUp, defaultViewport } from "@/lib/motion";

export default function Services() {
  const serviceIcons = {
    "web-app-dev": Globe,
    "android-dev": Smartphone,
    "app-security": ShieldCheck,
    "freelance-engineering": Briefcase
  };

  const serviceGradients = {
    "web-app-dev": "from-blue-500/10 to-indigo-500/10 text-blue-600 border-blue-500/20",
    "android-dev": "from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-500/20",
    "app-security": "from-purple-500/10 to-pink-500/10 text-purple-600 border-purple-500/20",
    "freelance-engineering": "from-amber-500/10 to-orange-500/10 text-amber-600 border-amber-500/20"
  };

  return (
    <section id="services" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#3B5BFF]" />
            <span>SERVICES &amp; CONSULTING // 04</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight mb-3 font-sans">
            Services &amp; Technical Consulting
          </h2>

          <p className="text-sm sm:text-base font-semibold text-[#3B5BFF] font-mono uppercase tracking-wider mb-3">
            Full-Stack Engineering · Security Audits · Technical Architecture
          </p>

          <p className="text-[#666666] text-sm sm:text-base leading-relaxed font-sans">
            I partner with startups, product companies, and founders to build scalable digital applications, audit source code, and remediate application security risks. Available for freelance engagements, contract development, and technical consulting.
          </p>
        </motion.div>

        {/* 4 Professional Service Spotlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {servicesData.map((item, idx) => {
            const Icon = serviceIcons[item.id] || Globe;
            const gradientStyle = serviceGradients[item.id] || serviceGradients["web-app-dev"];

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
                  spotlightColor="rgba(59, 91, 255, 0.08)"
                  borderColor="rgba(59, 91, 255, 0.35)"
                  className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/50 p-6 sm:p-8 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    {/* Card Header: Service Number & Icon */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E7E5E0]">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradientStyle} flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#3B5BFF] uppercase tracking-wider">
                          SERVICE {item.number}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#888888] font-bold">
                        DELIVERABLE
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-[#171717] font-sans tracking-tight mb-2.5">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#666666] font-sans leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Services Checklist */}
                    <div className="space-y-2 mb-6">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block mb-2">
                        Scope of Deliverables
                      </span>
                      {item.services.map((srv, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#444444] font-sans">
                          <CheckCircle2 className="w-4 h-4 text-[#3B5BFF] shrink-0 mt-0.5" />
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>

                    {/* Disclaimer if security */}
                    {item.disclaimer && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs font-sans mb-6 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{item.disclaimer}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom: Tech Pills & Inquiry Button */}
                  <div className="pt-5 border-t border-[#E7E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href="/#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#3B5BFF] hover:text-[#2F4EE6] group-hover:translate-x-1 transition-all self-start sm:self-auto shrink-0"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Client Experience Callout Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
        >
          <SpotlightCard
            spotlightColor="rgba(59, 91, 255, 0.09)"
            borderColor="rgba(59, 91, 255, 0.35)"
            className="rounded-2xl bg-gradient-to-br from-white via-white to-[#F5F7FF] border border-[#E7E5E0] p-6 sm:p-8 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#3B5BFF]/10 text-[#3B5BFF] border border-[#3B5BFF]/20 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#171717] font-sans tracking-tight mb-1">
                    {clientExperience.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] font-sans max-w-xl">
                    {clientExperience.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  as="a"
                  href="/#contact"
                  strength={0.2}
                  className="px-5 py-2.5 rounded-xl bg-[#3B5BFF] text-white text-xs font-mono font-semibold hover:bg-[#2F4EE6] transition-all shadow-xs flex items-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Start a Discussion</span>
                </MagneticButton>
                <a
                  href={servicesCta.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#171717] text-xs font-mono font-medium hover:bg-[#FAF9F6] transition-all shadow-xs flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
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
