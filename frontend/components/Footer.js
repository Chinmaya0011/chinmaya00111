"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import MagneticButton from "./ui/MagneticButton";

export default function Footer({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const [time, setTime] = useState("");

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FAF9F6]/90 backdrop-blur-md border-t border-[#E7E5E0] py-14 text-[#555555] relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-[#E7E5E0]">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#E7E5E0] shadow-xs flex-shrink-0 bg-white p-0.5">
                <img
                  src="/chinmaya.png"
                  alt="Chinmaya Kumar Mishra"
                  className="w-full h-full object-cover object-top rounded-md"
                />
              </div>
              <span className="font-sans font-extrabold text-base text-[#171717] tracking-tight">
                {info.name}
              </span>
              <span className="text-[#D5D3CC] font-mono" aria-hidden="true">/</span>
              <span className="text-[#2548D9] text-xs font-mono font-semibold">
                AI APPSEC &amp; FULL-STACK
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#555555] font-sans leading-relaxed">
              Engineering resilient web applications, Semgrep AST workflows, and AI-assisted application security tooling. Based in Bhubaneswar, Odisha, India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <a href="/#about" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">About</a>
            <a href="/#projects" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Work</a>
            <a href="/#architecture" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Architecture</a>
            <a href="/#experience" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Experience</a>
            <a href="/services" className="min-h-[44px] inline-flex items-center px-1 text-[#2548D9] font-semibold hover:underline transition-colors">Services</a>
            <a href="/blogs" className="min-h-[44px] inline-flex items-center px-1 text-[#2548D9] font-semibold hover:underline transition-colors">Blog</a>
            <a href="/security" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Security</a>
            <a href="/privacy" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Privacy</a>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("openCookieConsent"));
                }
              }}
              className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors"
            >
              Cookies
            </button>
            <a href="/#contact" className="min-h-[44px] inline-flex items-center px-1 text-[#444444] hover:text-[#2548D9] transition-colors">Contact</a>

            <div className="h-4 w-px bg-[#E7E5E0] hidden sm:block" />

            <div className="flex items-center gap-2">
              <MagneticButton
                as="a"
                href={info.links.github}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.25}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#555555] hover:text-[#171717] rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={info.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.25}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#555555] hover:text-[#2548D9] rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={info.links.email}
                strength={0.25}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#555555] hover:text-[#2548D9] rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="Email"
                aria-label="Email Chinmaya"
              >
                <Mail className="w-4 h-4" />
              </MagneticButton>
            </div>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              strength={0.25}
              className="min-h-[44px] px-3 rounded-lg bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 text-[#555555] hover:text-[#2548D9] transition-colors flex items-center gap-1.5 text-xs font-mono shadow-xs"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#365CF5]" />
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
