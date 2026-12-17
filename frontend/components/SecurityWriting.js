"use client";

import { useRef } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Calendar, Clock, ShieldCheck } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

const fallbackFeaturedPost = {
  slug: "broken-object-level-authorization-bola-mitigation-nodejs-nextjs",
  title: "Finding a Cross-Tenant Authorization Vulnerability in a Multi-Backend GitHub Security Scanner",
  subtitle:
    "A technical breakdown of how missing authentication and tenant checks showed up across connected APIs—and how we fixed them with ownership checks and Semgrep rules.",
  category: "Application Security / API Security",
  publishedAt: "Technical Write-up",
  readTime: "12 min read",
  tags: ["BOLA", "IDOR", "Node.js", "Semgrep", "API Security"],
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
      className="py-24 md:py-32 relative z-30 -mt-4 md:-mt-8 bg-[#F3F2EE] md:rounded-t-[2.25rem] border-t border-[#E7E5E0] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="emerald" />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <EditorialHeading
              as="h2"
              text="Technical Writing & Blog"
              highlightWord="Writing"
              className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#171717] tracking-[-0.025em] leading-[1.06] font-sans mb-4"
            />
            <p
              data-gsap-header
              className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed max-w-[64ch]"
            >
              Practical notes on application security, API authorization bugs, secure coding, and full-stack development.
            </p>
          </div>

          <Link
            data-gsap-header
            href="/blogs"
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 text-xs font-mono font-semibold text-[#171717] hover:text-[#2548D9] transition-colors flex items-center gap-2 self-start md:self-auto shadow-xs"
          >
            <BookOpen aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
            <span>View All Articles</span>
            <ArrowRight aria-hidden="true" className="w-3 h-3" />
          </Link>
        </div>

        <div data-gsap-item>
          <SpotlightCard
            spotlightColor="rgba(54, 92, 245, 0.08)"
            borderColor="rgba(54, 92, 245, 0.35)"
            className="p-7 sm:p-10 bg-white border border-[#E7E5E0] rounded-3xl shadow-xs hover:border-[#365CF5]/45 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5C5B56] mb-4">
              <span className="px-2.5 py-1 rounded-md bg-[#F3F2EE] text-[#171717] font-semibold border border-[#E7E5E0]">
                {featured.category || "Application Security"}
              </span>
              {featured.publishedAt && (
                <span className="flex items-center gap-1.5">
                  <Calendar aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                  <span>{featured.publishedAt}</span>
                </span>
              )}
              {featured.readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                  <span>{featured.readTime}</span>
                </span>
              )}
            </div>

            <h3 className="heading-optical text-xl sm:text-2xl lg:text-3xl font-bold text-[#171717] tracking-tight font-sans mb-3">
              <Link href={`/blogs/${featured.slug}`} className="hover:text-[#2548D9] transition-colors">
                {featured.title}
              </Link>
            </h3>

            <p className="text-base text-[#555555] font-sans leading-relaxed mb-6 max-w-[60ch]">
              {featured.subtitle || featured.summary}
            </p>

            <div className="pt-5 border-t border-[#E7E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {(featured.tags || []).slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono text-[#171717]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blogs/${featured.slug}`}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-semibold transition-colors flex items-center justify-center gap-2 shrink-0 shadow-xs"
              >
                <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                <span>Read Article</span>
                <ArrowRight aria-hidden="true" className="w-3 h-3" />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
