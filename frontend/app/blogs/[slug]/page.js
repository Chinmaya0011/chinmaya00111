import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogArticleContent from "@/components/BlogArticleContent";
import { fetchBlogPostBySlug, fetchBlogPosts } from "@/lib/api";
import { Calendar, Clock, ShieldCheck } from "lucide-react";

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
          jobTitle: "Application Security Engineer & Security Researcher",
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
    <div className="min-h-dvh bg-transparent text-white selection:bg-white/25 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20 md:pt-32 md:pb-24 bg-[#050505]/78">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-terminal text-zinc-400 mb-8">
            <Link href="/" className="min-h-[40px] flex items-center hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs" className="min-h-[40px] flex items-center hover:text-white transition-colors">Writing</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold truncate max-w-xs sm:max-w-md">
              {post.category}
            </span>
          </nav>

          <header className="mb-12 pb-8 border-b border-zinc-800">
            <div className="flex flex-wrap items-center gap-3 text-xs font-terminal text-zinc-400 mb-4">
              <span className="px-2.5 py-1 rounded-[2px] bg-[#0B0B0D] text-white font-semibold border border-zinc-700">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                <span>{post.publishedAt}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1.5">
                <Clock aria-hidden="true" className="w-3.5 h-3.5 text-white" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.12] mb-5 font-display">
              {post.title}
            </h1>

            <p className="text-zinc-300 text-lg sm:text-xl leading-relaxed font-sans max-w-[66ch] mb-8">
              {post.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-zinc-800">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-[2px] overflow-hidden border border-zinc-700 flex-shrink-0 bg-[#0B0B0D]">
                  <img
                    src="/chinmaya-kumar-mishra-avatar.webp"
                    srcSet="/chinmaya-kumar-mishra-avatar-32.webp 32w, /chinmaya-kumar-mishra-avatar.webp 64w"
                    sizes="44px"
                    width={44}
                    height={44}
                    alt="Chinmaya Kumar Mishra"
                    className="w-full h-full object-cover object-top grayscale"
                  />
                </div>
                <div>
                  <div className="text-base font-semibold text-white flex items-center gap-1.5 font-display tracking-tight">
                    <span>Chinmaya Kumar Mishra</span>
                    <ShieldCheck aria-hidden="true" className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-xs font-terminal text-zinc-400">
                    Full-Stack &amp; Application Security Engineer
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {post.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-[11px] font-mono text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          <BlogArticleContent post={post} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
