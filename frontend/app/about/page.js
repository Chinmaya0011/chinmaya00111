import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ChevronLeft, ArrowRight, Check } from "lucide-react";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "About | From Civil Engineering to Building Technology",
  description:
    "The story of Chinmaya Kumar Mishra — transitioning from Civil Engineering at PMEC to full-stack engineering, independent client delivery, and cybersecurity.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: "About Chinmaya Kumar Mishra | From Civil Engineering to Building Technology",
    description:
      "From a Civil Engineering degree in 2021 to full-stack engineering, client product delivery, and application & AI security.",
    url: `${siteUrl}/about`,
    siteName: "Chinmaya Kumar Mishra Portfolio",
    locale: "en_IN",
    type: "article",
  },
};

const securityDomains = [
  "Web Application Security",
  "API Security",
  "Cloud Security",
  "AI Application Security",
  "SBOM & Software Supply Chain Security",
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
          {/* Header */}
          <header className="pb-9 mb-10 border-b border-zinc-800">
            <Link
              href="/"
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-terminal text-zinc-400 hover:text-white transition-colors mb-6 group"
            >
              <ChevronLeft
                aria-hidden="true"
                className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform"
              />
              <span>Back to Portfolio</span>
            </Link>

            <h1 className="heading-optical text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-white font-display tracking-tight leading-[1.1] mb-5 max-w-[22ch]">
              From Civil Engineering to{" "}
              <span className="text-zinc-400">Building Technology</span>
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-terminal uppercase tracking-wider text-zinc-400">
              <span className="text-white">Chinmaya Kumar Mishra</span>
              <span aria-hidden="true">/</span>
              <span>Bhubaneswar, India</span>
              <span aria-hidden="true">/</span>
              <span>2021 – Present</span>
            </div>
          </header>

          {/* Opening Chapter */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 pb-11">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                Origins — 2021–2022
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                My journey into technology wasn&apos;t planned. It was a journey of
                curiosity, experimentation, unexpected challenges, and continuously
                figuring out what I really wanted to do.
              </p>

              <p>
                I graduated in 2021 from Parala Maharaja Engineering College (PMEC), with
                a degree in Civil Engineering. However, during that time, I realized that
                traditional civil engineering work, particularly onsite work, wasn&apos;t
                the right fit for me. I wasn&apos;t comfortable with the working
                environment and realized that my interests were somewhere else.
              </p>

              <p>
                In 2022, I started preparing for banking and government examinations. I
                appeared for around five to six exams, but gradually understood that this
                wasn&apos;t the career I wanted either.
              </p>

              <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-medium leading-relaxed">
                I was looking for something different. Something where I could build,
                experiment, solve problems, and create something of my own.
              </div>
            </div>
          </section>

          {/* 2022 */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                Discovering Technology — 2022
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                Around this time, I started becoming curious about technology. I wanted to
                understand how websites worked, how applications were built, and how
                people turned ideas into actual products.
              </p>

              <p>
                In October 2022, I discovered an HTML course on CodeWithHarry&apos;s
                YouTube channel. That small discovery changed the direction of my career.
              </p>

              <p>
                I started learning HTML, CSS, and JavaScript. Initially, JavaScript was
                challenging, but instead of giving up, I kept learning through different
                YouTube tutorials and experimenting with small projects.
              </p>

              <p>
                For the first time, I genuinely enjoyed what I was learning. I realized
                that building things with technology was something I wanted to pursue
                seriously.
              </p>
            </div>
          </section>

          {/* Communication and Confidence */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                A Challenge Beyond Coding — Communication and Confidence
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                While learning technology, I also realized that I had another challenge
                to overcome: communication.
              </p>

              <p>
                My English-speaking skills weren&apos;t strong, and I often struggled to
                express my thoughts clearly. Even when I understood something technically,
                explaining it confidently to another person wasn&apos;t always easy.
              </p>

              <p>
                I sometimes felt that my communication skills and lack of confidence put
                me at a disadvantage, especially when comparing myself with people who
                could communicate fluently in English.
              </p>

              <p>
                This became more noticeable when I started interacting with clients,
                participating in professional discussions, and working with experienced
                developers.
              </p>

              <p>But I didn&apos;t want my communication skills to define my limitations.</p>

              <p>
                I gradually understood that being a good engineer isn&apos;t just about
                writing code. It&apos;s also about communicating ideas, understanding
                people, asking the right questions, and explaining technical decisions.
              </p>

              <p>
                I&apos;m still working on my English, communication, and confidence.
                It&apos;s an ongoing process, and I believe improvement comes from
                consistent practice and real-world experience.
              </p>

              <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-medium leading-relaxed">
                I may not always express everything perfectly, but I never want that to
                stop me from learning, building, or sharing my ideas.
              </div>
            </div>
          </section>

          {/* 2023 */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                A Setback That Taught Me a Lesson — 2023
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                In March 2023, I enrolled in a six-month online development program that
                promised 100% placement assistance.
              </p>

              <p>
                Unfortunately, the experience was disappointing. The learning structure was
                poor, the teaching wasn&apos;t effective, and there was no proper
                roadmap. Eventually, the company disappeared without delivering what it
                had promised.
              </p>

              <p>
                They later asked for additional money in exchange for a placement
                opportunity, but considering my financial situation, I decided not to pay.
              </p>

              <p>Looking back, I&apos;m actually grateful that I trusted my judgment.</p>

              <p>
                Instead of waiting for someone to create opportunities for me, I decided
                to learn independently. I started focusing on frontend development,
                backend development, databases, and the fundamentals of building complete
                applications.
              </p>
            </div>
          </section>

          {/* 2024 */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                My First Job and Starting Something of My Own — 2024
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                In February 2024, I landed my first opportunity as a Frontend Developer
                Intern at a remote startup, earning ₹8,000 per month.
              </p>

              <p>
                It was my first professional experience, and it helped me understand how
                development work happens outside tutorials.
              </p>

              <p>
                After six months, in August 2024, I decided to take another risk. I left
                the internship and started my own small web development service business.
              </p>

              <p>
                I began reaching out to local business owners using Google Maps, making
                cold calls, and explaining how websites could help their businesses.
              </p>

              <p>After approximately 40 calls, I finally got my first client.</p>

              <p>
                It was a restaurant owner who trusted me with the opportunity to build a
                website for their business. I delivered the project for ₹15,000.
              </p>

              <p>
                That first client gave me something more valuable than money: confidence.
              </p>

              <p>
                I continued reaching out to businesses, building relationships, and
                delivering websites and Android applications for different clients.
              </p>

              <div>
                <p className="mb-3">
                  Over time, I worked on projects for businesses including:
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
                    and others
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-semibold leading-relaxed">
                Eventually, I had delivered more than 30 client projects.
              </div>

              <p>
                I was handling everything myself, from understanding client requirements
                to designing, developing, and delivering products. I also started
                incorporating AI into my development workflow to work more efficiently.
              </p>

              <p>
                It was a valuable experience in learning how to build products and work
                directly with real customers. More importantly, it pushed me to
                communicate with people, understand their requirements, and become more
                confident in professional conversations.
              </p>
            </div>
          </section>

          {/* 2025 */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                Moving Beyond Just Web Development — 2025
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                Despite building projects and earning through development, I started
                thinking about the future.
              </p>

              <p>
                AI was improving rapidly, and I realized that relying only on traditional
                website development might not be enough in the long run.
              </p>

              <p>
                I wanted to understand technology at a deeper level, become more capable,
                and work on more complex products.
              </p>

              <p>So, I started applying for full-time opportunities.</p>

              <p>In 2025, I joined MetaDee AI as a Full-Stack Developer.</p>

              <p>
                This was an important chapter in my professional journey. I worked on
                both frontend and backend development and got the opportunity to
                contribute to a real-world product alongside experienced engineers.
              </p>

              <p>
                I learned how actual software products are developed, maintained, and
                scaled. I worked on payment gateway integrations, real-time chat and
                communication systems, management features, AWS, cloud infrastructure, and
                several other technologies.
              </p>

              <p>
                For the first time, I experienced the complete development lifecycle of a
                production product.
              </p>

              <p>
                However, in July 2025, the company went through a major layoff, affecting
                around 70% of its workforce, including me.
              </p>

              <p>
                It was unexpected and emotionally stressful. Losing a job where I was
                learning so much wasn&apos;t easy.
              </p>

              <p>But I didn&apos;t want that experience to stop my progress.</p>

              <p>
                I continued improving my skills, preparing for interviews, and looking
                for new opportunities.
              </p>
            </div>
          </section>

          {/* Cybersecurity */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                Entering the World of Cybersecurity
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>
                During this period, one of my previous clients reached out with another
                opportunity.
              </p>

              <p>
                They wanted me to redesign a landing page for a business project.
                Although the initial suggestion was to use WordPress, I proposed building
                it with Next.js instead.
              </p>

              <p>
                They trusted my technical judgment, and I successfully delivered the
                project.
              </p>

              <p>
                They were impressed with my work and offered me an opportunity to join
                their bootstrapped startup as a Founding Engineer.
              </p>

              <p>The company was building a cybersecurity SaaS product.</p>

              <p>
                I joined the team and initially worked on frontend development, building
                dashboards and product interfaces. After around three months, I also
                started contributing to backend development using Express.js.
              </p>

              <p>This experience introduced me to an entirely new domain.</p>

              <div>
                <p className="mb-3">
                  Alongside full-stack engineering, I started learning about application
                  and product security, including:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {securityDomains.map((domain) => (
                    <li
                      key={domain}
                      className="flex items-start gap-2.5 p-3 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-xs sm:text-sm text-zinc-200 font-sans"
                    >
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-white shrink-0 mt-0.5"
                      />
                      <span>{domain}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p>
                Working on a real cybersecurity product helped me understand that
                building software and securing software are two different but deeply
                connected disciplines.
              </p>

              <p>
                Since the company was bootstrapped and operating with limited resources,
                the compensation was not always financially sustainable for me. I
                discussed taking another job alongside my responsibilities, and the
                founder was supportive.
              </p>

              <p>
                I&apos;ve continued contributing to the cybersecurity product while also
                exploring other professional opportunities.
              </p>
            </div>
          </section>

          {/* Today */}
          <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-11 border-t border-zinc-800/80">
            <div className="md:sticky md:top-24 self-start">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-display tracking-tight leading-snug">
                Where I Am Today
              </h2>
            </div>

            <div className="space-y-5 text-[15px] sm:text-base text-zinc-300 font-sans leading-[1.78]">
              <p>Today, I see myself as more than just a Full-Stack Developer.</p>

              <p>
                I&apos;m continuously exploring the intersection of software engineering,
                application security, and artificial intelligence.
              </p>

              <p>
                I&apos;m currently deepening my understanding of AI applications,
                particularly RAG (Retrieval-Augmented Generation), and working toward
                understanding how these systems can be secured.
              </p>

              <p>
                My long-term interest is in AI Security, especially understanding how
                AI-powered applications and agents can be attacked, tested, and
                protected.
              </p>

              <p>
                I don&apos;t consider my journey complete. In fact, I feel like I&apos;m
                still at the beginning of something much bigger.
              </p>

              <p>
                I started with a Civil Engineering degree, explored government
                examinations, learned development independently, built a small service
                business, experienced corporate work and layoffs, and eventually found
                myself working in cybersecurity.
              </p>

              <p>
                I&apos;ve also had to work on things beyond technical skills, including
                communication, English, and confidence. These are still part of my
                growth.
              </p>

              <p>Every phase taught me something different.</p>

              <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-white font-semibold leading-relaxed">
                I&apos;m still curious, still learning, and still building.
              </div>

              <p>And I want to keep creating things that solve real problems.</p>
            </div>
          </section>

          {/* Closing Actions */}
          <div className="pt-9 border-t border-zinc-800 flex flex-wrap items-center gap-3">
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
        </article>
      </main>

      <Footer />
    </div>
  );
}
