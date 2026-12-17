"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Github, Linkedin, Mail, Pause, Play } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import MagneticButton from "./ui/MagneticButton";
import { useAmbientMotion } from "./AmbientMotionContext";

export default function Footer({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const [time, setTime] = useState("");
  const { isPaused, togglePause } = useAmbientMotion();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="bg-[#FAF9F6] border-t border-[#E7E5E0] py-14 text-[#555555] relative z-30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-[#E7E5E0]">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#E7E5E0] shadow-xs flex-shrink-0 bg-white p-0.5">
                <img
                  src="/chinmaya-kumar-mishra-avatar.webp"
                  srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                  sizes="28px"
                  width={28}
                  height={28}
                  alt="Chinmaya Kumar Mishra"
                  className="w-full h-full object-cover object-top rounded-md"
                />
              </div>
              <span className="font-sans font-bold text-base text-[#171717] tracking-tight">
                {info.name}
              </span>
              <span className="text-[#D5D3CC] font-mono" aria-hidden="true">/</span>
              <span className="text-[#444444] text-xs font-mono font-semibold">
                Full-Stack Developer &amp; AppSec
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed">
              Full-Stack Developer building web applications, backend APIs, and practical application security tools. Based in Bhubaneswar, Odisha, India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <a href="/#about" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">About</a>
            <a href="/#projects" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Work</a>
            <a href="/#architecture" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Architecture</a>
            <a href="/#experience" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Experience</a>
            <a href="/services" className="min-h-[44px] flex items-center px-1 text-[#2548D9] font-semibold hover:underline transition-colors">Services</a>
            <a href="/blogs" className="min-h-[44px] flex items-center px-1 text-[#2548D9] font-semibold hover:underline transition-colors">Blog</a>
            <a href="/security" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Security</a>
            <a href="/privacy" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Privacy</a>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("openCookieConsent"));
                }
              }}
              className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors"
            >
              Cookies
            </button>
            <a href="/#contact" className="min-h-[44px] flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Contact</a>

            <div className="h-4 w-px bg-[#E7E5E0] hidden sm:block" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <MagneticButton
                as="a"
                href={info.links.github}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.25}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#555555] hover:text-[#171717] rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github aria-hidden="true" className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={info.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.25}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#555555] hover:text-[#2548D9] rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin aria-hidden="true" className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={info.links.email}
                strength={0.25}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#555555] hover:text-[#2548D9] rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="Email"
                aria-label="Email Chinmaya"
              >
                <Mail aria-hidden="true" className="w-4 h-4" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={togglePause}
              aria-pressed={isPaused}
              aria-label={isPaused ? "Play ambient background motion" : "Pause ambient background motion"}
              title={isPaused ? "Play ambient background motion" : "Pause ambient background motion"}
              className="min-h-[44px] px-3 rounded-lg bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 text-[#555555] hover:text-[#2548D9] transition-colors flex items-center gap-1.5 text-xs font-mono shadow-xs"
            >
              {isPaused ? (
                <Play aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
              ) : (
                <Pause aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
              )}
              <span>{isPaused ? "Play Motion" : "Pause Motion"}</span>
            </button>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              strength={0.25}
              className="flex min-h-[44px] px-3 rounded-lg bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 text-[#555555] hover:text-[#2548D9] transition-colors items-center gap-1.5 text-xs font-mono uppercase shadow-xs"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
            </MagneticButton>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#5C5B56]">
          <div className="flex items-center gap-3">
            <span className="text-[#333333] font-medium">Bhubaneswar, IN</span>
            <span aria-hidden="true">•</span>
            <span>IST: {time || "UTC+5:30"}</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Chinmaya Kumar Mishra.
          </div>
        </div>
      </div>
    </footer>
  );
}
