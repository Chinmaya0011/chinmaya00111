import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchBlogPosts } from "@/lib/api";
import {
  BookOpen,
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
  Tag,
  Terminal,
  ExternalLink,
  ChevronLeft
} from "lucide-react";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "Technical Blog",
  description:
    "Notes and articles on full-stack development, web and API security, secure coding, vulnerability analysis, and AI security by Chinmaya Kumar Mishra.",
  alternates: {
    canonical: `${siteUrl}/blogs`,
  },
  openGraph: {
    title: "Technical Blog | Chinmaya Kumar Mishra",
    description:
      "Articles on application security, web and API vulnerabilities, secure coding, and full-stack development.",
    url: `${siteUrl}/blogs`,
    siteName: "Chinmaya Kumar Mishra",
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Chinmaya Kumar Mishra — Technical Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Blog | Chinmaya Kumar Mishra",
    description: "Articles on application security, API security, and full-stack development.",
    images: [`${siteUrl}/og-image.png`],
  },
};

export default async function BlogsPage() {
  const blogPosts = await fetchBlogPosts();
  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];
  const regularPosts = blogPosts.filter((p) => p.slug !== featuredPost?.slug);

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/blogs#collection`,
        url: `${siteUrl}/blogs`,
        name: "Technical Blog | Chinmaya Kumar Mishra",
        description:
          "Practical articles on full-stack development, web and API security, secure coding, and AI security by Chinmaya Kumar Mishra.",
        publisher: {
          "@type": "Person",
          name: "Chinmaya Kumar Mishra",
          url: `${siteUrl}/`,
        },
        hasPart: blogPosts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          url: `${siteUrl}/blogs/${post.slug}`,
          datePublished: post.isoDate,
          author: {
            "@type": "Person",
            name: "Chinmaya Kumar Mishra",
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/blogs#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteUrl}/blogs`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-dvh bg-transparent text-[#171717] selection:bg-[#365CF5]/15 selection:text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          {/* Breadcrumb & Subtitle */}
          <div className="mb-8">
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono text-[#555555] hover:text-[#2548D9] transition-colors mb-3 group"
            >
              <ChevronLeft aria-hidden="true" className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Portfolio</span>
            </Link>

            <h1 className="heading-optical text-3xl sm:text-5xl font-bold text-[#171717] tracking-tight font-sans mb-4">
              Technical Blog
            </h1>

            <p className="text-[#555555] text-base sm:text-lg max-w-[68ch] leading-relaxed font-sans">
              Write-ups and notes on application security, web and API vulnerabilities, secure coding practices, full-stack development, and AI security.
            </p>
          </div>

          {/* Empty State */}
          {(!blogPosts || blogPosts.length === 0) && (
            <div className="p-12 text-center border border-[#E7E5E0] bg-white rounded-2xl mb-12">
              <BookOpen aria-hidden="true" className="w-10 h-10 text-[#365CF5] mx-auto mb-3 opacity-60" />
              <h2 className="text-lg font-bold text-[#171717] mb-1 font-sans">Technical Articles</h2>
              <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto font-sans leading-relaxed">
                Articles are loaded from the backend API. Check back soon for new write-ups.
              </p>
            </div>
          )}

          {/* Featured Post Card */}
          {featuredPost && (
            <div className="mb-16">
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-[#555555]">
                <span className="font-semibold text-[#171717] tracking-wider uppercase flex items-center gap-1.5">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span>Featured Article</span>
                </span>
                <span className="uppercase">{featuredPost.readTime || "Technical Write-up"}</span>
              </div>

              <article className="editorial-card p-6 sm:p-10 border border-[#E7E5E0] bg-white rounded-2xl relative overflow-hidden group hover:border-[#365CF5]/40 transition-colors">
                {/* Accent Highlight Bar */}
                <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#365CF5] via-emerald-500 to-[#365CF5]" />

                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5C5B56] mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-[#F3F2EE] text-[#171717] font-semibold border border-[#E7E5E0]">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                    <span>{featuredPost.publishedAt}</span>
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                    <span>{featuredPost.readTime}</span>
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171717] tracking-tight leading-snug mb-3">
                  <Link href={`/blogs/${featuredPost.slug}`} className="hover:text-[#2548D9] transition-colors">
                    {featuredPost.title}
                  </Link>
                </h2>

                {/* Subtitle / Excerpt */}
                <p className="text-[#555555] text-base leading-relaxed mb-6 font-sans max-w-[68ch]">
                  {featuredPost.subtitle}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap items-center gap-1.5 mb-8">
                  {featuredPost.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-[#F3F2EE] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer Bar with Author & Read Button */}
                <div className="pt-6 border-t border-[#E7E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-[#E7E5E0] shadow-xs flex-shrink-0 bg-[#FAF9F6]">
                      <img
                        src="/chinmaya-kumar-mishra-avatar.webp"
                        srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                        sizes="36px"
                        width={36}
                        height={36}
                        alt="Chinmaya Kumar Mishra"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#171717] flex items-center gap-1.5">
                        <span>Chinmaya Kumar Mishra</span>
                        <ShieldCheck aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                      </div>
                      <div className="text-[11px] font-mono text-[#5C5B56]">
                        Full-Stack Developer &amp; AppSec
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="min-h-[44px] flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#365CF5] hover:bg-[#2548D9] text-white font-mono text-xs font-semibold tracking-wider transition-colors shadow-sm"
                  >
                    <span>Read Article</span>
                    <ArrowRight aria-hidden="true" className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            </div>
          )}

          {/* Additional Articles Grid */}
          {regularPosts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E7E5E0]">
                <h3 className="font-mono text-xs font-bold text-[#171717] uppercase tracking-wider">
                  All Articles ({blogPosts.length})
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {regularPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="editorial-card p-6 border border-[#E7E5E0] bg-white rounded-xl flex flex-col justify-between hover:border-[#365CF5]/40 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-[#5C5B56] mb-3">
                        <span className="text-[#171717] font-semibold">{post.category}</span>
                        <span aria-hidden="true">•</span>
                        <span>{post.publishedAt}</span>
                      </div>

                      <h4 className="text-xl font-bold text-[#171717] tracking-tight mb-2 leading-snug">
                        <Link href={`/blogs/${post.slug}`} className="hover:text-[#2548D9] transition-colors">
                          {post.title}
                        </Link>
                      </h4>

                      <p className="text-xs text-[#555555] leading-relaxed mb-4 line-clamp-3">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#5C5B56]">{post.readTime}</span>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="min-h-[44px] flex items-center gap-1 text-xs font-mono font-semibold text-[#2548D9] hover:underline"
                      >
                        <span>Read Post</span>
                        <ArrowRight aria-hidden="true" className="w-3 h-3" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Research & Writing Ethics Card */}
          <div className="mt-16 p-8 rounded-2xl bg-white border border-[#E7E5E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#444444] font-bold uppercase tracking-wider mb-1.5">
                <Terminal aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                <span>Open Security Research &amp; Verified Vulnerability Archive</span>
              </div>
              <h3 className="text-lg font-bold text-[#171717] tracking-tight mb-1">
                Looking for code security audits or technical advisory?
              </h3>
              <p className="text-xs text-[#555555] max-w-xl">
                Explore real vulnerability findings and defensive remediations across MERN and Next.js applications in my security research repository.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/#architecture"
                className="min-h-[44px] flex items-center px-4 py-2.5 rounded-lg bg-[#F3F2EE] hover:bg-[#E7E5E0] border border-[#E7E5E0] text-xs font-mono font-semibold text-[#171717] transition-colors"
              >
                Security Notes
              </Link>
              <Link
                href="/#contact"
                className="min-h-[44px] flex items-center px-4 py-2.5 rounded-lg bg-[#171717] hover:bg-[#365CF5] text-white text-xs font-mono font-semibold transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
