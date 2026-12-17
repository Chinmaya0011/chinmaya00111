import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogArticleContent from "@/components/BlogArticleContent";
import { fetchBlogPostBySlug, fetchBlogPosts } from "@/lib/api";
import {
  ChevronLeft,
  Calendar,
  Clock,
  ShieldCheck,
  Tag,
  ArrowLeft
} from "lucide-react";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await fetchBlogPosts();
  return (posts || []).map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested publication does not exist.",
    };
  }

  const postUrl = `${siteUrl}/blogs/${post.slug}`;
  const pageTitle = post.metaTitle || post.title;
  const pageDesc = post.metaDescription || post.summary;

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: {
      canonical: postUrl,
    },
    authors: [{ name: "Chinmaya Kumar Mishra", url: `${siteUrl}/` }],
    openGraph: {
      title: post.metaTitle || post.title,
      description: pageDesc,
      url: postUrl,
      siteName: "Chinmaya Kumar Mishra",
      type: "article",
      publishedTime: post.isoDate,
      authors: ["Chinmaya Kumar Mishra"],
      tags: post.tags,
      images: [
        {
          url: `${siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description: pageDesc,
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${siteUrl}/blogs/${post.slug}#article`,
        headline: post.title,
        alternativeHeadline: post.subtitle,
        description: post.summary,
        datePublished: post.isoDate,
        dateModified: post.isoDate,
        mainEntityOfPage: `${siteUrl}/blogs/${post.slug}`,
        author: {
          "@type": "Person",
          name: "Chinmaya Kumar Mishra",
          url: `${siteUrl}/`,
          jobTitle: "Full-Stack Developer & Application Security",
        },
        publisher: {
          "@type": "Person",
          name: "Chinmaya Kumar Mishra",
          url: `${siteUrl}/`,
        },
        keywords: post.tags.join(", "),
        articleSection: post.category,
        image: `${siteUrl}/og-image.png`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/blogs/${post.slug}#breadcrumb`,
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
            name: "Blogs",
            item: `${siteUrl}/blogs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${siteUrl}/blogs/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-dvh bg-transparent text-[#171717] selection:bg-[#365CF5]/15 selection:text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#555555] mb-8">
            <Link href="/" className="min-h-[44px] flex items-center hover:text-[#2548D9] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs" className="min-h-[44px] flex items-center hover:text-[#2548D9] transition-colors">Blogs</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#171717] font-semibold truncate max-w-xs sm:max-w-md">
              {post.category}
            </span>
          </nav>

          {/* Article Header */}
          <header className="mb-12 pb-10 border-b border-[#E7E5E0]">

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5C5B56] mb-4">
              <span className="px-2.5 py-1 rounded-md bg-[#F3F2EE] text-[#171717] font-semibold border border-[#E7E5E0]">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                <span>{post.publishedAt}</span>
              </span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-1">
                <Clock aria-hidden="true" className="w-3 h-3 text-[#365CF5]" />
                <span>{post.readTime}</span>
              </span>
              <span aria-hidden="true">•</span>
              <span className="font-semibold text-emerald-800">Verified Technical Guide</span>
            </div>

            <h1 className="heading-optical text-3xl sm:text-5xl lg:text-5xl font-bold text-[#171717] tracking-tight leading-[1.14] mb-5 font-sans">
              {post.title}
            </h1>

            <p className="text-[#555555] text-lg sm:text-xl leading-relaxed font-sans max-w-[68ch] mb-8">
              {post.subtitle}
            </p>

            {/* Author Information Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E7E5E0]">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#E7E5E0] shadow-xs flex-shrink-0 bg-[#FAF9F6]">
                  <img
                    src="/chinmaya-kumar-mishra-avatar.webp"
                    srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                    sizes="44px"
                    width={44}
                    height={44}
                    alt="Chinmaya Kumar Mishra"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#171717] flex items-center gap-1.5">
                    <span>Chinmaya Kumar Mishra</span>
                    <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#365CF5]" />
                  </div>
                  <div className="text-xs font-mono text-[#5C5B56]">
                    Full-Stack Developer | Application Security | Cybersecurity
                  </div>
                </div>
              </div>

              {/* Tag Cloud */}
              <div className="flex flex-wrap items-center gap-1.5">
                {post.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-[#F3F2EE] border border-[#E7E5E0] text-[11px] font-mono text-[#171717]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

          </header>

          {/* Article Interactive Body & Sidebar */}
          <BlogArticleContent post={post} />

        </div>
      </main>

      <Footer />
    </div>
  );
}
