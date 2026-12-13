import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import AnimatedBackground from "@/components/AnimatedBackground";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chinmaya Kumar Mishra | AI Application Security Engineer & Full-Stack Engineer",
    template: "%s | Chinmaya Kumar Mishra",
  },
  description:
    "Chinmaya Kumar Mishra is an AI Application Security Engineer and Full-Stack Engineer based in Bhubaneswar, Odisha, India, specializing in Next.js, Node.js, OWASP API security, Semgrep AST scanning, and LLM security engineering.",
  keywords: [
    "Chinmaya Kumar Mishra",
    "AI Application Security Engineer",
    "Application Security Engineer",
    "Full Stack Engineer",
    "Product Security Engineer",
    "OWASP Top 10",
    "BOLA IDOR Mitigation",
    "Semgrep AST",
    "LLM Security",
    "RAG Security",
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Bhubaneswar, Odisha, India",
  ],
  authors: [{ name: "Chinmaya Kumar Mishra", url: `${siteUrl}/` }],
  creator: "Chinmaya Kumar Mishra",
  publisher: "Chinmaya Kumar Mishra",
  alternates: {
    canonical: `${siteUrl}/`,
  },
  category: "technology",
  classification: "AI Application Security and Full-Stack Engineering Portfolio",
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
    title: "Chinmaya Kumar Mishra | AI Application Security & Full-Stack Engineer",
    description:
      "AI Application Security Engineer and Full-Stack Engineer building secure web systems, Semgrep AST scanning workflows, and LLM-driven vulnerability tooling.",
    url: `${siteUrl}/`,
    siteName: "Chinmaya Kumar Mishra Portfolio",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: `${siteUrl}/chinmaya-portrait.jpg`,
        width: 800,
        height: 800,
        alt: "Chinmaya Kumar Mishra — AI Application Security & Full-Stack Engineer",
      },
      {
        url: `${siteUrl}/chinmaya.png`,
        width: 824,
        height: 1024,
        alt: "Chinmaya Kumar Mishra — AI Application Security & Full-Stack Engineer",
      },
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Chinmaya Kumar Mishra — AI Application Security & Full-Stack Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chinmaya Kumar Mishra | AI Application Security & Full-Stack Engineer",
    description:
      "Building resilient full-stack systems, Semgrep AST workflows, and AI-assisted vulnerability analysis.",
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
        "AI Application Security Engineer",
        "Application Security Engineer",
        "Full-Stack Engineer",
      ],
      description:
        "Chinmaya Kumar Mishra is an AI Application Security Engineer and Full-Stack Engineer based in Bhubaneswar, Odisha, India, specializing in Next.js, Node.js, API security, Semgrep SAST, and LLM security.",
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
        "AI Security Engineering",
        "Full-Stack Web Development",
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "OWASP Top 10",
        "OAuth 2.0",
        "Semgrep SAST",
        "Secure Code Review",
        "RAG Security",
        "GitHub Apps",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Chinmaya Kumar Mishra | AI Application Security & Full-Stack Portfolio",
      inLanguage: "en-IN",
      description:
        "Official portfolio and engineering blog of Chinmaya Kumar Mishra: AI Application Security Engineer and Full-Stack Engineer.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: `${siteUrl}/`,
      name: "Chinmaya Kumar Mishra | AI Application Security & Full-Stack Engineer",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#primaryimage`,
        url: `${siteUrl}/chinmaya.png`,
        contentUrl: `${siteUrl}/chinmaya.png`,
        caption: "Chinmaya Kumar Mishra — AI Application Security & Full-Stack Engineer",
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
        "An application security platform integrating GitHub repositories with automated security scanning workflows, AST parsing, and vulnerability remediation.",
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
        "An AI-powered repository assistant that enables developers to interact with code repositories through LLM-based workflows, RAG, and GitHub integrations.",
      codeRepository: "https://github.com/chinmaya0011/ai-github-chatbot",
      programmingLanguage: ["JavaScript", "Next.js", "Express.js", "OpenAI API"],
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#booksaathi`,
      name: "BookSaathi SaaS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "A multi-tenant practice management SaaS featuring appointment management, real-time updates with Socket.IO, and integrated payment workflows.",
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
      className={`${ibmPlexSans.variable} ${jetBrainsMono.variable} font-sans`}
      suppressHydrationWarning
    >
      <head>
        <link rel="image_src" href={`${siteUrl}/chinmaya-portrait.jpg`} />
        <meta name="thumbnail" content={`${siteUrl}/chinmaya-portrait.jpg`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAF9F6] text-[#171717] font-sans antialiased selection:bg-[#365CF5]/15 selection:text-[#171717] relative"
      >
        <ScrollProgress />
        <CookieConsent />
        <SmoothScroll>
          <AnimatedBackground />
          <div className="relative z-10">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
