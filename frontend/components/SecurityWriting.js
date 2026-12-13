"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Calendar, Clock, ShieldCheck } from "lucide-react";
import SpotlightCard from "./ui/SpotlightCard";
import { fadeInUp, defaultViewport } from "@/lib/motion";

const fallbackFeaturedPost = {
  slug: "broken-object-level-authorization-bola-mitigation-nodejs-nextjs",
  title: "Finding a Cross-Tenant Authorization Vulnerability in a Multi-Backend GitHub Security Scanner",
  subtitle:
    "A real-world investigation into missing authentication and tenant-level authorization across distributed Node.js APIs—with Semgrep AST gating and defense-in-depth remediation.",
  category: "Application Security / BOLA / API Security",
  publishedAt: "Technical Case Study",
  readTime: "12 min read",
  tags: ["BOLA", "IDOR", "Node.js", "Semgrep SAST", "API Security"],
};

export default function SecurityWriting({ posts = [] }) {
  const featured =
    (Array.isArray(posts) && (posts.find((p) => p.featured) || posts[0])) ||
    fallbackFeaturedPost;

  return (
    <section id="writing" className="py-20 md:py-24 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight font-sans mb-3">
              Technical Writing &amp; Security Research
            </h2>
            <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed max-w-[68ch]">
              Deep-dive engineering analyses documenting real authorization flaws, trust-boundary breakdowns, and automated SAST remediation.
            </p>
          </div>

          <Link
            href="/blogs"
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 text-xs font-mono font-semibold text-[#171717] hover:text-[#2548D9] transition-colors inline-flex items-center gap-2 self-start md:self-auto shadow-xs"
          >
            <BookOpen className="w-4 h-4 text-[#365CF5]" />
            <span>View All Publications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
        >
          <SpotlightCard
            spotlightColor="rgba(54, 92, 245, 0.08)"
            borderColor="rgba(54, 92, 245, 0.35)"
            className="p-6 sm:p-8 bg-white/95 backdrop-blur-md border border-[#E7E5E0] rounded-2xl shadow-xs hover:border-[#365CF5]/45 transition-all"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5C5B56] mb-4">
              <span className="px-2.5 py-1 rounded-md bg-[#365CF5]/10 text-[#2548D9] font-semibold border border-[#365CF5]/20">
                {featured.category || "Application Security"}
              </span>
              {featured.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#365CF5]" />
                  <span>{featured.publishedAt}</span>
                </span>
              )}
              {featured.readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#365CF5]" />
                  <span>{featured.readTime}</span>
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#171717] tracking-tight font-sans mb-3">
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
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#365CF5] hover:bg-[#2548D9] text-white text-xs font-mono font-semibold transition-colors inline-flex items-center justify-center gap-2 shrink-0 shadow-xs"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Read Full Investigation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
