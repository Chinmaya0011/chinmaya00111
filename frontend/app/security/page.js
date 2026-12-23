import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ChevronLeft, ArrowRight, Check } from "lucide-react";

const siteUrl = "https://www.chinmayakumarmishra.sbs";

export const metadata = {
  title: "Security | Chinmaya Kumar Mishra",
  description:
    "How this portfolio is protected in practice and the application security areas Chinmaya Kumar Mishra works on and continues learning.",
  alternates: {
    canonical: `${siteUrl}/security`,
  },
};

const sitePractices = [
  {
    title: "Gated Resume & Contact Details",
    detail:
      "My resume files stay outside the public folder in private storage, and direct email or phone details aren't exposed in client code. Visitors verify their email with a 6-digit code before unlocking them, and resume links expire after a single use.",
  },
  {
    title: "Short-Lived Sessions",
    detail:
      "Verification sessions are stored in HttpOnly, SameSite=Strict cookies and automatically expire after 5 minutes so access doesn't stay open indefinitely.",
  },
  {
    title: "Form Validation & Rate Limiting",
    detail:
      "Contact and service inquiry routes check JSON payloads on the server, strip HTML angle brackets, include a hidden honeypot field, and apply IP and email rate limits to reduce spam.",
  },
  {
    title: "Minimal Tracking",
    detail:
      "No third-party ad trackers or analytics scripts run by default. Server logs only keep masked email and IP references needed for rate limiting.",
  },
];

const focusAreas = [
  "Web Application Security",
  "API Security",
  "Cloud Security",
  "AI & RAG Application Security",
  "SBOM & Supply Chain Security",
  "Infrastructure as Code (IaC)",
];

const headersList = [
  {
    name: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    name: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    name: "X-Frame-Options",
    value: "DENY",
  },
  {
    name: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    name: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    name: "Content-Security-Policy",
    value: "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self';",
  },
  {
    name: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    name: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
  {
    name: "X-XSS-Protection",
    value: "0",
  },
];

export default function SecurityPage() {
  return (
    <div className="min-h-dvh bg-transparent text-white selection:bg-white selection:text-[#050505]">
      <Navbar />

      <main className="pt-28 pb-20 sm:pt-32 sm:pb-24">
        <div className="w-full max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-9 rounded-[2px] bg-[#050505]/82 backdrop-blur-[3px] border border-zinc-800/80">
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

          <header className="pb-8 border-b border-zinc-800">
            <h1 className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white font-display tracking-tight leading-[1.08] mb-4">
              Security <span className="text-zinc-400">Notes</span>
            </h1>

            <p className="text-[15px] sm:text-base text-zinc-300 font-sans leading-relaxed max-w-[60ch]">
              A straightforward look at how I handle security on this website and what
              I&apos;m currently learning while building software and cybersecurity tools.
            </p>
          </header>

          <div className="divide-y divide-zinc-800/80">
            {/* Personal Context */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Why I Care About It
                </h2>
              </div>

              <div className="space-y-4 text-[15px] text-zinc-300 font-sans leading-[1.75]">
                <p>
                  I started out building websites and Android apps for over 30 local and
                  remote clients, then worked on production full-stack systems at MetaDee
                  AI before joining a bootstrapped cybersecurity SaaS startup as a
                  Founding Engineer.
                </p>
                <p>
                  Working on a real security product changed how I write code. I stopped
                  treating security as a final checklist and started paying attention to
                  where apps actually break—access checks, session boundaries, data
                  exposure, and third-party integrations.
                </p>
              </div>
            </section>

            {/* Practical Controls on This Site */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  How This Site Works
                </h2>
              </div>

              <div className="space-y-5">
                {sitePractices.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 sm:p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800"
                  >
                    <h3 className="text-sm sm:text-base font-semibold text-white font-display tracking-tight mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Focus & Learning Areas */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Areas I&apos;m Learning
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-[15px] text-zinc-300 font-sans leading-[1.75]">
                  I don&apos;t claim to know everything in security—I&apos;m learning
                  every day by building real products, fixing bugs, and studying how
                  modern web and AI applications behave under abuse:
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 p-3 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-xs sm:text-sm text-zinc-200 font-sans"
                    >
                      <Check aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* HTTP Headers Reference */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Response Headers
                </h2>
                <span className="font-terminal text-xs text-zinc-500 block mt-1">
                  next.config.js
                </span>
              </div>

              <div className="rounded-[2px] bg-[#0B0B0D] border border-zinc-800 p-4 sm:p-5 overflow-x-auto">
                <table className="w-full text-left font-terminal text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-400">
                      <th className="pb-2.5 font-semibold uppercase tracking-wider pr-4">
                        Header
                      </th>
                      <th className="pb-2.5 font-semibold uppercase tracking-wider">
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {headersList.map((h) => (
                      <tr key={h.name}>
                        <td className="py-3 font-medium text-white pr-4 whitespace-nowrap">
                          {h.name}
                        </td>
                        <td className="py-3 text-zinc-400 break-all">{h.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Reporting */}
            <section className="py-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-3 md:gap-10">
              <div className="md:sticky md:top-24 self-start">
                <h2 className="text-lg font-semibold text-white font-display tracking-tight">
                  Found a Bug?
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-[15px] text-zinc-300 font-sans leading-[1.75]">
                  If you spot a bug or security issue on this site, please share it
                  responsibly. I appreciate honest feedback and review every report
                  promptly.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/security/disclosure"
                    className="min-h-[42px] px-5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-display font-semibold uppercase text-xs tracking-wider transition-colors inline-flex items-center gap-2"
                  >
                    <span>Disclosure Guidelines</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/#contact?topic=Security%20Disclosure%20%2F%20Privacy%20Inquiry"
                    className="min-h-[42px] px-4 py-2 rounded-[2px] bg-[#0B0B0D] hover:bg-zinc-900 border border-zinc-800 hover:border-white text-white font-display font-semibold uppercase text-xs tracking-wider transition-colors inline-flex items-center"
                  >
                    Report via Contact
                  </Link>
                </div>
              </div>
            </section>
          </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
