"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown, Github, Linkedin, Search, Sparkles, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import MagneticButton from "./ui/MagneticButton";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function Navbar() {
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

    const sections = ["about", "expertise", "terminal", "services", "projects", "experience", "contact"];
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
    { label: "Expertise", href: "/#expertise", id: "expertise" },
    { label: "Terminal", href: "/#terminal", id: "terminal" },
    { label: "Services", href: "/#services", id: "services" },
    { label: "Work", href: "/#projects", id: "projects" },
    { label: "Experience", href: "/#experience", id: "experience" },
    { label: "Blog", href: "/blogs", id: "blogs" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3 px-4 sm:px-6 ${
          scrolled
            ? "bg-[#FAF9F6]/85 backdrop-blur-xl border-b border-[#E7E5E0]/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          
          {/* Brand: Monogram + Name + Status Beacon */}
          <a
            href="/"
            className="flex items-center gap-3 group"
            title="Chinmaya Kumar Mishra - Portfolio Homepage"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E7E5E0] shadow-xs group-hover:scale-105 group-hover:border-[#3B5BFF]/60 transition-all flex-shrink-0 bg-white p-0.5">
              <img
                src="/chinmaya.png"
                alt="Chinmaya Kumar Mishra"
                className="w-full h-full object-cover object-top rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-sm sm:text-base text-[#171717] tracking-tight group-hover:text-[#3B5BFF] transition-colors">
                  Chinmaya K. Mishra
                </span>
                <span className="relative flex h-2 w-2" title="Available for projects">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#888888] tracking-wider uppercase hidden sm:block">
                AppSec · Full-Stack Engineer
              </span>
            </div>
          </a>

          {/* Center Navigation Links with Floating Pill */}
          <nav className="hidden lg:flex items-center p-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E7E5E0] shadow-xs">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id || (link.id === "blogs" && pathname.startsWith("/blogs"));
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-xs font-mono font-medium transition-colors ${
                    isActive ? "text-[#3B5BFF] font-semibold" : "text-[#555555] hover:text-[#171717]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute inset-0 rounded-full bg-[#3B5BFF]/10 border border-[#3B5BFF]/25 z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Quick Command Palette Button */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 border border-[#E7E5E0] text-[11px] font-mono text-[#666666] hover:text-[#171717] hover:border-[#3B5BFF]/40 shadow-xs transition-all"
              aria-label="Open command palette"
              title="Search commands (Ctrl+K / Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-[#3B5BFF]" />
              <kbd className="px-1.5 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5E0] text-[10px] text-[#888888]">
                ⌘K
              </kbd>
            </button>

            {/* Resume Button */}
            <button
              onClick={() => setResumeModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E7E5E0] text-xs font-mono font-medium text-[#171717] hover:bg-[#F7F6F2] hover:border-[#D5D3CC] transition-colors shadow-xs"
            >
              <FileDown className="w-3.5 h-3.5 text-[#3B5BFF]" />
              <span className="hidden sm:inline">Resume</span>
            </button>

            {/* Magnetic Contact Button */}
            <MagneticButton
              as="a"
              href="/#contact"
              strength={0.25}
              className="px-4 py-1.5 rounded-lg bg-[#3B5BFF] hover:bg-[#2F4EE6] text-white text-xs font-mono font-semibold tracking-wide shadow-xs transition-all flex items-center gap-1.5 group"
            >
              <span>Contact</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </MagneticButton>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white border border-[#E7E5E0] text-[#171717] lg:hidden hover:bg-[#F7F6F2] transition-colors shadow-xs"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden mt-3 p-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E7E5E0] shadow-lg overflow-hidden"
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-mono font-medium text-[#171717] hover:bg-[#3B5BFF]/10 hover:text-[#3B5BFF] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#888888]" />
                  </a>
                ))}

                <div className="pt-3 border-t border-[#E7E5E0] flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setResumeModalOpen(true);
                    }}
                    className="flex-1 py-2 px-3 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono font-medium text-[#171717] flex items-center justify-center gap-1.5"
                  >
                    <FileDown className="w-4 h-4 text-[#3B5BFF]" />
                    <span>View Resume</span>
                  </button>
                  <a
                    href="/#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2 px-3 rounded-lg bg-[#3B5BFF] text-white text-xs font-mono font-semibold flex items-center justify-center gap-1.5"
                  >
                    <span>Get in Touch</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Dynamic Modals */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
    </>
  );
}
