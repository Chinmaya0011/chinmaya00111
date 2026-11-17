import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InfiniteMarquee from "@/components/ui/InfiniteMarquee";
import Statistics from "@/components/Statistics";
import About from "@/components/About";
import Skills from "@/components/Skills";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import SecurityArchitecture from "@/components/SecurityArchitecture";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Chinmaya Kumar Mishra | Full Stack Developer & Application Security in Odisha, India",
  description:
    "Chinmaya Kumar Mishra is a Full Stack Developer based in Ganjam, Odisha, India, specializing in React, Next.js, Node.js, MERN Stack development, REST APIs, and Application Security. Explore modern web development projects and secure application engineering.",
  alternates: {
    canonical: "https://www.chinmayakumarmishra.sbs/",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent text-[#171717] selection:bg-[#3B5BFF]/15 selection:text-[#3B5BFF]">
      <Navbar />
      <main className="relative">
        <Hero />
        <InfiniteMarquee />
        <Statistics />
        <About />
        <Skills />
        <InteractiveTerminal />
        <Services />
        <Projects />
        <SecurityArchitecture />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
