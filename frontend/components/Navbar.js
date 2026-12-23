"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import MagneticButton from "./ui/MagneticButton";

export default function Navbar({ personalInfo: propPersonalInfo }) {
  const info = propPersonalInfo || personalInfo;
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 16);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { label: "About", href: "/about", id: "about" },
    { label: "Services", href: "/services", id: "services" },
    { label: "Writing", href: "/blogs", id: "blogs" },
    { label: "Security", href: "/security", id: "security" },
  ];

  const isLinkActive = (id) => {
    if (id === "about") return pathname.startsWith("/about");
    if (id === "services") return pathname.startsWith("/services");
    if (id === "blogs") return pathname.startsWith("/blogs");
    if (id === "security") return pathname.startsWith("/security");
    return false;
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b"
      style={{
        backgroundColor:
          scrolled || mobileMenuOpen
            ? "color-mix(in srgb, var(--bg-canvas) 62%, transparent)"
            : "transparent",
        backdropFilter: scrolled || mobileMenuOpen ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled || mobileMenuOpen ? "blur(12px)" : "none",
        borderColor:
          scrolled || mobileMenuOpen ? "var(--border-subtle)" : "transparent",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Brand Lockup */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 group min-h-[44px] min-w-0 shrink-0 md:justify-self-start"
          title={`${info.name} — Home`}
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
            <span className="font-array font-semibold text-base sm:text-lg text-white tracking-wide truncate leading-none">
              Chinmaya K. Mishra
            </span>
            <span className="font-sans text-[11px] sm:text-xs text-zinc-400 truncate leading-tight mt-0.5">
              Full-Stack &amp; AppSec
            </span>
          </div>
        </Link>

        {/* Desktop Navigation — Dedicated Pages Only */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-0.5 p-1 rounded-[2px] bg-[#0B0B0D]/55 backdrop-blur-md border border-zinc-800/70 md:justify-self-center"
        >
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.id);
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs xl:text-[13px] font-array font-semibold tracking-wider uppercase transition-colors rounded-[2px] whitespace-nowrap ${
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
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 md:justify-self-end">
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
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[2px] bg-[#0B0B0D]/60 backdrop-blur-md border border-zinc-800/80 text-white md:hidden hover:border-white transition-colors"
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
            className="md:hidden border-t border-zinc-800/80 bg-[#050505]/85 backdrop-blur-md overflow-hidden"
          >
            <div className="max-w-[1280px] mx-auto px-4 py-3 flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] px-3 py-2 text-sm font-array font-semibold uppercase tracking-wider transition-colors flex items-center justify-between rounded-[2px] ${
                    isLinkActive(link.id)
                      ? "bg-white text-[#050505]"
                      : "text-white hover:bg-white hover:text-[#050505]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              ))}

              <div className="pt-2.5 mt-1 border-t border-zinc-800">
                <a
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] w-full py-2 px-3 rounded-[2px] bg-white text-[#050505] text-xs font-array uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Get in Touch</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
