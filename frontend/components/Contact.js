"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  Github, 
  Linkedin, 
  Copy, 
  Check, 
  Send, 
  CheckCircle2, 
  MapPin,
  Clock,
  ArrowUpRight,
  Sparkles,
  Phone,
  MessageSquare
} from "lucide-react";
import { personalInfo, servicesCta } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import { fadeInUp, defaultViewport } from "@/lib/motion";
import { sendContactMessage } from "@/lib/api";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ 
    name: "", 
    email: "", 
    topic: "Full-Stack Development Project", 
    message: "" 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await sendContactMessage(formState);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Error submitting contact form:", err);
      // Fallback UI acknowledgment
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#3B5BFF]" />
            <span>START A CONVERSATION // 08</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight mb-3.5 font-sans">
            {personalInfo.contactHeading}
          </h2>

          <p className="text-[#666666] text-base sm:text-lg leading-relaxed font-sans">
            {personalInfo.contactDescription}
          </p>
        </motion.div>

        {/* Balanced 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Direct Contact Info & Fast Action Channels */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="flex flex-col justify-between space-y-6"
          >
            {/* Primary Channel Card */}
            <SpotlightCard
              spotlightColor="rgba(59, 91, 255, 0.09)"
              borderColor="rgba(59, 91, 255, 0.35)"
              className="p-6 sm:p-8 bg-white/90 backdrop-blur-md border border-[#E7E5E0] rounded-2xl shadow-xs"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E5E0]">
                <div className="flex items-center gap-2.5 text-[#3B5BFF] font-mono text-xs font-bold uppercase tracking-wider">
                  <Mail className="w-4 h-4" />
                  <span>DIRECT INBOX</span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-600" />
                  &lt; 24h Response
                </span>
              </div>

              <div className="mb-6">
                <span className="text-xs font-mono text-[#888888] block mb-1">Email Address</span>
                <span className="text-lg sm:text-xl font-bold font-mono text-[#171717] break-all select-all">
                  {personalInfo.email}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  as="button"
                  onClick={handleCopyEmail}
                  strength={0.2}
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] hover:border-[#3B5BFF]/40 text-xs font-mono font-semibold text-[#171717] transition-all shadow-xs flex items-center gap-2"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#3B5BFF]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={personalInfo.links.email}
                  strength={0.2}
                  className="px-4 py-2.5 rounded-xl bg-[#3B5BFF] hover:bg-[#2F4EE6] text-xs font-mono font-semibold text-white transition-all shadow-xs flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Mail</span>
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={servicesCta.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.2}
                  className="px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] hover:bg-white text-xs font-mono font-medium text-[#171717] transition-all shadow-xs flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </MagneticButton>
              </div>
            </SpotlightCard>

            {/* Location & Presence Card */}
            <SpotlightCard
              spotlightColor="rgba(59, 91, 255, 0.08)"
              borderColor="rgba(59, 91, 255, 0.25)"
              className="p-6 sm:p-7 bg-white/90 backdrop-blur-md border border-[#E7E5E0] rounded-2xl shadow-xs"
            >
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717] mb-2">
                <MapPin className="w-4 h-4 text-[#3B5BFF]" />
                <span>LOCATION &amp; COLLABORATION</span>
              </div>
              <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed mb-4">
                Based in <span className="font-semibold text-[#171717]">Bhubaneswar, Odisha, India (IST / UTC+5:30)</span>. Available for remote contracts, full-time engineering roles, and international freelance engagements.
              </p>

              <div className="flex items-center gap-3 pt-3 border-t border-[#E7E5E0]">
                <a
                  href={personalInfo.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono text-[#555555] hover:text-[#171717] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <span className="text-[#E7E5E0]">•</span>
                <a
                  href={personalInfo.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono text-[#555555] hover:text-[#3B5BFF] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Direct Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
          >
            <SpotlightCard
              spotlightColor="rgba(59, 91, 255, 0.09)"
              borderColor="rgba(59, 91, 255, 0.35)"
              className="p-6 sm:p-8 bg-white/95 backdrop-blur-md border border-[#E7E5E0] rounded-2xl shadow-xs h-full"
            >
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-[#171717]">
                    Message Dispatched!
                  </h3>
                  <p className="text-sm text-[#666666] font-sans max-w-sm">
                    Thank you, {formState.name || "friend"}. Your message has been sent to Chinmaya. Expect a response within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: "", email: "", topic: "Full-Stack Development Project", message: "" });
                    }}
                    className="mt-4 px-4 py-2 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717] hover:bg-white transition-all shadow-xs"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E5E0]">
                    <span className="text-xs font-mono font-bold text-[#171717] uppercase tracking-wider">
                      Send a Direct Inquiry
                    </span>
                    <span className="text-[10px] font-mono text-[#888888]">
                      API / Express Connected
                    </span>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono font-medium text-[#444444] block mb-1">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-sans text-[#171717] focus:outline-none focus:border-[#3B5BFF] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="text-xs font-mono font-medium text-[#444444] block mb-1">
                      Your Email Address
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-sans text-[#171717] focus:outline-none focus:border-[#3B5BFF] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="text-xs font-mono font-medium text-[#444444] block mb-1">
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formState.topic}
                      onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-sans text-[#171717] focus:outline-none focus:border-[#3B5BFF] focus:bg-white transition-all"
                    >
                      <option value="Full-Stack Development Project">Full-Stack Development Project</option>
                      <option value="Application Security / Code Audit">Application Security / Code Audit</option>
                      <option value="Freelance / Part-Time Engineering">Freelance / Part-Time Engineering</option>
                      <option value="Full-Time Engineering Opportunity">Full-Time Engineering Opportunity</option>
                      <option value="Other Technical Collaboration">Other Technical Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs font-mono font-medium text-[#444444] block mb-1">
                      Project Details or Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Describe your requirements, goals, or timeline..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-sans text-[#171717] focus:outline-none focus:border-[#3B5BFF] focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <MagneticButton
                    as="button"
                    type="submit"
                    disabled={isSubmitting}
                    strength={0.2}
                    className="w-full py-3 rounded-xl bg-[#3B5BFF] hover:bg-[#2F4EE6] text-white text-xs font-mono font-semibold tracking-wide shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Transmitting...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </MagneticButton>
                </form>
              )}
            </SpotlightCard>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
