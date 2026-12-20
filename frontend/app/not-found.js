import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-[#050505] text-white flex flex-col items-center justify-center p-4 font-terminal">
      <div className="w-12 h-12 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 flex items-center justify-center text-white mb-4">
        <ShieldAlert aria-hidden="true" className="w-6 h-6" />
      </div>
      <h1 className="text-4xl font-semibold text-white mb-2 font-array tracking-wide">404</h1>
      <p className="text-sm text-zinc-400 mb-6 text-center max-w-sm font-sans">
        Endpoint not found.
      </p>
      <Link
        href="/"
        className="min-h-[44px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] font-mono uppercase tracking-wider font-bold text-xs transition-colors flex items-center gap-2"
      >
        <ArrowLeft aria-hidden="true" className="w-4 h-4" />
        <span>Home</span>
      </Link>
    </div>
  );
}
