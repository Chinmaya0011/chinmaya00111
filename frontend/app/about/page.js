import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ArrowRight, Check } from "lucide-react";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "About | Chinmaya Kumar Mishra",
  description:
    "How Chinmaya Kumar Mishra went from a 2021 Civil Engineering degree at PMEC to delivering 30+ client projects, working at MetaDee AI, and building cybersecurity SaaS.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: "About | Chinmaya Kumar Mishra",
    description:
      "From Civil Engineering in 2021 to 30+ client builds, full-stack production engineering, and cybersecurity & AI security.",
    url: `${siteUrl}/about`,
    siteName: "Chinmaya Kumar Mishra Portfolio",
    locale: "en_IN",
    type: "profile",
  },
};

const securityDomains = [
  "Web Application Security",
  "API Security",
  "Cloud Security",
  "AI Application Security",
  "SBOM & Supply Chain Security",
  "Infrastructure as Code (IaC)",
];

const clientList = [
  "MughalMings",
  "Positive Vibes Salon",
  "DD Photography",
  "Aproadline",
  "VisualAura",
];

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-transparent text-white selection:bg-white selection:text-[#050505]">
      <Navbar />

      <main className="pt-28 pb-20 sm:pt-32 sm:pb-24">
        <article className="w-full max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-4 sm:p-9 rounded-[2px] bg-[#050505]/82 backdrop-blur-[3px] border border-zinc-800/80">
          <Link
            href="/"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-terminal text-zinc-400 hover:text-white transition-colors mb-7 group"
          >
            <ChevronLeft
              aria-hidden="true"
              className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to Portfolio</span>
          </Link>

          {/* Editorial Header with Portrait */}
          <header className="grid grid-cols-1 sm:grid-cols-[1fr_190px] gap-6 sm:gap-8 items-center pb-8 border-b border-zinc-800">
            <div>
              <h1 className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white font-display tracking-tight leading-[1.08] mb-4 max-w-[20ch]">
                From Civil Engineering to{" "}
                <span className="text-zinc-400">Building Technology</span>
              </h1>

              <p className="text-[15px] sm:text-base text-zinc-300 font-sans leading-relaxed mb-5 max-w-[54ch]">
                My path into technology wasn&apos;t planned—it grew out of curiosity,
                independent learning, 30+ client projects, and moving from full-stack
                engineering into cybersecurity and AI systems.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-terminal uppercase tracking-wider text-zinc-400">
                <span className="text-white">Chinmaya Kumar Mishra</span>
                <span aria-hidden="true">/</span>
                <span>B.Tech Civil, PMEC 2021</span>
                <span aria-hidden="true">/</span>
                <span>Bhubaneswar, India</span>
              </div>
            </div>

            <div className="w-[170px] sm:w-full mx-auto sm:mx-0">
              <div className="p-2 bg-[#0B0B0D] border border-zinc-800 rounded-[2px]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#020203]">
                  <Image
                    src="/chinmaya-kumar-mishra-portrait.png"
                    alt="Chinmaya Kumar Mishra"
                    fill
                    sizes="(max-width: 640px) 170px, 190px"
                    priority
                    className="object-cover object-top filter grayscale contrast-[1.12] hover:grayscale-0 hover:contrast-100 transition-[filter] duration-500 ease-out"
                  />
                </div>
              </div>
            </div>
          </header>

          {/* Key Highlights Strip */}
          <section
            aria-label="Key highlights"
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-zinc-800"
          >
            <div>
              <div className="text-base font-semibold text-white font-display tracking-tight">
                30+ Client Projects
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
                Websites &amp; Android apps built end-to-end
              </p>
            </div>
            <div>
              <div className="text-base font-semibold text-white font-display tracking-tight">
                MetaDee AI
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
                Production full-stack, payments &amp; AWS
              </p>
            </div>
            <div>
              <div className="text-base font-semibold text-white font-display tracking-tight">
                Founding Engineer
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
                Cybersecurity SaaS &amp; AI/RAG focus
              </p>
            </div>
          </section>

          {/* Editorial Timeline Ledger */}
          <div className="divide-y divide-zinc-800/80">
            {/* Origins */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Starting Out
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  2021 – 2022
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  I graduated in 2021 from Parala Maharaja Engineering College (PMEC) in
                  Civil Engineering, but quickly realized onsite civil work wasn&apos;t
                  the right fit. In 2022, I appeared for five to six banking and
                  government exams before accepting that my real interest was elsewhere.
                </p>
                <div className="p-4 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-medium">
                  I wanted something where I could build, experiment, solve problems, and
                  create things of my own.
                </div>
              </div>
            </section>

            {/* Discovering Tech */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Discovering Technology
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  Oct 2022
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  Curious about how websites and products worked, I found CodeWithHarry&apos;s
                  HTML course on YouTube in October 2022—a discovery that changed my
                  direction. I started learning HTML, CSS, and JavaScript through
                  tutorials and small builds, and for the first time genuinely enjoyed
                  what I was learning.
                </p>
              </div>
            </section>

            {/* Communication */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Communication &amp; Confidence
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  Mindset
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  Beyond code, my biggest hurdle was communication. My English wasn&apos;t
                  strong, and explaining technical ideas confidently to clients or
                  experienced engineers felt intimidating. Over time, I realized great
                  engineering is also about communicating clearly and asking the right
                  questions.
                </p>
                <div className="p-4 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-medium">
                  I&apos;m still improving my English and confidence through daily
                  practice—and I never want imperfection to stop me from building or
                  sharing ideas.
                </div>
              </div>
            </section>

            {/* 2023 */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Learning Independently
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  2023
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  In March 2023, I joined a six-month online program promising 100%
                  placement assistance, but the structure was poor and the company
                  disappeared—later asking for extra money for placement, which I
                  refused to pay. Trusting my judgment, I decided to learn frontend,
                  backend, and databases on my own.
                </p>
              </div>
            </section>

            {/* 2024 */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  First Job &amp; 30+ Clients
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  2024
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  In February 2024, I landed my first Frontend Developer Intern role at a
                  remote startup (₹8,000/month), learning how real software teams work.
                  Six months later, in August 2024, I left to start my own web service—making
                  roughly 40 cold calls via Google Maps to win my first ₹15,000
                  restaurant website client.
                </p>

                <p>
                  That first project gave me real confidence. Using AI tools to ship
                  faster and working directly with clients strengthened my communication
                  skills while I delivered websites and Android apps for businesses
                  including:
                </p>

                <div className="flex flex-wrap gap-2">
                  {clientList.map((client) => (
                    <span
                      key={client}
                      className="px-2.5 py-1 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-xs font-mono text-zinc-200"
                    >
                      {client}
                    </span>
                  ))}
                  <span className="px-2.5 py-1 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-xs font-mono text-zinc-400">
                    30+ projects total
                  </span>
                </div>
              </div>
            </section>

            {/* 2025 MetaDee AI */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  MetaDee AI &amp; Layoff
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  2025
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  With AI evolving fast, I wanted deeper product engineering experience
                  and joined MetaDee AI in 2025 as a Full-Stack Developer. Alongside
                  experienced engineers, I worked across payment gateways, real-time
                  chat, management workflows, and AWS infrastructure until a 70% company
                  layoff in July 2025. It was tough, but I kept preparing and moving
                  forward.
                </p>
              </div>
            </section>

            {/* Cybersecurity */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Entering Cybersecurity
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  Jul 2025 – Present
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  Soon after, a former client asked me to rebuild a landing page—I
                  proposed Next.js over WordPress, delivered it, and was invited to join
                  their bootstrapped cybersecurity SaaS startup as a Founding Engineer.
                  I built frontend dashboards and later Express.js APIs while learning
                  how building software connects with securing it across:
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {securityDomains.map((domain) => (
                    <li
                      key={domain}
                      className="flex items-center gap-2.5 p-3 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-xs sm:text-sm text-zinc-200 font-sans"
                    >
                      <Check aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
                      <span>{domain}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Because a bootstrapped startup has limited resources, I&apos;ve continued
                  contributing with the founder&apos;s support while staying open to
                  full-time roles.
                </p>
              </div>
            </section>

            {/* Today */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Where I Am Now
                </h2>
                <span className="font-terminal text-xs uppercase tracking-wider text-zinc-500 block mt-1">
                  Today
                </span>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  Today I work at the intersection of full-stack engineering,
                  application security, and AI—deepening my understanding of RAG
                  (Retrieval-Augmented Generation) and how AI applications and agents can
                  be tested and protected.
                </p>
                <div className="p-4 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-semibold">
                  From Civil Engineering and exam prep to 30+ client projects, startups,
                  and cybersecurity—I&apos;m still curious, still learning, and still
                  building.
                </div>
              </div>
            </section>
          </div>

          {/* Closing Actions */}
          <div className="pt-8 border-t border-zinc-800 flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="min-h-[44px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-display font-semibold uppercase text-xs tracking-wider transition-colors inline-flex items-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>

            <Link
              href="/services"
              className="min-h-[44px] px-5 py-2.5 rounded-[2px] bg-[#0B0B0D] hover:bg-zinc-900 border border-zinc-800 hover:border-white text-white font-display font-semibold uppercase text-xs tracking-wider transition-colors inline-flex items-center"
            >
              View Services
            </Link>
          </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
