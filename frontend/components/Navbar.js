"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown, Search, ArrowRight, Shield } from "lucide-react";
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
          setScrolled(window.scrollY > 16);
          if (window.scrollY < 180) setActiveSection("home");
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const sections = [
      "projects",
      "expertise",
      "about",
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
    { label: "Projects", href: "/#projects", id: "projects" },
    { label: "Expertise", href: "/#expertise", id: "expertise" },
    { label: "Experience", href: "/#experience", id: "experience" },
    { label: "Services", href: "/services", id: "services" },
    { label: "Writing", href: "/blogs", id: "blogs" },
    { label: "Security", href: "/security", id: "security" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 bg-[#050505]/95 backdrop-blur-md border-b ${
          scrolled ? "border-zinc-700" : "border-zinc-800/80"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Lockup */}
          <a
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group min-h-[44px] min-w-0 shrink-0"
            title="Chinmaya Kumar Mishra — Application Security"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-[2px] overflow-hidden border border-zinc-700 group-hover:border-white transition-colors flex-shrink-0 bg-zinc-950 p-0.5">
              <img
                src="/chinmaya-kumar-mishra-avatar.webp"
                srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                sizes="32px"
                width={32}
                height={32}
                alt="Chinmaya Kumar Mishra"
                className="w-full h-full object-cover object-top grayscale contrast-125"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-aktura font-normal text-lg sm:text-xl text-white tracking-wide truncate leading-none">
                Chinmaya K. Mishra
              </span>
              <span className="font-hand text-xs sm:text-[13px] text-zinc-300 truncate leading-tight mt-0.5">
                Application Security
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-[2px] bg-[#0B0B0D] border border-zinc-800"
          >
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === "blogs" && (pathname.startsWith("/blogs") || activeSection === "writing")) ||
                (link.id === "services" && pathname.startsWith("/services")) ||
                (link.id === "security" && pathname.startsWith("/security"));
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-3 xl:px-3.5 py-1.5 text-xs xl:text-[13px] font-array font-semibold tracking-wider uppercase transition-colors rounded-[2px] whitespace-nowrap ${
                    isActive
                      ? "text-[#050505]"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute inset-0 rounded-[2px] bg-white z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden md:flex min-h-[38px] items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-xs font-terminal text-zinc-300 hover:text-white hover:border-white transition-colors"
              aria-label="Open command palette (⌘K)"
              title="Quick jump (Ctrl+K / Cmd+K)"
            >
              <Search aria-hidden="true" className="w-3.5 h-3.5 text-white" />
              <kbd aria-hidden="true" className="px-1.5 py-0.5 bg-[#050505] border border-zinc-800 text-[10px] text-zinc-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              title="Resume PDF"
              className="hidden sm:flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-[11px] font-mono uppercase tracking-wider font-medium text-white hover:bg-zinc-900 hover:border-white transition-colors"
            >
              <FileDown aria-hidden="true" className="w-3.5 h-3.5 text-zinc-300" />
              <span>Resume</span>
            </button>

            <MagneticButton
              as="a"
              href="/#contact"
              strength={0.15}
              className="flex min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-array font-semibold uppercase tracking-wider transition-colors items-center gap-1.5 whitespace-nowrap"
            >
              <span>Contact</span>
              <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 hidden sm:inline" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white lg:hidden hover:border-white transition-colors"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X aria-hidden="true" className="w-5 h-5" /> : <Menu aria-hidden="true" className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="lg:hidden border-t border-zinc-800 bg-[#050505] overflow-hidden"
            >
              <div className="max-w-[1280px] mx-auto px-4 py-3 flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] px-3 py-2 text-sm font-array font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-[#050505] transition-colors flex items-center justify-between rounded-[2px]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCommandPaletteOpen(true);
                  }}
                  className="min-h-[44px] px-3 py-2 text-xs font-mono uppercase tracking-wider font-medium text-zinc-300 hover:bg-white hover:text-[#050505] transition-colors flex items-center justify-between rounded-[2px]"
                >
                  <span className="flex items-center gap-2">
                    <Search aria-hidden="true" className="w-4 h-4" />
                    <span>Quick Search</span>
                  </span>
                  <span aria-hidden="true" className="text-xs font-terminal">⌘K</span>
                </button>

                <div className="pt-2.5 mt-1 border-t border-zinc-800 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setResumeModalOpen(true);
                    }}
                    className="min-h-[44px] flex-1 py-2 px-3 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 text-xs font-mono uppercase tracking-wider font-medium text-white flex items-center justify-center gap-1.5"
                  >
                    <FileDown aria-hidden="true" className="w-4 h-4" />
                    <span>Resume</span>
                  </button>
                  <a
                    href="/security"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] flex-1 py-2 px-3 rounded-[2px] bg-white text-[#050505] text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-1.5"
                  >
                    <Shield aria-hidden="true" className="w-4 h-4" />
                    <span>Posture</span>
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
