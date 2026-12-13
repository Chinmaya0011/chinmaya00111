import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import Projects from "@/components/Projects";
import SecurityArchitecture from "@/components/SecurityArchitecture";
import SecurityWriting from "@/components/SecurityWriting";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { fetchPortfolio, fetchBlogPosts } from "@/lib/api";

export const metadata = {
  title: "Chinmaya Kumar Mishra | AI Application Security Engineer & Full-Stack Engineer",
  description:
    "Portfolio of Chinmaya Kumar Mishra — AI Application Security Engineer and Full-Stack Engineer building secure web systems, Semgrep AST tooling, and LLM-driven vulnerability workflows.",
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
    <div className="min-h-screen bg-transparent text-[#171717]">
      <Navbar personalInfo={portfolio.personalInfo} />
      <main className="relative">
        <Hero personalInfo={portfolio.personalInfo} />
        <About
          personalInfo={portfolio.personalInfo}
          education={portfolio.education}
          certifications={portfolio.certifications}
        />
        <Skills expertiseAreas={portfolio.expertiseAreas} />
        <InteractiveTerminal personalInfo={portfolio.personalInfo} />
        <Projects projects={portfolio.projects} />
        <SecurityArchitecture />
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
