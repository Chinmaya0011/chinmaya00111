import AnimatedBackground from "@/components/AnimatedBackground";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import CookieConsent from "@/components/CookieConsent";
import { AmbientMotionProvider } from "@/components/AmbientMotionContext";
import "./globals.css";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chinmaya Kumar Mishra | Application Security Engineer & Security Researcher",
    template: "%s | Chinmaya Kumar Mishra",
  },
  description:
    "Chinmaya Kumar Mishra is an Application Security Engineer and Security Researcher in Bhubaneswar, India, focused on vulnerability analysis, API security, SAST tooling, and LLM application security.",
  authors: [{ name: "Chinmaya Kumar Mishra", url: `${siteUrl}/` }],
  creator: "Chinmaya Kumar Mishra",
  publisher: "Chinmaya Kumar Mishra",
  alternates: {
    canonical: `${siteUrl}/`,
  },
  category: "technology",
  classification: "Application Security & Security Research Portfolio",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "XWfRmtiHt4gGRl2kjgSULgG3lEOqQ0kQMCd688OF3G8",
  },
  openGraph: {
    title: "Chinmaya Kumar Mishra | Application Security Engineer & Security Researcher",
    description:
      "Application Security Engineer & Security Researcher focused on vulnerability analysis, API authorization security, SAST tooling, and LLM security.",
    url: `${siteUrl}/`,
    siteName: "Chinmaya Kumar Mishra — Security Research & AppSec",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: `${siteUrl}/chinmaya-portrait.jpg`,
        width: 800,
        height: 800,
        alt: "Chinmaya Kumar Mishra — Application Security Engineer & Security Researcher",
      },
      {
        url: `${siteUrl}/chinmaya.png`,
        width: 824,
        height: 1024,
        alt: "Chinmaya Kumar Mishra — Application Security Engineer & Security Researcher",
      },
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Chinmaya Kumar Mishra — Application Security & Security Research Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chinmaya Kumar Mishra | Application Security Engineer & Security Researcher",
    description:
      "Vulnerability research, API security, SAST workflows, and resilient full-stack engineering.",
    images: [`${siteUrl}/og-image.png`],
    creator: "@chinmaya00111",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Chinmaya Kumar Mishra",
      givenName: "Chinmaya",
      additionalName: "Kumar",
      familyName: "Mishra",
      alternateName: [
        "Chinmay Kumar Mishra",
        "Chinmaya Mishra",
        "Chinmay Mishra",
        "Chinmaya K. Mishra",
        "chinmaya0011",
        "chinmaya00111",
      ],
      url: `${siteUrl}/`,
      image: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#personimage`,
        url: `${siteUrl}/chinmaya.png`,
        contentUrl: `${siteUrl}/chinmaya.png`,
        caption: "Chinmaya Kumar Mishra",
      },
      jobTitle: [
        "Application Security Engineer",
        "Security Researcher",
        "Full-Stack Developer",
      ],
      description:
        "Chinmaya Kumar Mishra is an Application Security Engineer and Security Researcher based in Bhubaneswar, Odisha, India, specializing in web and API security, Semgrep SAST workflows, LLM security, and Node.js/Next.js systems.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhubaneswar",
        addressRegion: "Odisha",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Secure Code LLC",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Parala Maharaja Engineering College",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Berhampur",
          addressRegion: "Odisha",
          addressCountry: "IN",
        },
      },
      sameAs: [
        "https://github.com/chinmaya0011",
        "https://www.linkedin.com/in/chinmaya00111/",
      ],
      knowsAbout: [
        "Application Security",
        "Security Research",
        "Penetration Testing",
        "Vulnerability Analysis",
        "OWASP Top 10",
        "API Security",
        "Secure Code Review",
        "Semgrep",
        "Burp Suite",
        "OWASP ZAP",
        "LLM Application Security",
        "Retrieval-Augmented Generation",
        "Next.js",
        "Node.js",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Chinmaya Kumar Mishra | Application Security Engineer & Security Researcher",
      inLanguage: "en-IN",
      description:
        "Portfolio and security research of Chinmaya Kumar Mishra, Application Security Engineer and Security Researcher.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: `${siteUrl}/`,
      name: "Chinmaya Kumar Mishra | Application Security Engineer & Security Researcher",
      dateCreated: "2025-11-17T00:00:00+05:30",
      dateModified: "2026-12-20T00:00:00+05:30",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#primaryimage`,
        url: `${siteUrl}/chinmaya-kumar-mishra-portrait.png`,
        contentUrl: `${siteUrl}/chinmaya-kumar-mishra-portrait.png`,
        caption: "Chinmaya Kumar Mishra — Application Security Engineer",
      },
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${siteUrl}/#github-scanner`,
      name: "GitHub Security Scanner",
      description:
        "Connects GitHub repositories with automated Semgrep security scanning workflows and a Next.js vulnerability dashboard.",
      codeRepository: "https://github.com/chinmaya0011/github-scanner-platform",
      programmingLanguage: ["JavaScript", "Node.js", "Express.js", "Next.js"],
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${siteUrl}/#ai-github-assistant`,
      name: "AI GitHub Repository Assistant",
      description:
        "Lets developers interact with their GitHub repositories through LLM-powered, RAG-based workflows.",
      codeRepository: "https://github.com/chinmaya0011/ai-github-chatbot",
      programmingLanguage: ["JavaScript", "Next.js", "Express.js", "OpenAI API"],
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${siteUrl}/#booksaathi`,
      name: "BookSaathi",
      description:
        "A multi-tenant practice management web application with appointment scheduling, organization management, Socket.IO updates, and payment integration.",
      codeRepository: "https://github.com/chinmaya0011/booksaathi-saas",
      programmingLanguage: ["JavaScript", "Next.js", "React", "Node.js", "MongoDB"],
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="font-sans"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400;1,6..96,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Edu+VIC+WA+NT+Hand:wght@400..700&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Playwrite+NZ+Guides&family=Syne:wght@600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=array@400,600,700&f[]=aktura@400&display=swap"
        />
        <link rel="image_src" href={`${siteUrl}/chinmaya-portrait.jpg`} />
        <meta name="thumbnail" content={`${siteUrl}/chinmaya-portrait.jpg`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-[#050505] text-white font-sans antialiased selection:bg-white selection:text-[#050505] relative"
      >
        <AmbientMotionProvider>
          <ScrollProgress />
          <CookieConsent />
          <SmoothScroll>
            <AnimatedBackground />
            <div className="relative z-10">{children}</div>
          </SmoothScroll>
        </AmbientMotionProvider>
      </body>
    </html>
  );
}
