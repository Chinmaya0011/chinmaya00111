import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Server,
  ArrowRight,
  ChevronLeft,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "Security Engineering & Architecture | Chinmaya Kumar Mishra",
  description:
    "Technical documentation of the real application security controls, cryptographic verification gates, and browser hardening implemented across this website.",
  alternates: {
    canonical: "https://www.chinmayakumarmishra.sbs/security",
  },
};

export default function SecurityPage() {
  const securityControls = [
    {
      category: "ACCESS CONTROL & FILE DELIVERY",
      icon: KeyRound,
      items: [
        {
          name: "Single-Use CSPRNG Resume Links",
          desc: "Private PDFs live outside web root in private/resumes/ and require an active OTP session plus a 64-char single-use token issued via /api/resume/grant that burns on first read.",
        },
        {
          name: "Validated Inquiry Endpoint",
          desc: "Submissions via /api/inquiries enforce server-side sanitization, RFC 5322 normalization, honeypot checks, and rate limiting.",
        },
        {
          name: "Constant-Time Comparison & HMAC",
          desc: "Sensitive comparisons use crypto.timingSafeEqual; session digests are signed with HMAC-SHA256.",
        },
      ],
    },
    {
      category: "API DEFENSE-IN-DEPTH",
      icon: Server,
      items: [
        {
          name: "Input Normalization & Body Caps",
          desc: "Enforces Content-Type: application/json and 10KB payload caps.",
        },
        {
          name: "Sliding Window Rate Limiting",
          desc: "Throttles IP addresses and destinations to mitigate brute-force and flooding.",
        },
        {
          name: "Fail-Safe Error Handling",
          desc: "Suppresses internal paths, queries, and stack traces in API responses.",
        },
      ],
    },
    {
      category: "BROWSER HARDENING",
      icon: ShieldCheck,
      items: [
        {
          name: "Strict-Transport-Security (HSTS)",
          desc: "max-age=63072000; includeSubDomains; preload.",
        },
        {
          name: "Content-Security-Policy (CSP)",
          desc: "Disables object-src 'none' and framing via frame-ancestors 'none'.",
        },
        {
          name: "MIME & Framing Defenses",
          desc: "Enforces X-Content-Type-Options: nosniff and X-Frame-Options: DENY.",
        },
      ],
    },
    {
      category: "DATA PROTECTION",
      icon: Lock,
      items: [
        {
          name: "HttpOnly, Secure, SameSite=Strict Cookies",
          desc: "Verified session tokens stay server-bound and inaccessible to client scripts.",
        },
        {
          name: "IP & Email Masking",
          desc: "Audit logs anonymize client IP prefixes and verified sessions expire automatically after 5 minutes.",
        },
        {
          name: "Zero Tracking by Default",
          desc: "No non-essential telemetry runs without explicit user consent.",
        },
      ],
    },
  ];

  const headersList = [
    { name: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload", status: "ENFORCED" },
    { name: "X-Content-Type-Options", value: "nosniff", status: "ENFORCED" },
    { name: "X-Frame-Options", value: "DENY", status: "ENFORCED" },
    { name: "Referrer-Policy", value: "strict-origin-when-cross-origin", status: "ENFORCED" },
    { name: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()", status: "ENFORCED" },
    { name: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self';", status: "ENFORCED" },
    { name: "Cross-Origin-Opener-Policy", value: "same-origin", status: "ENFORCED" },
    { name: "Cross-Origin-Resource-Policy", value: "same-origin", status: "ENFORCED" },
    { name: "X-XSS-Protection", value: "0 (Modern CSP standard)", status: "ENFORCED" },
  ];

  return (
    <div className="min-h-dvh bg-transparent text-white selection:bg-white/25 selection:text-white">
      <Navbar />

      <main className="pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href="/"
              className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-terminal text-zinc-400 hover:text-white transition-colors mb-4 group"
            >
              <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Portfolio</span>
            </Link>

            <h1 className="heading-optical text-3xl sm:text-5xl font-semibold text-white tracking-wide font-array mb-3">
              Platform Security <span className="font-aktura font-normal tracking-normal text-zinc-200">Posture</span>
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base max-w-[60ch] leading-relaxed font-sans">
              Server-side access controls, cryptographic verification gates, and HTTP security headers enforced across this domain.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-zinc-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center shrink-0">
                  <Layers aria-hidden="true" className="w-4 h-4" />
                </div>
                <span className="font-terminal text-xs font-bold text-white uppercase tracking-wider">
                  Secure File Delivery Flow
                </span>
              </div>
              <span className="text-[11px] font-terminal text-white bg-zinc-900 px-2.5 py-1 rounded border border-zinc-700 font-bold uppercase">
                Verified
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center">
              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800">
                <span className="text-[11px] font-terminal text-zinc-500 block mb-1">01</span>
                <span className="text-xs font-bold text-white block font-mono">Client Request</span>
                <span className="text-[11px] text-zinc-400 block mt-1">Variant Selection</span>
              </div>

              <div aria-hidden="true" className="items-center justify-center text-white font-terminal text-sm hidden md:flex">
                →
              </div>

              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800">
                <span className="text-[11px] font-terminal text-zinc-500 block mb-1">02</span>
                <span className="text-xs font-bold text-white block font-mono">Next.js API Gate</span>
                <span className="text-[11px] text-zinc-400 block mt-1">Whitelist Lookup</span>
              </div>

              <div aria-hidden="true" className="items-center justify-center text-white font-terminal text-sm hidden md:flex">
                →
              </div>

              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800">
                <span className="text-[11px] font-terminal text-zinc-500 block mb-1">03</span>
                <span className="text-xs font-bold text-white block font-mono">Hardened Stream</span>
                <span className="text-[11px] text-zinc-400 block mt-1">Disposition Headers</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {securityControls.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.category}
                  className="p-6 sm:p-7 rounded-xl bg-[#111114] border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 pb-4 mb-5 border-b border-zinc-800">
                      <div className="w-9 h-9 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0 border border-zinc-700">
                        <Icon aria-hidden="true" className="w-4 h-4" />
                      </div>
                      <h2 className="text-xs sm:text-sm font-terminal font-bold text-white uppercase tracking-wider">
                        {pillar.category}
                      </h2>
                    </div>

                    <div className="space-y-4">
                      {pillar.items.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <h3 className="text-sm font-semibold text-white font-array tracking-wide flex items-center gap-2">
                            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white" />
                            <span>{item.name}</span>
                          </h3>
                          <p className="text-xs text-zinc-400 font-sans leading-relaxed pl-3.5">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-zinc-800">
              <h2 className="text-xl sm:text-2xl font-semibold text-white font-array tracking-wide">
                Configured Security Headers
              </h2>
              <span className="text-xs font-terminal text-white bg-zinc-900 px-3 py-1 rounded border border-zinc-700 self-start sm:self-auto font-bold uppercase">
                Enforced
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-terminal text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400">
                    <th className="pb-3 font-semibold uppercase tracking-wider pr-4">Header</th>
                    <th className="pb-3 font-semibold uppercase tracking-wider pr-4">Policy Value</th>
                    <th className="pb-3 font-semibold uppercase tracking-wider text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {headersList.map((h) => (
                    <tr key={h.name}>
                      <td className="py-3.5 font-bold text-white pr-4">{h.name}</td>
                      <td className="py-3.5 text-zinc-300 break-all pr-4">{h.value}</td>
                      <td className="py-3.5 text-right font-bold text-white whitespace-nowrap">{h.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-terminal font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                VULNERABILITY DISCLOSURE
              </span>
              <h3 className="text-xl font-semibold font-array tracking-wide mb-1 text-white">
                Discovered a potential vulnerability?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
                Responsible reports are reviewed promptly under safe-harbor guidelines.
              </p>
            </div>

            <Link
              href="/security/disclosure"
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-[#09090B] font-mono text-xs sm:text-sm font-bold tracking-wide transition-colors shrink-0 flex items-center gap-2"
            >
              <span>Disclosure Policy</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
