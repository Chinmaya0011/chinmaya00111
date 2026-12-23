"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Copy,
  Check,
  Share2,
  AlertTriangle,
  Lightbulb,
  Info,
  Github,
  Linkedin,
  ArrowRight,
  BookOpen,
  Network,
} from "lucide-react";

export function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors text-xs flex items-center gap-1 font-terminal"
      title="Copy to clipboard"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-white" />
          <span className="text-white text-[11px]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span className="text-[11px]">Copy</span>
        </>
      )}
    </button>
  );
}

export function ShareButton({ slug }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : `https://www.chinmayakumarmishra.sbs/blogs/${slug}`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="w-full py-2 px-3 rounded-[2px] border border-zinc-700 bg-[#050505] hover:bg-zinc-900 text-xs font-mono font-medium text-white flex items-center justify-center gap-2 transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-white" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-white" />
          <span>Share Write-up Link</span>
        </>
      )}
    </button>
  );
}

export default function BlogArticleContent({ post }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <article className="lg:col-span-8 space-y-12 min-w-0">
        {post.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight font-display mb-5 pb-3 border-b border-zinc-800">
              {section.heading}
            </h2>

            <div className="max-w-none text-zinc-300 text-base leading-relaxed space-y-4 font-sans">
              {section.body.split("\n\n").map((para, pIdx) => {
                const trimmed = para.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith("1.") || trimmed.startsWith("-")) {
                  const lines = trimmed.split("\n");
                  return (
                    <ul key={pIdx} className="space-y-2.5 my-4 pl-2 list-none">
                      {lines.map((l, lIdx) => {
                        const cleanLine = l.replace(/^[-*]|\d+\.\s*/, "").trim();
                        const parts = cleanLine.split(":**");
                        const hasBoldPrefix = parts.length > 1 && cleanLine.startsWith("**");

                        return (
                          <li key={lIdx} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                            <span>
                              {hasBoldPrefix ? (
                                <>
                                  <strong className="text-white font-semibold">
                                    {parts[0].replace(/\*\*/g, "")}:
                                  </strong>
                                  {" " + parts[1]}
                                </>
                              ) : (
                                cleanLine.replace(/\*\*/g, "")
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  );
                }

                return (
                  <p key={pIdx} className="text-base text-zinc-300 leading-relaxed">
                    {trimmed.replace(/\*\*(.*?)\*\*/g, "$1")}
                  </p>
                );
              })}
            </div>

            {section.diagram && (
              <div className="my-6 rounded-[2px] border border-zinc-800 bg-[#0B0B0D] p-5 sm:p-6 overflow-x-auto">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-zinc-800 text-xs font-terminal font-semibold text-white">
                  <Network className="w-4 h-4" />
                  <span>{section.diagram.title || "SYSTEM ARCHITECTURE & ATTACK FLOW"}</span>
                </div>
                <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-100 bg-[#020203] p-4 rounded-[2px] border border-zinc-800 overflow-x-auto">
                  {section.diagram.content}
                </pre>
              </div>
            )}

            {(section.codeBlocks || (section.codeBlock ? [section.codeBlock] : [])).map((block, bIdx) => (
              <div key={bIdx} className="my-6 rounded-[2px] overflow-hidden border border-zinc-800 bg-[#020203] text-white">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B0B0D] border-b border-zinc-800 font-terminal text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-zinc-700" />
                    <span className="w-2 h-2 rounded-full bg-zinc-500" />
                    <span className="w-2 h-2 rounded-full bg-white" />
                    <span className="text-zinc-300 font-medium ml-2 truncate">{block.title}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {block.badge && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          block.badge.includes("VULNERABLE")
                            ? "bg-zinc-900 text-zinc-300 border-zinc-700"
                            : "bg-white text-[#09090B] border-white"
                        }`}
                      >
                        {block.badge}
                      </span>
                    )}
                    <CopyButton text={block.code} />
                  </div>
                </div>

                <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed bg-[#050507] text-zinc-100">
                  <code>{block.code}</code>
                </pre>
              </div>
            ))}

            {section.testCases && (
              <div className="my-6 space-y-2.5">
                <div className="text-[11px] font-terminal font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Test Case Matrix &amp; Expected HTTP Responses
                </div>
                {section.testCases.map((tc, tcIdx) => (
                  <div
                    key={tcIdx}
                    className="p-3.5 rounded-[2px] border border-zinc-800 bg-[#0B0B0D] flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-6 h-6 rounded-[2px] bg-[#050505] border border-zinc-800 flex items-center justify-center shrink-0 font-terminal text-xs font-bold text-zinc-400 mt-0.5">
                        0{tcIdx + 1}
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-white">{tc.scenario}</div>
                        <div className="text-xs text-zinc-400 mt-0.5 font-sans leading-relaxed">{tc.expectation}</div>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[11px] font-terminal font-bold shrink-0 border ${
                        tc.status.includes("401") || tc.status.includes("403")
                          ? "bg-zinc-900 text-zinc-300 border-zinc-700"
                          : "bg-white text-[#09090B] border-white"
                      }`}
                    >
                      {tc.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {section.callout && (
              <div className="my-6 p-4 rounded-[2px] border border-zinc-700 bg-[#0B0B0D] flex items-start gap-3.5">
                {section.callout.type === "warning" ? (
                  <AlertTriangle className="w-5 h-5 text-zinc-300 flex-shrink-0 mt-0.5" />
                ) : section.callout.type === "tip" ? (
                  <Lightbulb className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-xs font-terminal font-bold uppercase tracking-wider mb-1 text-white">
                    {section.callout.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {section.callout.text}
                  </p>
                </div>
              </div>
            )}
          </section>
        ))}

        <div className="pt-8 mt-12 p-6 sm:p-8 rounded-[2px] border border-zinc-800 bg-[#0B0B0D]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-[2px] overflow-hidden border border-zinc-700 flex-shrink-0 bg-[#050505]">
                <img
                  src="/chinmaya.png"
                  alt="Chinmaya Kumar Mishra"
                  className="w-full h-full object-cover object-top grayscale"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-white font-display tracking-tight">Chinmaya Kumar Mishra</h3>
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-md font-sans">
                  Full-Stack Developer &amp; Application Security Engineer in Bhubaneswar, India.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/chinmaya0011"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-[2px] bg-[#050505] border border-zinc-700 hover:border-white text-xs font-mono text-white flex items-center gap-1.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/chinmaya00111/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </article>

      <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
        <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800">
          <div className="flex items-center gap-2 text-xs font-terminal font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-zinc-800">
            <BookOpen className="w-4 h-4 text-white" />
            <span>Table of Contents</span>
          </div>

          <nav className="space-y-1.5 font-terminal text-xs">
            {post.tableOfContents.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block py-1.5 px-2 rounded-[2px] text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors leading-relaxed"
              >
                {item.title}
              </a>
            ))}
          </nav>
        </div>

        <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 space-y-3">
          <div className="text-xs font-terminal font-bold text-white uppercase tracking-wider mb-2">
            Share Investigation
          </div>
          <ShareButton slug={post.slug} />

          <a
            href="https://github.com/chinmaya0011"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded-[2px] border border-zinc-800 bg-[#050505] hover:border-zinc-600 text-xs font-mono font-medium text-zinc-300 hover:text-white flex items-center justify-center gap-2 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub (@chinmaya0011)</span>
          </a>
        </div>

        <div className="p-5 rounded-[2px] bg-[#0B0B0D] border border-zinc-700">
          <div className="text-[11px] font-terminal text-white font-bold uppercase tracking-wider mb-2">
            SECURITY ADVISORY
          </div>
          <h4 className="text-sm font-semibold text-white mb-2 font-display tracking-tight">
            Need an authorization &amp; code review?
          </h4>
          <p className="text-xs text-zinc-400 mb-4 leading-relaxed font-sans">
            API authorization controls and multi-tenant isolation audits.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white hover:underline"
          >
            <span>Initiate an inquiry</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
