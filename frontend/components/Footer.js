"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail, Sparkles, Heart } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import MagneticButton from "./ui/MagneticButton";

export default function Footer() {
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
    <footer className="bg-[#FAF9F6]/85 backdrop-blur-md border-t border-[#E7E5E0] py-14 text-[#666666] relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Top Footer Grid */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-[#E7E5E0]">
          
          {/* Brand & Identity */}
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
                {personalInfo.name}
              </span>
              <span className="text-[#D5D3CC] font-mono">/</span>
              <span className="text-[#3B5BFF] text-xs font-mono font-semibold">
                FULL-STACK &amp; APPSEC
              </span>
            </div>
            <p className="text-xs text-[#666666] font-sans leading-relaxed">
              Engineering high-resilience web applications, AST vulnerability tooling, and scalable full-stack products. Based in Odisha, India.
            </p>
          </div>

          {/* Nav Jumps & Socials */}
          <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
            <a href="/#about" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">About</a>
            <a href="/#expertise" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">Expertise</a>
            <a href="/#terminal" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">Terminal</a>
            <a href="/#services" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">Services</a>
            <a href="/#projects" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">Work</a>
            <a href="/#experience" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">Experience</a>
            <a href="/blogs" className="text-[#3B5BFF] font-semibold hover:underline transition-colors">Blog</a>
            <a href="/#contact" className="text-[#555555] hover:text-[#3B5BFF] transition-colors">Contact</a>

            <div className="h-4 w-px bg-[#E7E5E0] hidden sm:block" />

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <MagneticButton
                as="a"
                href={personalInfo.links.github}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.25}
                className="text-[#666666] hover:text-[#171717] p-2 rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github className="w-3.5 h-3.5" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={personalInfo.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.25}
                className="text-[#666666] hover:text-[#3B5BFF] p-2 rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={personalInfo.links.email}
                strength={0.25}
                className="text-[#666666] hover:text-[#3B5BFF] p-2 rounded-lg bg-white border border-[#E7E5E0] shadow-xs"
                title="Email"
                aria-label="Email Chinmaya"
              >
                <Mail className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>

            {/* Back to top */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              strength={0.25}
              className="p-2 rounded-lg bg-white border border-[#E7E5E0] hover:border-[#3B5BFF]/40 text-[#666666] hover:text-[#3B5BFF] transition-colors flex items-center gap-1.5 text-xs font-mono shadow-xs"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#3B5BFF]" />
            </MagneticButton>
          </div>

        </div>

        {/* Bottom Bar: Live Time, System Status, Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#888888]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#444444] font-medium">All systems normal</span>
            </span>
            <span>•</span>
            <span>Odisha, IN: {time || "IST"}</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Chinmaya Kumar Mishra. Crafted with precision.
          </div>
        </div>

      </div>
    </footer>
  );
}
