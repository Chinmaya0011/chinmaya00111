import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import SecurityWriting from "@/components/SecurityWriting";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { fetchPortfolio, fetchBlogPosts } from "@/lib/api";

export const metadata = {
  title: "Chinmaya Kumar Mishra | Application Security Engineer & Security Researcher",
  description:
    "Portfolio of Chinmaya Kumar Mishra — Application Security Engineer and Security Researcher focused on vulnerability analysis, API security, SAST workflows, and LLM security.",
  alternates: {
    canonical: "https://www.chinmayakumarmishra.sbs/",
  },
};

export default async function Home() {
  const [portfolio, blogPosts] = await Promise.all([
    fetchPortfolio(),
    fetchBlogPosts(),
  ]);

  return (
    <div className="min-h-dvh bg-transparent text-white overflow-x-clip">
      <Navbar personalInfo={portfolio.personalInfo} />
      <main className="relative">
        <Hero personalInfo={portfolio.personalInfo} />
        <Projects projects={portfolio.projects} />
        <Skills expertiseAreas={portfolio.expertiseAreas} />
        <About
          personalInfo={portfolio.personalInfo}
          education={portfolio.education}
        />
        <SecurityWriting posts={blogPosts} />
        <Experience experiences={portfolio.experiences} />
        <Services
          servicesData={portfolio.servicesData}
          clientExperience={portfolio.clientExperience}
          servicesCta={portfolio.servicesCta}
        />
        <Contact
          personalInfo={portfolio.personalInfo}
          servicesCta={portfolio.servicesCta}
        />
      </main>
      <Footer personalInfo={portfolio.personalInfo} />
    </div>
  );
}
