"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  AlertCircle,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import EmailVerificationGate from "./EmailVerificationGate";
import { useSectionTransition } from "@/lib/gsap";
import { sendContactMessage } from "@/lib/api";
import { useToast } from "./ToastContext";
import {
  saveClientAccessSession,
  readClientAccessSession,
  clearClientAccessSession,
  formatRemainingTime,
} from "@/lib/accessSessionClient";

const TOPICS = [
  "Web Application Development",
  "Application Security Assessment",
  "API Penetration Testing",
  "AI & LLM Security Review",
  "Application Security / Code Audit",
  "Full-Time Role / Technical Collaboration",
  "Security Disclosure / Privacy Inquiry",
];

export default function Contact({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const sectionRef = useRef(null);

  useSectionTransition(sectionRef, { isLast: true });

  const [copyStatus, setCopyStatus] = useState("idle");
  const [showGate, setShowGate] = useState(false);
  const [unlockedContact, setUnlockedContact] = useState(null);
  const [verifiedEmailMasked, setVerifiedEmailMasked] = useState(null);
  const [sessionExpiresAt, setSessionExpiresAt] = useState(null);
  const [remainingText, setRemainingText] = useState("05:00");

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    topic: TOPICS[0],
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const { toast } = useToast();

  const fetchProtectedContacts = useCallback(async (forceCheck = false) => {
    const localSession = readClientAccessSession();
    if (!forceCheck && !localSession?.authenticated) {
      setUnlockedContact(null);
      setVerifiedEmailMasked(null);
      setSessionExpiresAt(null);
      return;
    }

    try {
      const res = await fetch("/api/contact/reveal", { cache: "no-store" });
      if (!res.ok) {
        clearClientAccessSession();
        setUnlockedContact(null);
        setVerifiedEmailMasked(null);
        setSessionExpiresAt(null);
        return;
      }
      const data = await res.json();
      if (data?.authenticated && data?.contact) {
        if (data.expiresAt) {
          saveClientAccessSession({
            expiresAt: data.expiresAt,
            emailMasked: data.emailMasked,
          });
          setSessionExpiresAt(data.expiresAt);
          setRemainingText(formatRemainingTime(data.expiresAt));
        }
        setUnlockedContact(data.contact);
        setVerifiedEmailMasked(data.emailMasked || null);
        setShowGate(false);
      }
    } catch {
      setUnlockedContact(null);
      setSessionExpiresAt(null);
    }
  }, []);

  useEffect(() => {
    fetchProtectedContacts(false);
    const handleSessionUpdate = (e) => {
      if (e?.detail?.revoked || e?.detail?.expired) {
        setUnlockedContact(null);
        setVerifiedEmailMasked(null);
        setSessionExpiresAt(null);
      } else {
        fetchProtectedContacts(true);
      }
    };
    window.addEventListener("accessSessionUpdated", handleSessionUpdate);
    return () => window.removeEventListener("accessSessionUpdated", handleSessionUpdate);
  }, [fetchProtectedContacts]);

  useEffect(() => {
    if (!unlockedContact || !sessionExpiresAt) return;
    setRemainingText(formatRemainingTime(sessionExpiresAt));

    const timer = window.setInterval(async () => {
      if (Date.now() >= sessionExpiresAt) {
        window.clearInterval(timer);
        clearClientAccessSession();
        try {
          await fetch("/api/resume/session", { method: "DELETE" });
        } catch {
          // Ignore network errors
        }
        setUnlockedContact(null);
        setVerifiedEmailMasked(null);
        setSessionExpiresAt(null);
        window.dispatchEvent(new CustomEvent("accessSessionUpdated", { detail: { expired: true } }));
      } else {
        setRemainingText(formatRemainingTime(sessionExpiresAt));
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [unlockedContact, sessionExpiresAt]);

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
    if (!unlockedContact?.email) return;
    try {
      await navigator.clipboard.writeText(unlockedContact.email);
      setCopyStatus("copied");
      toast.success("Email address copied to clipboard.", "Copied");
      window.setTimeout(() => setCopyStatus("idle"), 2500);
    } catch {
      setCopyStatus("error");
      toast.error("Unable to access clipboard.", "Copy Failed");
      window.setTimeout(() => setCopyStatus("idle"), 3500);
    }
  };

  const handleLockContact = async () => {
    clearClientAccessSession();
    try {
      await fetch("/api/resume/session", { method: "DELETE" });
    } catch {
      // Ignore network errors
    }
    setUnlockedContact(null);
    setVerifiedEmailMasked(null);
    setSessionExpiresAt(null);
    toast.info("Verified contact session locked.", "Session Locked");
    window.dispatchEvent(new CustomEvent("accessSessionUpdated", { detail: { revoked: true } }));
  };

  const validateContactFields = () => {
    const errors = {};
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      errors.name = "Please enter your name (2 to 100 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 5 || trimmedMessage.length > 2500) {
      errors.message = "Please provide a message between 5 and 2,500 characters.";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    const errors = validateContactFields();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstErr = errors.message || errors.email || errors.name;
      setFormError(firstErr);
      toast.error(firstErr, "Check Form Input");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    try {
      const res = await sendContactMessage(formState);
      if (res.success) {
        setIsSubmitted(true);
        toast.success("Your message was received. I will get back to you shortly.", "Message Sent");
      } else {
        const msg =
          res.error || "Unable to submit message right now. Please try again shortly.";
        setFormError(msg);
        toast.error(msg, "Message Not Sent");
      }
    } catch {
      const msg = "Network error. Please retry shortly.";
      setFormError(msg);
      toast.error(msg, "Connection Error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-14 sm:py-16 md:py-20 relative z-20 border-t border-zinc-800 bg-[#050505]/75 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-7 sm:mb-8">
          <EditorialHeading
            as="h2"
            text="Get in Touch"
            highlightWord="Touch"
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.06] font-display"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div data-gsap-item className="lg:col-span-5 flex flex-col justify-between">
            <SpotlightCard className="p-5 sm:p-6 bg-[#0B0B0D]/95 backdrop-blur-sm border border-zinc-800 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3.5 mb-5 border-b border-zinc-800">
                  <span className="font-terminal text-[11px] text-white uppercase tracking-[0.1em] flex items-center gap-1.5">
                    {unlockedContact ? (
                      <>
                        <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                        <span>Verified Contact</span>
                      </>
                    ) : (
                      <>
                        <Lock aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                        <span>Protected Contact</span>
                      </>
                    )}
                  </span>
                  {unlockedContact ? (
                    <button
                      type="button"
                      onClick={handleLockContact}
                      className="text-[11px] font-terminal text-zinc-400 hover:text-white transition-colors"
                    >
                      Lock Session
                    </button>
                  ) : (
                    <span className="text-[11px] font-terminal text-zinc-400">
                      OTP Gated
                    </span>
                  )}
                </div>

                {!unlockedContact ? (
                  <div className="mb-6 space-y-4">
                    {!showGate ? (
                      <>
                        <div>
                          <p className="text-sm font-sans text-zinc-300 leading-relaxed mb-3">
                            Direct email, WhatsApp, and phone details are hidden from public crawlers. Verify your email to reveal them.
                          </p>
                          <span className="text-xs font-terminal text-zinc-400 flex items-center gap-1.5">
                            <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>Bhubaneswar, Odisha, India</span>
                          </span>
                        </div>

                        <MagneticButton
                          as="button"
                          type="button"
                          onClick={() => setShowGate(true)}
                          strength={0.15}
                          className="w-full min-h-[44px] px-4 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-array uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                          <Lock aria-hidden="true" className="w-3.5 h-3.5" />
                          <span>Verify Email to Unlock Contacts</span>
                        </MagneticButton>
                      </>
                    ) : (
                      <div className="space-y-3">
                        <EmailVerificationGate
                          compact
                          purpose="contact"
                          title="Unlock Direct Channels"
                          description="Verify your email to view direct email, WhatsApp, and phone number."
                          onVerified={fetchProtectedContacts}
                        />
                        <button
                          type="button"
                          onClick={() => setShowGate(false)}
                          className="text-[11px] font-terminal text-zinc-400 hover:text-white transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mb-6 space-y-4">
                    <div className="px-3 py-1.5 rounded-[2px] bg-[#050505] border border-zinc-800 text-[11px] font-terminal text-zinc-300 flex items-center justify-between gap-2">
                      <span>Unlocked for {verifiedEmailMasked || "verified visitor"}</span>
                      <span className="text-white">{remainingText}</span>
                    </div>

                    {unlockedContact.email ? (
                      <div>
                        <span className="text-[11px] font-terminal uppercase text-zinc-500 block mb-1">
                          Direct Email
                        </span>
                        <span className="text-sm sm:text-base font-bold font-mono text-white break-all select-all block">
                          {unlockedContact.email}
                        </span>
                      </div>
                    ) : null}

                    {unlockedContact.phone ? (
                      <div>
                        <span className="text-[11px] font-terminal uppercase text-zinc-500 block mb-1">
                          Phone / WhatsApp
                        </span>
                        <span className="text-sm font-mono text-zinc-200 select-all block">
                          {unlockedContact.phone}
                        </span>
                      </div>
                    ) : null}

                    {!unlockedContact.email && !unlockedContact.whatsappUrl && !unlockedContact.phone && (
                      <p className="text-xs font-terminal text-zinc-400">
                        Direct contact channels are configured on deployment via environment variables. Use the contact form to reach me immediately.
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      {unlockedContact.email && (
                        <>
                          <MagneticButton
                            as="button"
                            type="button"
                            onClick={handleCopyEmail}
                            strength={0.15}
                            className="flex min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[#050505] border border-zinc-700 hover:bg-white hover:text-[#050505] hover:border-white text-[11px] font-mono uppercase tracking-wider font-semibold text-white transition-colors items-center gap-2"
                          >
                            {copyStatus === "copied" ? (
                              <>
                                <Check aria-hidden="true" className="w-3.5 h-3.5" />
                                <span>Copied</span>
                              </>
                            ) : copyStatus === "error" ? (
                              <>
                                <AlertCircle aria-hidden="true" className="w-3.5 h-3.5" />
                                <span>Failed</span>
                              </>
                            ) : (
                              <>
                                <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </MagneticButton>

                          <MagneticButton
                            as="a"
                            href={`mailto:${unlockedContact.email}`}
                            strength={0.15}
                            className="flex min-h-[42px] px-3.5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-[11px] font-mono uppercase tracking-wider font-bold transition-colors items-center gap-2"
                          >
                            <Mail aria-hidden="true" className="w-3.5 h-3.5" />
                            <span>Email</span>
                          </MagneticButton>
                        </>
                      )}

                      {unlockedContact.whatsappUrl && (
                        <MagneticButton
                          as="a"
                          href={unlockedContact.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          strength={0.15}
                          className="flex min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 hover:border-white text-[11px] font-mono uppercase tracking-wider font-medium text-zinc-300 hover:text-white transition-colors items-center gap-2"
                        >
                          <Phone aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                          <span>WhatsApp</span>
                        </MagneticButton>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-zinc-800">
                <a
                  href={info.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  <Github aria-hidden="true" className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-zinc-700" aria-hidden="true">/</span>
                <a
                  href={info.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  <Linkedin aria-hidden="true" className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="sr-only" role="status" aria-live="polite">
                {copyStatus === "copied"
                  ? "Email copied to clipboard."
                  : copyStatus === "error"
                    ? "Clipboard access failed."
                    : ""}
              </div>
            </SpotlightCard>
          </div>

          <div data-gsap-item className="lg:col-span-7">
            <SpotlightCard className="p-5 sm:p-6 bg-[#0B0B0D]/95 backdrop-blur-sm border border-zinc-800 h-full">
              {isSubmitted ? (
                <div role="status" aria-live="polite" className="py-10 flex flex-col items-center justify-center text-center space-y-3">
                  <CheckCircle2 aria-hidden="true" className="w-8 h-8 text-white" />
                  <h3 className="text-xl font-semibold font-array tracking-wide text-white">
                    Message Received
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: "", email: "", topic: TOPICS[0], message: "", website: "" });
                    }}
                    className="mt-2 min-h-[40px] px-4 py-2 rounded-[2px] bg-[#050505] border border-zinc-700 text-xs font-mono uppercase tracking-wider text-white hover:bg-white hover:text-[#050505] transition-colors"
                  >
                    New Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState.website}
                    onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="contact-name" className="text-[11px] font-terminal uppercase tracking-wider text-zinc-300 block mb-1">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        type="text"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState({ ...formState, name: e.target.value });
                          if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: "" }));
                        }}
                        placeholder="Your name"
                        className={`w-full min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[#020203] border text-sm font-sans text-white placeholder-zinc-600 focus:border-white transition-colors ${
                          fieldErrors.name ? "border-red-500/80" : "border-zinc-800"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-[11px] text-red-400 font-sans">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="text-[11px] font-terminal uppercase tracking-wider text-zinc-300 block mb-1">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        required
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({ ...formState, email: e.target.value });
                          if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
                        }}
                        placeholder="you@company.com"
                        className={`w-full min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[#020203] border text-sm font-sans text-white placeholder-zinc-600 focus:border-white transition-colors ${
                          fieldErrors.email ? "border-red-500/80" : "border-zinc-800"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-[11px] text-red-400 font-sans">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="text-[11px] font-terminal uppercase tracking-wider text-zinc-300 block mb-1">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={formState.topic}
                      onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[#020203] border border-zinc-800 text-sm font-sans text-white focus:border-white transition-colors"
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label htmlFor="contact-message" className="text-[11px] font-terminal uppercase tracking-wider text-zinc-300">
                        Message
                      </label>
                      <span
                        className={`text-[10px] font-terminal tabular-nums ${
                          formState.message.trim().length > 0 && formState.message.trim().length < 5
                            ? "text-amber-400"
                            : "text-zinc-500"
                        }`}
                      >
                        {formState.message.trim().length} / 2,500
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={5}
                      maxLength={2500}
                      rows={4}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState({ ...formState, message: e.target.value });
                        if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: "" }));
                        if (formError) setFormError(null);
                      }}
                      placeholder="How can I help? (min 5 characters)"
                      className={`w-full px-3.5 py-2.5 rounded-[2px] bg-[#020203] border text-sm font-sans text-white placeholder-zinc-600 focus:border-white transition-colors resize-none ${
                        fieldErrors.message ? "border-red-500/80" : "border-zinc-800"
                      }`}
                    />
                    {fieldErrors.message ? (
                      <p role="alert" className="mt-1.5 text-xs text-red-400 font-sans flex items-center gap-1.5">
                        <AlertCircle aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                        <span>{fieldErrors.message}</span>
                      </p>
                    ) : (
                      <p className="mt-1 text-[11px] font-sans text-zinc-500">
                        Minimum 5 characters required.
                      </p>
                    )}
                  </div>

                  {formError && (
                    <div role="alert" className="p-3 bg-[#050505] border border-red-500/60 text-xs text-white font-sans flex items-start gap-2">
                      <AlertCircle aria-hidden="true" className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <MagneticButton
                    as="button"
                    type="submit"
                    disabled={isSubmitting}
                    strength={0.15}
                    className="w-full min-h-[44px] py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-sm font-array uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send aria-hidden="true" className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </MagneticButton>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
