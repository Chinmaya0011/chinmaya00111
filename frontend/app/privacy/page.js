import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ShieldCheck, Lock, Mail, ChevronLeft, Clock, EyeOff } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Chinmaya Kumar Mishra",
  description:
    "Transparent explanation of personal data collection, verification purpose, session lifecycle, and zero-tracking commitment.",
  alternates: {
    canonical: "https://www.chinmayakumarmishra.sbs/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-transparent text-white selection:bg-white/25 selection:text-white">
      <Navbar />

      <main className="pt-28 pb-20 md:pt-32 md:pb-24 bg-[#050505]/78">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href="/"
              className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-terminal text-zinc-400 hover:text-white transition-colors mb-4 group"
            >
              <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Portfolio</span>
            </Link>

            <h1 className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight font-display mb-4">
              Privacy <span className="text-zinc-400">Policy</span>
            </h1>

            <p className="text-zinc-300 text-[15px] sm:text-base leading-relaxed font-sans max-w-[60ch]">
              Minimal data collection, strict verification boundaries, and zero third-party tracking.
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <h2 className="text-lg font-semibold text-white font-display tracking-tight mb-3 flex items-center gap-2">
                <Lock aria-hidden="true" className="w-4 h-4 text-white" />
                <span>1. Data Collected</span>
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-zinc-300 font-sans">
                <li>
                  <strong className="text-white">Email Address:</strong> Only when voluntarily submitted for inquiries or verification.
                </li>
                <li>
                  <strong className="text-white">Anonymized Telemetry:</strong> Masked IP prefixes and timestamps used temporarily for rate limiting.
                </li>
              </ul>
            </div>

            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <h2 className="text-lg font-semibold text-white font-display tracking-tight mb-3 flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="w-4 h-4 text-white" />
                <span>2. Verification Purpose</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                Protects hosted documents from automated scraping while demonstrating authentication and access-control patterns.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <h2 className="text-lg font-semibold text-white font-display tracking-tight mb-3 flex items-center gap-2">
                <Clock aria-hidden="true" className="w-4 h-4 text-white" />
                <span>3. Retention</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                OTP codes and verified access sessions expire automatically in 5 minutes (HttpOnly cookie + local expiry metadata); rate-limit records purge every 24 hours.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <h2 className="text-lg font-semibold text-white font-display tracking-tight mb-3 flex items-center gap-2">
                <EyeOff aria-hidden="true" className="w-4 h-4 text-white" />
                <span>4. Zero Tracking</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                No third-party ad trackers or profiling pixels. See the{" "}
                <Link href="/cookies" className="text-white underline font-mono">
                  Cookie Policy
                </Link>.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <h2 className="text-lg font-semibold text-white font-display tracking-tight mb-3 flex items-center gap-2">
                <Mail aria-hidden="true" className="w-4 h-4 text-white" />
                <span>5. Contact</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans">
                Privacy inquiries: verify your email inside{" "}
                <Link href="/#contact" className="text-white underline font-mono font-semibold">
                  Get in Touch
                </Link>{" "}
                to unlock direct channels or submit a message directly.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
