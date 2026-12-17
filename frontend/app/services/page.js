import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesClient from "@/components/services/ServicesClient";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "Services",
  description:
    "Full-stack development (React, Next.js, Node.js, MongoDB), custom application development, authorized application security reviews, and AI & LLM security reviews by Chinmaya Kumar Mishra.",
  alternates: {
    canonical: `${siteUrl}/services`,
  },
  openGraph: {
    title: "Services | Chinmaya Kumar Mishra",
    description:
      "Full-stack development, application development, authorized application security reviews, and AI & LLM security reviews.",
    url: `${siteUrl}/services`,
    siteName: "Chinmaya Kumar Mishra Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/chinmaya-kumar-mishra-portrait.png`,
        width: 824,
        height: 1024,
        alt: "Chinmaya Kumar Mishra — Full-Stack Developer & AppSec",
      },
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Full-Stack Development & Application Security Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Chinmaya Kumar Mishra",
    description:
      "Full-stack development, custom application fixes, authorized AppSec reviews, and AI & LLM security.",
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
      name: "Chinmaya Kumar Mishra — Engineering & Application Security Services",
      url: `${siteUrl}/services`,
      image: `${siteUrl}/chinmaya.png`,
      priceRange: "$$",
      telephone: "+91 7077835119",
      email: "imchinu17@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhubaneswar",
        addressRegion: "Odisha",
        addressCountry: "IN"
      },
      provider: {
        "@type": "Person",
        name: "Chinmaya Kumar Mishra",
        url: `${siteUrl}/`
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Freelance Engineering & Security Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Full-Stack Development",
              description:
                "Business websites, web applications, SaaS platforms, admin dashboards, backend APIs, database integration, deployment and maintenance."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Application Development",
              description:
                "Custom application development, frontend and backend builds, third-party API integrations, improvements, and bug fixing."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Application Security",
              description:
                "Authorized web application security reviews, API security testing, authentication and authorization reviews, IDOR/BOLA testing, OWASP Top 10 assessments, and secure code review."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI & LLM Security",
              description:
                "Authorized AI application security reviews, prompt injection testing, RAG security reviews, data leakage analysis, and AI tool-calling authorization checks."
            }
          }
        ]
      }
    }
  ]
};

export default function ServicesPage() {
  return (
    <div className="min-h-dvh bg-transparent text-[#171717] selection:bg-[#365CF5]/15 selection:text-[#171717]">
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
