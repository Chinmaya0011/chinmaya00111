"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Cookie, Lock, ChevronLeft, Settings2 } from "lucide-react";

export default function CookiesPage() {
  const triggerCookieModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("openCookieConsent"));
    }
  };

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
              Cookie &amp; <span className="text-zinc-400">Tracking</span> Policy
            </h1>

            <p className="text-zinc-300 text-[15px] sm:text-base leading-relaxed font-sans max-w-[60ch]">
              How this website uses essential cookies and storage for session security.
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white font-display tracking-tight">
                  Manage Cookie Preferences
                </h2>
                <p className="text-xs text-zinc-400 font-sans mt-0.5">
                  Update or withdraw optional consent anytime.
                </p>
              </div>

              <button
                type="button"
                onClick={triggerCookieModal}
                className="min-h-[42px] px-5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-mono font-bold transition-colors flex items-center gap-2 shrink-0"
              >
                <Settings2 aria-hidden="true" className="w-3.5 h-3.5" />
                <span>Preferences</span>
              </button>
            </div>

            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Lock aria-hidden="true" className="w-4 h-4 text-white" />
                  <h3 className="text-sm font-bold font-terminal text-white uppercase">
                    1. Strictly Necessary Cookies
                  </h3>
                </div>
                <span className="text-[11px] font-terminal font-bold uppercase text-white bg-[#050505] px-2.5 py-0.5 rounded-[2px] border border-zinc-700">
                  Required
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-terminal text-xs">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-400">
                      <th className="pb-2 font-semibold pr-4">Identifier</th>
                      <th className="pb-2 font-semibold pr-4">Purpose</th>
                      <th className="pb-2 font-semibold text-right">Lifespan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    <tr>
                      <td className="py-3 font-bold text-white pr-4">resume_session</td>
                      <td className="py-3 text-zinc-300 pr-4">Authorizes protected resume &amp; contact access (HttpOnly, Secure).</td>
                      <td className="py-3 text-right text-white whitespace-nowrap">5 minutes</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-white pr-4">chinmaya_cookie_consent_v1</td>
                      <td className="py-3 text-zinc-300 pr-4">Stores consent preferences locally.</td>
                      <td className="py-3 text-right text-white whitespace-nowrap">1 year</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Cookie aria-hidden="true" className="w-4 h-4 text-zinc-400" />
                  <h3 className="text-sm font-bold font-terminal text-white uppercase">
                    2. Optional Analytics &amp; Advertising
                  </h3>
                </div>
                <span className="text-[11px] font-terminal uppercase text-zinc-400 bg-[#050505] px-2.5 py-0.5 rounded-[2px] border border-zinc-800">
                  Off by Default
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                No third-party ad networks or tracking pixels are embedded. Optional telemetry stays disabled unless enabled.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
