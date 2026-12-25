"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Mail,
  User,
  Building2,
  Phone,
  RotateCcw,
} from "lucide-react";
import { buttonMotionProps } from "@/lib/motion";
import SectionDivider from "../SectionDivider";
import EditorialHeading from "../EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";
import { useToast } from "../ToastContext";

export default function ServicesInquiryForm({ selectedService, onServiceChange }) {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef, { isLast: true });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: selectedService || "Web Application Development",
    budget: "",
    timeline: "",
    description: "",
    consent: false,
    website: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const { toast } = useToast();

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "service" && onServiceChange) {
      onServiceChange(value);
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const validateClient = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.service) {
      errors.service = "Please select a service category.";
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errors.description = "Please describe your scope (at least 10 characters).";
    }
    if (!formData.consent) {
      errors.consent = "You must agree to the Privacy Policy.";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstErr = Object.values(errors)[0];
      setErrorMessage(firstErr);
      toast.error(firstErr, "Check Required Fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          description: formData.description.trim(),
          consent: formData.consent,
          website: formData.website,
        }),
      });

      const data = await res.json();
      setIsSubmitting(false);

      if (!res.ok || !data.success) {
        const msg = data.error || "Unable to send inquiry. Please try again.";
        setErrorMessage(msg);
        toast.error(msg, "Inquiry Failed");
        return;
      }

      setIsSuccess(true);
      toast.success("Project inquiry received. I will review and respond within 24h.", "Inquiry Sent");
    } catch {
      setIsSubmitting(false);
      const msg = "Network error. Please try again.";
      setErrorMessage(msg);
      toast.error(msg, "Connection Error");
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "Web Application Development",
      budget: "",
      timeline: "",
      description: "",
      consent: false,
      website: "",
    });
    setFieldErrors({});
    setErrorMessage("");
    setIsSuccess(false);
  };

  return (
    <section
      ref={sectionRef}
      id="inquiry"
      className="py-14 sm:py-16 md:py-20 relative border-t border-zinc-800 bg-[#08080A]/76 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8">
          <EditorialHeading
            as="h2"
            text="Start an Inquiry"
            highlightWord="Inquiry"
            className="heading-optical text-2xl sm:text-4xl font-semibold text-white tracking-wide leading-[1.08] font-array"
          />
        </div>

        <div className="max-w-3xl">
          <div
            data-gsap-item
            className="rounded-[2px] bg-[#0B0B0D]/95 backdrop-blur-sm border border-zinc-800 p-5 sm:p-8 relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800 text-xs font-terminal">
              <div className="flex items-center gap-2 text-white font-semibold">
                <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                <span>PROJECT &amp; SECURITY INQUIRY</span>
              </div>
              <span className="text-zinc-400 hidden sm:inline">Reply &lt; 24h</span>
            </div>

            {errorMessage && (
              <div className="p-4 rounded-[2px] bg-zinc-900 border border-zinc-700 text-xs sm:text-sm text-white font-sans flex items-start gap-3 mb-6">
                <AlertCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block font-mono">Submission Error</span>
                  <span className="text-zinc-300">{errorMessage}</span>
                </div>
              </div>
            )}

            {isSuccess ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-12 h-12 rounded-[2px] bg-zinc-900 border border-zinc-700 text-white mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <h3 className="text-2xl font-semibold text-white font-array tracking-wide">
                  Inquiry Received
                </h3>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[42px] px-5 py-2 rounded-[2px] bg-zinc-900 border border-zinc-700 hover:border-white text-white text-xs font-mono font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>New Inquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this field blank</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                      Name <span className="text-white">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="inquiry-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full min-h-[42px] px-4 py-2 pl-10 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white placeholder-zinc-600 transition-colors"
                      />
                      <User aria-hidden="true" className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                    {fieldErrors.name && (
                      <p className="text-[11px] text-white font-terminal mt-1">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-email" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                      Email <span className="text-white">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="inquiry-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full min-h-[42px] px-4 py-2 pl-10 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white placeholder-zinc-600 transition-colors"
                      />
                      <Mail aria-hidden="true" className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                    {fieldErrors.email && (
                      <p className="text-[11px] text-white font-terminal mt-1">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-phone" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                      Phone <span className="text-[10px] text-zinc-500 font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        id="inquiry-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        maxLength={30}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full min-h-[42px] px-4 py-2 pl-10 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white placeholder-zinc-600 transition-colors"
                      />
                      <Phone aria-hidden="true" className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-company" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                      Organization <span className="text-[10px] text-zinc-500 font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        id="inquiry-company"
                        type="text"
                        name="company"
                        autoComplete="organization"
                        maxLength={100}
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company or team"
                        className="w-full min-h-[42px] px-4 py-2 pl-10 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white placeholder-zinc-600 transition-colors"
                      />
                      <Building2 aria-hidden="true" className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-service" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                    Service <span className="text-white">*</span>
                  </label>
                  <select
                    id="inquiry-service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full min-h-[42px] px-4 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white transition-colors"
                  >
                    <option value="Web Application Development">Web &amp; Application Development</option>
                    <option value="Application Security Assessment">Application Security</option>
                    <option value="API Penetration Testing">Penetration Testing</option>
                    <option value="Secure Code Review">AI Application Security</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-budget" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                      Budget
                    </label>
                    <select
                      id="inquiry-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full min-h-[42px] px-4 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white transition-colors"
                    >
                      <option value="">Select range...</option>
                      <option value="Below ₹10,000">Below ₹10,000</option>
                      <option value="₹10,000–₹25,000">₹10,000–₹25,000</option>
                      <option value="₹25,000–₹50,000">₹25,000–₹50,000</option>
                      <option value="₹50,000–₹1,00,000">₹50,000–₹1,00,000</option>
                      <option value="₹1,00,000+">₹1,00,000+</option>
                      <option value="Not decided yet">Not decided yet</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-timeline" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold mb-1.5">
                      Timeline
                    </label>
                    <select
                      id="inquiry-timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full min-h-[42px] px-4 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white transition-colors"
                    >
                      <option value="">Select timeline...</option>
                      <option value="ASAP">ASAP</option>
                      <option value="Within 2 weeks">Within 2 weeks</option>
                      <option value="Within 1 month">Within 1 month</option>
                      <option value="1–3 months">1–3 months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="inquiry-description" className="block text-xs font-terminal uppercase tracking-wider text-zinc-300 font-semibold">
                      Scope <span className="text-white">*</span>
                    </label>
                    <span className="text-[11px] font-terminal text-zinc-500">
                      {formData.description.length} / 3000
                    </span>
                  </div>
                  <textarea
                    id="inquiry-description"
                    name="description"
                    required
                    rows={4}
                    maxLength={3000}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Briefly describe your application, scope, or goals..."
                    className="w-full p-3.5 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-xs sm:text-sm text-white placeholder-zinc-600 transition-colors leading-relaxed"
                  />
                  {fieldErrors.description && (
                    <p className="text-[11px] text-white font-terminal mt-1">{fieldErrors.description}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 rounded-[2px] border-zinc-700 bg-[#050505] text-white focus:ring-white cursor-pointer"
                    />
                    <span className="text-xs text-zinc-400 font-sans leading-relaxed group-hover:text-white transition-colors">
                      I acknowledge the{" "}
                      <Link href="/privacy" className="text-white underline">
                        Privacy Policy
                      </Link>
                      . <span className="text-white">*</span>
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p className="text-[11px] text-white font-terminal mt-1 pl-7">{fieldErrors.consent}</p>
                  )}
                </div>

                <div className="pt-2">
                  <motion.button
                    {...buttonMotionProps}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[44px] py-3 px-6 rounded-[2px] bg-white hover:bg-zinc-200 disabled:opacity-60 text-[#050505] font-array uppercase text-xs sm:text-sm font-semibold tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send aria-hidden="true" className="w-4 h-4" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
