"use client";

import { useRef } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

const fallbackFeaturedPost = {
  slug: "broken-object-level-authorization-bola-mitigation-nodejs-nextjs",
  title: "Finding a Cross-Tenant Authorization Vulnerability in a Multi-Backend GitHub Security Scanner",
  category: "Application Security",
  readTime: "12 min read",
};

export default function SecurityWriting({ posts = [] }) {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef);

  const featured =
    (Array.isArray(posts) && (posts.find((p) => p.featured) || posts[0])) ||
    fallbackFeaturedPost;

  return (
    <section
      ref={sectionRef}
      id="writing"
      className="py-14 sm:py-16 md:py-20 relative z-20 bg-[#08080A]/60 border-t border-zinc-800 scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
          <EditorialHeading
            as="h2"
            text="Technical Writing"
            highlightWord="Writing"
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.06] font-display"
          />

          <Link
            data-gsap-header
            href="/blogs"
            className="min-h-[40px] px-4 py-2 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-[11px] font-mono uppercase tracking-wider font-semibold text-white transition-colors flex items-center gap-2 self-start sm:self-auto"
          >
            <BookOpen aria-hidden="true" className="w-4 h-4" />
            <span>All Articles</span>
            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div data-gsap-item>
          <SpotlightCard className="p-5 sm:p-7 bg-[#0B0B0D]/90 backdrop-blur-[2px] border border-zinc-800 hover:border-zinc-500 transition-colors">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-terminal uppercase tracking-wider text-zinc-400 mb-3">
              <span className="text-white font-semibold">
                {featured.category || "Application Security"}
              </span>
              {featured.readTime && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{featured.readTime}</span>
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <h3 className="heading-optical text-xl sm:text-2xl font-semibold text-white tracking-wide font-array max-w-[44ch]">
                <Link href={`/blogs/${featured.slug}`} className="hover:text-zinc-300 transition-colors">
                  {featured.title}
                </Link>
              </h3>

              <Link
                href={`/blogs/${featured.slug}`}
                className="min-h-[42px] px-5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-mono uppercase tracking-wider font-bold transition-colors flex items-center justify-center gap-2 shrink-0 self-start md:self-auto"
              >
                <span>Read Article</span>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
