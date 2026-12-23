import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesClient from "@/components/services/ServicesClient";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "Services",
  description:
    "Web & application development, authorized application security reviews, penetration testing, and AI application security by Chinmaya Kumar Mishra.",
  alternates: {
    canonical: `${siteUrl}/services`,
  },
  openGraph: {
    title: "Services | Chinmaya Kumar Mishra",
    description:
      "Web & application development, authorized application security reviews, penetration testing, and AI application security.",
    url: `${siteUrl}/services`,
    siteName: "Chinmaya Kumar Mishra Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/chinmaya-kumar-mishra-portrait.png`,
        width: 824,
        height: 1024,
        alt: "Chinmaya Kumar Mishra — Application Security Engineer & Security Researcher",
      },
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Application Security & Engineering Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Chinmaya Kumar Mishra",
    description:
      "Authorized AppSec reviews, AI & LLM security, and hardened full-stack development.",
    images: [`${siteUrl}/og-image.png`],
    creator: "@chinmaya00111",
  },
};

const servicesStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/services#service`,
      name: "Chinmaya Kumar Mishra — Application Security & Engineering Services",
      url: `${siteUrl}/services`,
      image: `${siteUrl}/chinmaya.png`,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhubaneswar",
        addressRegion: "Odisha",
        addressCountry: "IN",
      },
      provider: {
        "@type": "Person",
        name: "Chinmaya Kumar Mishra",
        url: `${siteUrl}/`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Application Security & Engineering Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Web & Application Development",
              description:
                "Custom web applications, SaaS platforms, admin dashboards, backend APIs, database integration, and ongoing maintenance.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Application Security",
              description:
                "Authorized application security reviews, authentication and authorization checks, and manual + Semgrep SAST code reviews.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Penetration Testing",
              description:
                "Authorized web application and API penetration testing covering OWASP Top 10, IDOR/BOLA, injection flaws, and business logic risks.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Application Security",
              description:
                "Secure AI feature implementation, RAG security with permission-scoped retrieval, and foundational prompt-injection and data-leakage checks.",
            },
          },
        ],
      },
    },
  ],
};

export default function ServicesPage() {
  return (
    <div className="min-h-dvh bg-transparent text-white selection:bg-white/25 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      <Navbar />
      <main className="relative">
        <ServicesClient />
      </main>
      <Footer />
    </div>
  );
}
