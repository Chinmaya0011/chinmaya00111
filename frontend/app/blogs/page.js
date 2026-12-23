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
  Terminal,
  ChevronLeft,
} from "lucide-react";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "Security Advisories & Technical Writing",
  description:
    "Write-ups and notes on application security, web and API vulnerabilities, secure coding practices, and AI security by Chinmaya Kumar Mishra.",
  alternates: {
    canonical: `${siteUrl}/blogs`,
  },
  openGraph: {
    title: "Security Advisories & Technical Writing | Chinmaya Kumar Mishra",
    description:
      "Articles on application security, web and API vulnerabilities, secure coding, and AI security.",
    url: `${siteUrl}/blogs`,
    siteName: "Chinmaya Kumar Mishra",
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Chinmaya Kumar Mishra — Security Advisories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Advisories & Technical Writing | Chinmaya Kumar Mishra",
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
        name: "Security Advisories & Technical Writing | Chinmaya Kumar Mishra",
        description:
          "Practical articles on application security, web and API security, secure coding, and AI security by Chinmaya Kumar Mishra.",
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
    <div className="min-h-dvh bg-transparent text-white selection:bg-white/25 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20 md:pt-32 md:pb-24 bg-[#050505]/72">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href="/"
              className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-terminal text-zinc-400 hover:text-white transition-colors mb-3 group"
            >
              <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Portfolio</span>
            </Link>

            <h1 className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight font-display mb-3">
              Security <span className="text-zinc-400">Advisories</span>
            </h1>

            <p className="text-zinc-300 text-[15px] sm:text-base max-w-[56ch] leading-relaxed font-sans">
              Write-ups on application security, API authorization, SAST workflows, and AI security.
            </p>
          </div>

          {(!blogPosts || blogPosts.length === 0) && (
            <div className="p-12 text-center border border-zinc-800 bg-[#0B0B0D] rounded-[2px] mb-12">
              <BookOpen aria-hidden="true" className="w-10 h-10 text-white mx-auto mb-3 opacity-70" />
              <h2 className="text-lg font-semibold text-white mb-1 font-display tracking-tight">Security Articles</h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto font-sans">
                Articles are loaded from the API. Check back soon.
              </p>
            </div>
          )}

          {featuredPost && (
            <div className="mb-12">
              <div className="flex items-center justify-between mb-3 text-xs font-terminal text-zinc-400">
                <span className="font-semibold text-white tracking-wider uppercase flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Featured Write-up</span>
                </span>
                <span className="uppercase">{featuredPost.readTime || "Technical Write-up"}</span>
              </div>

              <article className="p-6 sm:p-8 border border-zinc-800 bg-[#0B0B0D] rounded-[2px] relative overflow-hidden group hover:border-zinc-600 transition-colors">
                <div className="flex flex-wrap items-center gap-3 text-xs font-terminal text-zinc-400 mb-4">
                  <span className="px-2.5 py-1 rounded-[2px] bg-[#050505] text-white font-semibold border border-zinc-700">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                    <span>{featuredPost.publishedAt}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                    <span>{featuredPost.readTime}</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug mb-3 font-display">
                  <Link href={`/blogs/${featuredPost.slug}`} className="hover:text-zinc-300 transition-colors">
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 font-sans max-w-[66ch]">
                  {featuredPost.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 mb-7">
                  {featuredPost.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-[2px] bg-[#050505] border border-zinc-800 text-[11px] font-mono text-zinc-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-5 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-[2px] overflow-hidden border border-zinc-700 flex-shrink-0 bg-[#050505]">
                      <img
                        src="/chinmaya-kumar-mishra-avatar.webp"
                        srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                        sizes="36px"
                        width={36}
                        height={36}
                        alt="Chinmaya Kumar Mishra"
                        className="w-full h-full object-cover object-top grayscale"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>Chinmaya Kumar Mishra</span>
                        <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="text-[11px] font-terminal text-zinc-400">
                        Full-Stack &amp; Application Security Engineer
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="min-h-[42px] flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-display text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            </div>
          )}

          {regularPosts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-zinc-800">
                <h3 className="font-terminal text-xs font-semibold text-white uppercase tracking-wider">
                  All Articles ({blogPosts.length})
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {regularPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="p-6 border border-zinc-800 bg-[#0B0B0D] rounded-[2px] flex flex-col justify-between hover:border-zinc-600 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-terminal text-zinc-400 mb-3">
                        <span className="text-white font-semibold">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedAt}</span>
                      </div>

                      <h4 className="text-xl font-semibold text-white tracking-tight mb-2 leading-snug font-display">
                        <Link href={`/blogs/${post.slug}`} className="hover:text-zinc-300 transition-colors">
                          {post.title}
                        </Link>
                      </h4>

                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-3 font-sans">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                      <span className="text-[11px] font-terminal text-zinc-400">{post.readTime}</span>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="min-h-[40px] flex items-center gap-1 text-xs font-mono font-semibold text-white hover:underline"
                      >
                        <span>Read Post</span>
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="mt-14 p-6 sm:p-8 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-terminal text-white font-semibold uppercase tracking-wider mb-1.5">
                <Terminal aria-hidden="true" className="w-4 h-4" />
                <span>Application Security</span>
              </div>
              <h3 className="text-lg font-semibold text-white tracking-tight mb-1 font-display">
                Need an authorization review or security audit?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
                API authorization controls, SAST checks, and tenant isolation reviews.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/security"
                className="min-h-[42px] flex items-center px-4 py-2 rounded-[2px] bg-[#050505] hover:bg-zinc-900 border border-zinc-700 text-xs font-mono font-semibold text-white transition-colors"
              >
                Security Notes
              </Link>
              <Link
                href="/#contact"
                className="min-h-[42px] flex items-center px-4 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-display uppercase tracking-wider font-semibold transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
