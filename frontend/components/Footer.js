"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Github, Linkedin, Mail, Pause, Play } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import MagneticButton from "./ui/MagneticButton";
import { useAmbientMotion } from "./AmbientMotionContext";
import { usePortfolioTheme } from "./ThemeContext";
import { useToast } from "./ToastContext";

export default function Footer({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const [time, setTime] = useState("");
  const { isPaused, togglePause } = useAmbientMotion();
  const { toast } = useToast();
  const {
    themeId,
    themes,
    setTheme,
    fontSizeId,
    fontSizes,
    setFontSize,
  } = usePortfolioTheme();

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
    <footer className="bg-[#020203] border-t border-zinc-800 pt-10 pb-16 sm:py-12 text-zinc-400 relative z-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-8 h-8 rounded-[2px] overflow-hidden border border-zinc-700 flex-shrink-0 bg-[#0B0B0D] p-0.5">
                <img
                  src="/chinmaya-kumar-mishra-avatar.webp"
                  srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                  sizes="28px"
                  width={28}
                  height={28}
                  alt="Chinmaya Kumar Mishra"
                  className="w-full h-full object-cover object-top grayscale contrast-125"
                />
              </div>
              <span className="font-array font-semibold text-lg text-white tracking-wide">
                {info.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-sans text-zinc-400">
              Full-Stack Developer &amp; Application Security Engineer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-wider">
            <a href="/#projects" className="min-h-[40px] flex items-center text-zinc-300 hover:text-white transition-colors">Projects</a>
            <a href="/#expertise" className="min-h-[40px] flex items-center text-zinc-300 hover:text-white transition-colors">Expertise</a>
            <a href="/about" className="min-h-[40px] flex items-center text-white font-semibold hover:underline transition-colors">About</a>
            <a href="/blogs" className="min-h-[40px] flex items-center text-white font-semibold hover:underline transition-colors">Writing</a>
            <a href="/#experience" className="min-h-[40px] flex items-center text-zinc-300 hover:text-white transition-colors">Experience</a>
            <a href="/services" className="min-h-[40px] flex items-center text-white font-semibold hover:underline transition-colors">Services</a>
            <a href="/security" className="min-h-[40px] flex items-center text-zinc-300 hover:text-white transition-colors">Security</a>
            <a href="/privacy" className="min-h-[40px] flex items-center text-zinc-300 hover:text-white transition-colors">Privacy</a>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("openCookieConsent"));
                }
              }}
              className="min-h-[40px] flex items-center text-zinc-300 hover:text-white transition-colors uppercase"
            >
              Cookies
            </button>

            <div className="flex items-center gap-2">
              <MagneticButton
                as="a"
                href={info.links.github}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.15}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center text-zinc-400 hover:text-[#050505] hover:bg-white rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white"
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
                strength={0.15}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center text-zinc-400 hover:text-[#050505] hover:bg-white rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin aria-hidden="true" className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="/#contact"
                strength={0.15}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center text-zinc-400 hover:text-[#050505] hover:bg-white rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white"
                title="Verified Contact"
                aria-label="Contact Chinmaya"
              >
                <Mail aria-hidden="true" className="w-4 h-4" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => {
                togglePause();
                toast.info(
                  isPaused ? "Background animation resumed." : "Background animation paused.",
                  "Motion"
                );
              }}
              aria-pressed={isPaused}
              aria-label={isPaused ? "Play ambient background motion" : "Pause ambient background motion"}
              className="min-h-[40px] px-3 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 text-[11px] font-terminal uppercase"
            >
              {isPaused ? (
                <Play aria-hidden="true" className="w-3 h-3 text-white" />
              ) : (
                <Pause aria-hidden="true" className="w-3 h-3 text-white" />
              )}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              strength={0.15}
              className="flex min-h-[40px] px-3 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-zinc-300 hover:text-white transition-colors items-center gap-1.5 text-[11px] font-terminal uppercase"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp aria-hidden="true" className="w-3 h-3 text-white" />
            </MagneticButton>
          </div>
        </div>

        <div className="py-5 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div role="group" aria-label="Color theme switcher" className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-terminal uppercase tracking-wider text-zinc-500 mr-1">
              Theme
            </span>
            {themes.map((item) => {
              const active = item.id === themeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTheme(item.id);
                    toast.info(`Theme switched to ${item.label}.`, "Appearance");
                  }}
                  aria-label={`Switch to ${item.label} theme`}
                  aria-pressed={active}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-[2px] border text-[11px] font-terminal uppercase tracking-wider transition-colors flex items-center gap-2 ${
                    active
                      ? "border-white text-white bg-[#0B0B0D]"
                      : "border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white bg-[#050505]/60"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-[1px] shrink-0 border border-white/30"
                    style={{ backgroundColor: item.swatch }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div role="group" aria-label="Font size switcher" className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-terminal uppercase tracking-wider text-zinc-500 mr-1">
              Text Size
            </span>
            <div className="inline-flex items-center gap-1 p-1 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              {fontSizes.map((item) => {
                const active = item.id === fontSizeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setFontSize(item.id);
                      toast.info(`Text size set to ${item.label}.`, "Display");
                    }}
                    aria-label={`Set ${item.label} font size`}
                    aria-pressed={active}
                    className={`min-h-[30px] px-2.5 py-1 rounded-[2px] font-terminal text-[11px] uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-white text-[#050505] font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.badge} · {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-terminal uppercase tracking-wider text-zinc-500">
          <div className="flex items-center gap-2.5">
            <span className="text-zinc-300">Bhubaneswar, IN</span>
            <span aria-hidden="true">/</span>
            <span>IST: {time || "UTC+5:30"}</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Chinmaya Kumar Mishra
          </div>
        </div>
      </div>
    </footer>
  );
}
