"use client";

import { useState, useEffect } from "react";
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
  Phone,
  AlertCircle,
} from "lucide-react";
import { personalInfo, servicesCta } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import { fadeInUp, defaultViewport } from "@/lib/motion";
import { sendContactMessage } from "@/lib/api";

const TOPICS = [
  "Full-Stack Development Project",
  "Application Development & Fixes",
  "Application Security / Code Audit",
  "AI & LLM Security Review",
  "Full-Time Role / Technical Collaboration",
];

export default function Contact({
  personalInfo: propPersonalInfo,
  servicesCta: propServicesCta,
}) {
  const info = propPersonalInfo || personalInfo;
  const cta = propServicesCta || servicesCta;

  const [copyStatus, setCopyStatus] = useState("idle"); // "idle" | "copied" | "error"
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    topic: TOPICS[0],
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    const applyTopic = (topic) => {
      if (topic && TOPICS.includes(topic)) {
        setFormState((prev) => ({ ...prev, topic }));
        setIsSubmitted(false);
      }
    };

    const params = new URLSearchParams(window.location.search);
    applyTopic(params.get("topic"));

    const handleTopicEvent = (e) => {
      applyTopic(e.detail);
      const nameInput = document.getElementById("contact-name");
      if (nameInput) nameInput.focus();
    };

    window.addEventListener("selectContactTopic", handleTopicEvent);
    return () => window.removeEventListener("selectContactTopic", handleTopicEvent);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 2500);
    } catch {
      setCopyStatus("error");
      window.setTimeout(() => setCopyStatus("idle"), 3500);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);
    try {
      const res = await sendContactMessage(formState);
      if (res.success) {
        setIsSubmitted(true);
      } else {
        setFormError(
          res.error ||
            "Unable to deliver your message through the web form right now. Use direct email or WhatsApp below."
        );
      }
    } catch {
      setFormError(
        "Network error while sending your message. Your draft is preserved—please try again or email directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fallbackMailto = `mailto:${info.email}?subject=${encodeURIComponent(
    `[${formState.topic}] Inquiry from ${formState.name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(formState.message || "")}`;

  return (
    <section id="contact" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <h2 className="heading-optical text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tracking-tight mb-3.5 font-sans">
            {info.contactHeading}
          </h2>

          <p className="text-[#555555] text-base sm:text-lg leading-relaxed font-sans max-w-[68ch]">
            {info.contactDescription}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
            className="flex flex-col justify-between space-y-6"
          >
            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.09)"
              borderColor="rgba(54, 92, 245, 0.35)"
              className="p-6 sm:p-8 bg-white border border-[#E7E5E0] rounded-2xl shadow-xs"
            >
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E7E5E0]">
                <div className="flex items-center gap-2 text-[#171717] font-mono text-xs font-bold uppercase tracking-wider">
                  <Mail aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                  <span>Direct Inbox</span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <Clock aria-hidden="true" className="w-3 h-3 text-emerald-700" />
                  &lt; 24h Response
                </span>
              </div>

              <div className="mb-6">
                <span className="text-xs font-mono text-[#5C5B56] block mb-1">Email Address</span>
                <span className="text-lg sm:text-xl font-bold font-mono text-[#171717] break-all select-all">
                  {info.email}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  as="button"
                  type="button"
                  onClick={handleCopyEmail}
                  strength={0.2}
                  className="flex min-h-[44px] px-4 py-2.5 rounded-lg bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 text-xs font-mono font-semibold text-[#171717] transition-colors shadow-xs items-center gap-2"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <Check aria-hidden="true" className="w-4 h-4 text-emerald-700" />
                      <span className="text-emerald-800">Copied to Clipboard</span>
                    </>
                  ) : copyStatus === "error" ? (
                    <>
                      <AlertCircle aria-hidden="true" className="w-4 h-4 text-rose-700" />
                      <span className="text-rose-700">Copy failed — use Send Mail</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={info.links.email}
                  strength={0.2}
                  className="flex min-h-[44px] px-4 py-2.5 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-semibold transition-colors shadow-xs items-center gap-2"
                >
                  <Mail aria-hidden="true" className="w-4 h-4" />
                  <span>Send Mail</span>
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={cta.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.2}
                  className="flex min-h-[44px] px-4 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] hover:bg-white text-xs font-mono font-medium text-[#171717] transition-colors shadow-xs items-center gap-2"
                >
                  <Phone aria-hidden="true" className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp</span>
                </MagneticButton>
              </div>

              <div className="sr-only" role="status" aria-live="polite">
                {copyStatus === "copied"
                  ? `Email ${info.email} copied to clipboard.`
                  : copyStatus === "error"
                    ? "Clipboard access failed. Use the Send Mail link instead."
                    : ""}
              </div>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.08)"
              borderColor="rgba(54, 92, 245, 0.25)"
              className="p-6 sm:p-7 bg-white border border-[#E7E5E0] rounded-2xl shadow-xs"
            >
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717] uppercase tracking-wider mb-2">
                <MapPin aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                <span>Location &amp; Collaboration</span>
              </div>
              <p className="text-sm text-[#555555] font-sans leading-relaxed mb-4">
                Based in <span className="font-semibold text-[#171717]">Bhubaneswar, Odisha, India (IST / UTC+5:30)</span>. Open to full-time Full-Stack Developer, Application Security, and AI Security roles, freelance development projects, and technical collaborations.
              </p>

              <div className="flex items-center gap-4 pt-3 border-t border-[#E7E5E0]">
                <a
                  href={info.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center gap-1.5 text-xs font-mono text-[#555555] hover:text-[#171717] transition-colors"
                >
                  <Github aria-hidden="true" className="w-3 h-3" />
                  <span>GitHub</span>
                </a>
                <span className="text-[#D5D3CC]" aria-hidden="true">•</span>
                <a
                  href={info.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center gap-1.5 text-xs font-mono text-[#555555] hover:text-[#2548D9] transition-colors"
                >
                  <Linkedin aria-hidden="true" className="w-3 h-3" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={fadeInUp}
          >
            <SpotlightCard
              spotlightColor="rgba(54, 92, 245, 0.09)"
              borderColor="rgba(54, 92, 245, 0.35)"
              className="p-6 sm:p-8 bg-white border border-[#E7E5E0] rounded-2xl shadow-xs h-full"
            >
              {isSubmitted ? (
                <div role="status" aria-live="polite" className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <CheckCircle2 aria-hidden="true" className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-[#171717]">
                    Message Received
                  </h3>
                  <p className="text-sm text-[#555555] font-sans max-w-sm">
                    Thank you, {formState.name || "friend"}. Your inquiry has been delivered. Expect a response within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: "", email: "", topic: TOPICS[0], message: "" });
                    }}
                    className="mt-4 min-h-[44px] px-4 py-2 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717] hover:bg-white transition-colors shadow-xs"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E7E5E0]">
                    <h3 className="text-xs font-mono font-bold text-[#171717] uppercase tracking-wider">
                      Send a Direct Inquiry
                    </h3>
                    <span className="text-xs font-mono text-[#5C5B56]">
                      Direct Inquiry · &lt; 24h Response
                    </span>
                  </div>

                  {formError && (
                    <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-sans space-y-2">
                      <p className="font-medium">{formError}</p>
                      <div className="flex flex-wrap items-center gap-3 font-mono">
                        <a href={fallbackMailto} className="underline font-semibold text-rose-900 hover:text-[#2548D9]">
                          Open in Email App
                        </a>
                        <a
                          href={cta.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-semibold text-rose-900 hover:text-[#2548D9]"
                        >
                          Message on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono font-medium text-[#333333] block mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#85837B] text-sm font-sans text-[#171717] placeholder-[#6B6A64] focus:border-[#2548D9] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="text-xs font-mono font-medium text-[#333333] block mb-1.5">
                      Your Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#85837B] text-sm font-sans text-[#171717] placeholder-[#6B6A64] focus:border-[#2548D9] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="text-xs font-mono font-medium text-[#333333] block mb-1.5">
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={formState.topic}
                      onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#85837B] text-sm font-sans text-[#171717] focus:border-[#2548D9] focus:bg-white transition-colors"
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs font-mono font-medium text-[#333333] block mb-1.5">
                      Project Details or Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Describe the role, scope, or technical challenge..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#85837B] text-sm font-sans text-[#171717] placeholder-[#6B6A64] focus:border-[#2548D9] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <MagneticButton
                    as="button"
                    type="submit"
                    disabled={isSubmitting}
                    strength={0.2}
                    className="w-full min-h-[44px] py-3 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-semibold tracking-wide shadow-md transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Sending Inquiry...</span>
                    ) : (
                      <>
                        <Send aria-hidden="true" className="w-3 h-3" />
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
