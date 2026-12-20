import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesClient from "@/components/services/ServicesClient";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "Services",
  description:
    "Authorized application security reviews, AI & LLM security reviews, and hardened full-stack development (React, Next.js, Node.js, MongoDB) by Chinmaya Kumar Mishra.",
  alternates: {
    canonical: `${siteUrl}/services`,
  },
  openGraph: {
    title: "Services | Chinmaya Kumar Mishra",
    description:
      "Authorized application security reviews, AI & LLM security reviews, and full-stack development.",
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
      telephone: "+91 7077835119",
      email: "imchinu17@gmail.com",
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
              name: "Application Security",
              description:
                "Authorized web application security reviews, API security testing, authentication and authorization reviews, IDOR/BOLA testing, OWASP Top 10 assessments, and secure code review.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI & LLM Security",
              description:
                "Authorized AI application security reviews, prompt injection testing, RAG security reviews, data leakage analysis, and AI tool-calling authorization checks.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Full-Stack Development",
              description:
                "Business websites, web applications, SaaS platforms, admin dashboards, backend APIs, database integration, deployment and maintenance.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Application Development",
              description:
                "Custom application development, frontend and backend builds, third-party API integrations, improvements, and bug fixing.",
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
