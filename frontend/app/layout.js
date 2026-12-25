import AnimatedBackground from "@/components/AnimatedBackground";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import CookieConsent from "@/components/CookieConsent";
import { AmbientMotionProvider } from "@/components/AmbientMotionContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { ToastProvider } from "@/components/ToastContext";
import ThemeCornerControl from "@/components/ThemeCornerControl";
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
    default: "Chinmaya Kumar Mishra | Full-Stack & Application Security Engineer",
    template: "%s | Chinmaya Kumar Mishra",
  },
  description:
    "Chinmaya Kumar Mishra is a Full-Stack Developer and Application Security Engineer in Bhubaneswar, India, building Next.js/Express.js products and working across web, API, cloud, and AI/RAG security.",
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
    title: "Chinmaya Kumar Mishra | Full-Stack & Application Security Engineer",
    description:
      "Full-Stack Developer & Application Security Engineer building web apps, APIs, cybersecurity SaaS products, and exploring AI/RAG security.",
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
    title: "Chinmaya Kumar Mishra | Full-Stack & Application Security Engineer",
    description:
      "Full-stack engineering, web & API security, and AI/RAG security.",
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
        "Full-Stack Developer",
        "Application Security Engineer",
        "Founding Engineer",
      ],
      description:
        "Chinmaya Kumar Mishra is a Full-Stack Developer and Application Security Engineer based in Bhubaneswar, Odisha, India, building web applications, APIs, cybersecurity SaaS products, and exploring AI/RAG security.",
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
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#github-scanner`,
      name: "GitHub Security Scanner",
      applicationCategory: "SecurityApplication",
      description:
        "Scans connected GitHub repositories to find vulnerabilities in source code and run automated static analysis checks from a unified dashboard.",
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#ai-github-assistant`,
      name: "AI GitHub Repository Chatbot",
      applicationCategory: "DeveloperApplication",
      description:
        "Connects directly as a GitHub App so developers can chat with their repository code and receive fix suggestions and remediation guidance.",
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${siteUrl}/#booksaathi`,
      name: "BookSaathi",
      description:
        "A multi-profession SaaS platform where professionals create personalized booking links and share them with customers for easy appointment booking.",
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Space+Grotesk:wght@500;600;700&display=swap"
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
        className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--accent-contrast)] relative transition-colors duration-300"
      >
        <ThemeProvider>
          <ToastProvider>
            <AmbientMotionProvider>
              <ScrollProgress />
              <CookieConsent />
              <ThemeCornerControl />
              <SmoothScroll>
                <AnimatedBackground />
                <div className="relative z-10">{children}</div>
              </SmoothScroll>
            </AmbientMotionProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
