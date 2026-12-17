"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown, Search, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import { personalInfo } from "@/data/portfolioData";
import MagneticButton from "./ui/MagneticButton";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function Navbar({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 25);
          if (window.scrollY < 200) setActiveSection("home");
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = [
      "about",
      "expertise",
      "terminal",
      "projects",
      "architecture",
      "writing",
      "experience",
      "services",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { label: "About", href: "/#about", id: "about" },
    { label: "Work", href: "/#projects", id: "projects" },
    { label: "Architecture", href: "/#architecture", id: "architecture" },
    { label: "Services", href: "/services", id: "services" },
    { label: "Experience", href: "/#experience", id: "experience" },
    { label: "Blog", href: "/blogs", id: "blogs" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 py-3 px-4 sm:px-6 ${
          scrolled
            ? "bg-[#FAF9F6] border-b border-[#E7E5E0] shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3">
          <a
            href="/"
            className="flex items-center gap-3 group min-h-[44px]"
            title="Chinmaya Kumar Mishra — Portfolio Homepage"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#E7E5E0] shadow-xs group-hover:border-[#365CF5]/60 transition-colors flex-shrink-0 bg-white p-0.5">
              <img
                src="/chinmaya-kumar-mishra-avatar.webp"
                srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                sizes="32px"
                width={32}
                height={32}
                alt="Chinmaya Kumar Mishra"
                className="w-full h-full object-cover object-top rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-sm sm:text-base text-[#171717] tracking-tight group-hover:text-[#2548D9] transition-colors">
                  Chinmaya K. Mishra
                </span>
                <span
                  aria-hidden="true"
                  className="block rounded-full h-2 w-2 bg-emerald-600"
                  title="Open to engineering & security roles"
                />
              </div>
              <span className="text-[11px] font-mono text-[#5C5B56] tracking-wide hidden sm:block">
                Full-Stack Developer · AppSec
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center p-1 rounded-full bg-white border border-[#E7E5E0] shadow-xs"
          >
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === "blogs" && pathname.startsWith("/blogs")) ||
                (link.id === "services" && pathname.startsWith("/services")) ||
                (link.id === "architecture" && activeSection === "writing");
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-xs font-mono font-medium transition-colors ${
                    isActive
                      ? "text-[#2548D9] font-semibold"
                      : "text-[#444444] hover:text-[#171717]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute inset-0 rounded-full bg-[#365CF5]/10 border border-[#365CF5]/25 z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:flex min-h-[44px] items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E7E5E0] text-xs font-mono text-[#555555] hover:text-[#171717] hover:border-[#365CF5]/40 shadow-xs transition-colors"
              aria-label="Open command palette (⌘K)"
              title="Search commands (Ctrl+K / Cmd+K)"
            >
              <Search aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
              <kbd aria-hidden="true" className="px-1.5 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5E0] text-[11px] text-[#5C5B56]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              title="Download Resume"
              className="flex min-h-[44px] items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E7E5E0] text-xs font-mono font-medium text-[#171717] hover:bg-[#F7F6F2] hover:border-[#D5D3CC] transition-colors shadow-xs"
            >
              <FileDown aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
              <span className="sr-only">Download </span>
              <span className="sm:hidden">CV<span className="sr-only"> Resume</span></span>
              <span className="hidden sm:block">Resume</span>
            </button>

            <MagneticButton
              as="a"
              href="/#contact"
              strength={0.25}
              className="flex min-h-[44px] px-4 py-1.5 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-semibold tracking-wide shadow-xs transition-colors items-center gap-1.5 group"
            >
              <span>Contact</span>
              <ArrowRight aria-hidden="true" className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-white border border-[#E7E5E0] text-[#171717] lg:hidden hover:bg-[#F7F6F2] transition-colors shadow-xs"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X aria-hidden="true" className="w-6 h-6" /> : <Menu aria-hidden="true" className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="lg:hidden mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] shadow-lg overflow-hidden"
            >
              <div className="flex flex-col space-y-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] px-3 py-2 rounded-lg text-sm font-mono font-medium text-[#171717] hover:bg-[#365CF5]/10 hover:text-[#2548D9] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#5C5B56]" />
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCommandPaletteOpen(true);
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-lg text-sm font-mono font-medium text-[#171717] hover:bg-[#365CF5]/10 hover:text-[#2548D9] transition-colors flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Search aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                    <span>Quick Jump &amp; Search</span>
                  </span>
                  <span aria-hidden="true" className="text-xs text-[#5C5B56]">⌘K</span>
                </button>

                <div className="pt-3 border-t border-[#E7E5E0] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setResumeModalOpen(true);
                    }}
                    className="min-h-[44px] flex-1 py-2 px-3 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono font-medium text-[#171717] flex items-center justify-center gap-1.5"
                  >
                    <FileDown aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                    <span>View Resumes</span>
                  </button>
                  <a
                    href="/#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] flex-1 py-2 px-3 rounded-lg bg-[#365CF5] text-white text-xs font-mono font-semibold flex items-center justify-center gap-1.5"
                  >
                    <span>Get in Touch</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenResume={() => setResumeModalOpen(true)}
        personalInfo={info}
      />
    </>
  );
}
