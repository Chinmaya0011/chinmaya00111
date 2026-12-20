import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ShieldCheck, Mail, ChevronLeft, CheckCircle2, Lock } from "lucide-react";

export const metadata = {
  title: "Responsible Vulnerability Disclosure Policy | Chinmaya Kumar Mishra",
  description:
    "Responsible security disclosure guidelines, reporting instructions, scope, and communication timelines for security researchers.",
  alternates: {
    canonical: "https://www.chinmayakumarmishra.sbs/security/disclosure",
  },
};

export default function DisclosurePage() {
  return (
    <div className="min-h-dvh bg-transparent text-white selection:bg-white/25 selection:text-white">
      <Navbar />

      <main className="pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <Link
              href="/security"
              className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-terminal text-zinc-400 hover:text-white transition-colors mb-4 group"
            >
              <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Security Posture</span>
            </Link>

            <h1 className="heading-optical text-3xl sm:text-5xl font-semibold text-white tracking-wide font-array mb-4">
              Vulnerability <span className="font-aktura font-normal tracking-normal text-zinc-200">Disclosure</span> Policy
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-sans max-w-[60ch]">
              Responsible reporting guidelines, in-scope assets, and safe-harbor commitment.
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-array tracking-wide mb-4 flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="w-4 h-4 text-white" />
                <span>In-Scope Assets</span>
              </h2>

              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300 font-sans mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Primary Domain:</strong>{" "}
                    <code className="text-white font-mono">https://www.chinmayakumarmishra.sbs</code>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">API Routes:</strong>{" "}
                    <code className="text-white font-mono">/api/resume/*</code> and inquiry endpoints.
                  </span>
                </li>
              </ul>

              <h3 className="text-xs font-terminal uppercase tracking-wider text-zinc-400 font-bold mb-2">
                Out-of-Scope
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-400 font-sans list-disc pl-5">
                <li>Denial of Service (DoS / DDoS) or resource exhaustion.</li>
                <li>Social engineering or physical attacks.</li>
                <li>Accessing or modifying data belonging to other visitors.</li>
                <li>High-rate automated scanning that degrades uptime.</li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-array tracking-wide mb-4 flex items-center gap-2">
                <Mail aria-hidden="true" className="w-4 h-4 text-white" />
                <span>Reporting Channel</span>
              </h2>

              <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800 mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-terminal text-zinc-400 uppercase block">Security Contact</span>
                  <Link
                    href="/#contact?topic=Security%20Disclosure%20%2F%20Privacy%20Inquiry"
                    className="font-mono text-sm sm:text-base font-bold text-white hover:underline"
                  >
                    Unlock Direct Channel / Submit via Encrypted Gate
                  </Link>
                </div>
                <span className="text-xs font-terminal text-zinc-400">Email Verification Required</span>
              </div>

              <ul className="space-y-1.5 text-xs text-zinc-300 font-sans list-disc pl-5">
                <li>Vulnerability description and potential impact.</li>
                <li>Minimal reproduction steps or HTTP request/response PoC.</li>
                <li>Affected URL or API route.</li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800">
              <h2 className="text-lg sm:text-xl font-semibold text-white font-array tracking-wide mb-4 flex items-center gap-2">
                <Lock aria-hidden="true" className="w-4 h-4 text-white" />
                <span>Safe Harbor</span>
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                <p>
                  <strong className="text-white">Response SLA:</strong> Acknowledgment within 48 hours.
                </p>
                <p>
                  <strong className="text-white">Commitment:</strong> Good-faith research avoiding privacy violations and service disruption will not face legal action.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
