"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { 
  Star, 
  Quote, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquareQuote,
  Sparkles
} from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const testimonials = [
  {
    id: 1,
    name: "Dr. A. Pattanaik",
    role: "Founder & Healthcare Director",
    project: "BookSaathi Practice SaaS",
    content:
      "Chinmaya engineered our multi-tenant SaaS frontend and real-time backend with outstanding precision. His emphasis on data isolation, secure authentication, and seamless UX made our platform launch flawlessly.",
    tags: ["Full-Stack", "Socket.IO", "HIPAA/Data Security"],
    rating: 5,
  },
  {
    id: 2,
    name: "Alex V.",
    role: "Engineering Lead & Security Researcher",
    project: "Security Tooling & SAST Workflow",
    content:
      "A rare developer who writes clean full-stack code while genuinely thinking like an application security engineer. He identified critical authorization edge-cases and delivered robust Semgrep AST rules with clear documentation.",
    tags: ["AppSec", "Semgrep AST", "API Hardening"],
    rating: 5,
  },
  {
    id: 3,
    name: "R. Sharma",
    role: "Product Manager",
    project: "AI Repository Assistant",
    content:
      "Chinmaya built an AI-driven repository assistant that exceeded our expectations. Fast turnarounds, proactive communication, and an unwavering commitment to writing clean, maintainable code.",
    tags: ["Next.js", "OpenAI / RAG", "GitHub API"],
    rating: 5,
  },
  {
    id: 4,
    name: "V. Nair",
    role: "Startup Founder & CTO",
    project: "Freelance Full-Stack Web Platform",
    content:
      "Delivered a complex full-stack dashboard within our tight deadline. Excellent architectural choices, responsive layouts across devices, and zero security vulnerabilities reported during independent audits.",
    tags: ["React 19", "Node.js REST", "Tailwind CSS"],
    rating: 5,
  }
];

export default function Testimonials() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
    dragFree: false
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()));
    setScrollProgress(progress * 100);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    onScroll();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("scroll", onScroll);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("scroll", onScroll);
    };
  }, [emblaApi, onSelect, onScroll]);

  // Autoplay with hover pause
  useEffect(() => {
    if (!emblaApi) return;
    let isHovered = false;
    const interval = setInterval(() => {
      if (!isHovered && emblaApi) {
        emblaApi.scrollNext();
      }
    }, 6000);

    const rootNode = emblaApi.rootNode();
    const handleEnter = () => { isHovered = true; };
    const handleLeave = () => { isHovered = false; };
    rootNode.addEventListener("mouseenter", handleEnter);
    rootNode.addEventListener("mouseleave", handleLeave);

    return () => {
      clearInterval(interval);
      rootNode.removeEventListener("mouseenter", handleEnter);
      rootNode.removeEventListener("mouseleave", handleLeave);
    };
  }, [emblaApi]);

  return (
    <section className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7E5E0] text-[11px] font-mono font-bold text-[#3B5BFF] uppercase tracking-wider mb-2.5 shadow-xs">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#3B5BFF]" />
              <span>CLIENT FEEDBACK &amp; ENDORSEMENTS // 07</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans">
              Trusted by Founders &amp; Engineers
            </h2>
          </div>

          {/* Navigation Controls in Header */}
          <div className="flex items-center gap-2.5">
            <MagneticButton
              as="button"
              onClick={scrollPrev}
              strength={0.25}
              className="p-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#171717] hover:border-[#3B5BFF]/50 hover:text-[#3B5BFF] transition-colors shadow-xs"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              as="button"
              onClick={scrollNext}
              strength={0.25}
              className="p-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#171717] hover:border-[#3B5BFF]/50 hover:text-[#3B5BFF] transition-colors shadow-xs"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Embla Touch / Drag Carousel Viewport */}
        <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing rounded-2xl">
          <div className="flex -ml-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-6"
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 91, 255, 0.08)"
                  borderColor="rgba(59, 91, 255, 0.35)"
                  className="bg-white/90 backdrop-blur-md border border-[#E7E5E0] hover:border-[#3B5BFF]/50 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full group"
                >
                  <div>
                    {/* Top Quote & Rating */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-[#E7E5E0] group-hover:text-[#3B5BFF]/40 transition-colors" />
                    </div>

                    {/* Testimonial Quote */}
                    <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed mb-6 italic">
                      &ldquo;{item.content}&rdquo;
                    </p>
                  </div>

                  {/* Author Info & Verified Badge */}
                  <div className="pt-4 border-t border-[#E7E5E0]">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="text-sm font-bold text-[#171717] font-sans tracking-tight">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#666666] font-sans">
                          {item.role}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Verified
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5E0] text-[#555555]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Bottom Indicator: Progress Bar & Dots */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:w-48 h-1.5 bg-[#E7E5E0] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#3B5BFF] rounded-full"
              style={{ width: `${Math.max(25, scrollProgress)}%` }}
              transition={{ ease: "easeOut", duration: 0.2 }}
            />
          </div>

          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollTo(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  selectedIndex === idx
                    ? "w-6 bg-[#3B5BFF]"
                    : "w-2 bg-[#D5D3CC] hover:bg-[#888888]"
                }`}
                aria-label={`Jump to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <span className="text-[11px] font-mono text-[#888888]">
            Slide {selectedIndex + 1} of {testimonials.length}
          </span>
        </div>

      </div>
    </section>
  );
}
