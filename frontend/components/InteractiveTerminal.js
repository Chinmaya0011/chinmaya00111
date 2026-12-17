"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check, RotateCcw, ShieldCheck, Play } from "lucide-react";
import { buttonMotionProps } from "@/lib/motion";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

function TerminalOutputRenderer({ output }) {
  const lines = output.split("\n");

  return (
    <div className="pl-3 sm:pl-4 space-y-1 font-mono text-xs leading-relaxed">
      {lines.map((line, idx) => {
        if (line.startsWith("[✓]")) {
          return (
            <div key={idx} className="flex items-start gap-1.5 text-emerald-400">
              <span className="font-bold shrink-0">[✓]</span>
              <span className="text-stone-200">{line.slice(3)}</span>
            </div>
          );
        }
        if (line.startsWith("[+]")) {
          return (
            <div key={idx} className="flex items-start gap-1.5 text-blue-300">
              <span className="font-bold shrink-0">[+]</span>
              <span className="text-stone-200">{line.slice(3)}</span>
            </div>
          );
        }
        if (
          line.startsWith("[!]") ||
          line.startsWith("[FLAW]") ||
          line.startsWith("[VULNERABILITY]") ||
          line.startsWith("[RISK]")
        ) {
          return (
            <div key={idx} className="flex items-start gap-1.5 text-rose-400 font-medium">
              <span aria-hidden="true" className="font-bold shrink-0">⚠</span>
              <span className="text-rose-200">{line}</span>
            </div>
          );
        }
        if (line.startsWith("[CHALLENGE]")) {
          return (
            <div key={idx} className="text-amber-300 font-bold pt-1">
              {line}
            </div>
          );
        }
        if (line.startsWith("[REMEDIATION]") || line.startsWith("[FIX]")) {
          return (
            <div key={idx} className="text-emerald-300 font-semibold pt-1">
              {line}
            </div>
          );
        }
        if (line.startsWith("[RESULT]")) {
          return (
            <div key={idx} className="p-2 sm:p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold my-1 flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="w-4 h-4 shrink-0" />
              <span>{line.slice(8)}</span>
            </div>
          );
        }
        if (line.includes("━━━━━")) {
          return (
            <div key={idx} aria-hidden="true" className="text-stone-500 select-none text-[11px]">
              {line}
            </div>
          );
        }
        if (
          line.startsWith("PROFILE //") ||
          line.startsWith("ENGINEERING STACK:") ||
          line.startsWith("SELECTED ENGINEERING PLATFORMS:") ||
          line.startsWith("RECRUITMENT & DIRECT CONTACT CHANNELS:") ||
          line.startsWith("Available Commands:")
        ) {
          return (
            <div key={idx} className="text-[#7C9BFF] font-bold tracking-wider pt-1">
              {line}
            </div>
          );
        }
        return (
          <div key={idx} className="text-stone-200">
            {line}
          </div>
        );
      })}
    </div>
  );
}

export default function InteractiveTerminal() {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copyAnnouncement, setCopyAnnouncement] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);
  const sectionRef = useRef(null);
  const isFirstRender = useRef(true);

  useSectionTransition(sectionRef);

  const commandDatabase = {
    welcome: `Portfolio Terminal (Simulated Interactive Console)
Type 'help', press Tab to autocomplete, use ↑/↓ for command history, or select a command below.`,

    profile: `PROFILE // Chinmaya Kumar Mishra
───────────────────────────────────────────────────────────
Role:     Full-Stack Developer | Application Security | Cybersecurity
Location: Bhubaneswar, Odisha, India
Current:  Full-Stack Developer at Secure Code LLC (Remote)
Status:   Open to Full-Stack, AppSec, AI Security roles & freelance work`,

    about: `ABOUT ME:
───────────────────────────────────────────────────────────
I am a Full-Stack Developer based in Bhubaneswar, India.
I build web applications, backend APIs, and database-driven tools using
JavaScript, React, Next.js, Node.js, Express.js, and MongoDB.

Alongside development, I focus on application security—reviewing code,
checking authentication and API access control, testing common flaws,
and exploring how static analysis and LLMs can assist developers.`,

    stack: `TECHNICAL SKILLS:
───────────────────────────────────────────────────────────
Full-Stack  │ JavaScript, React, Next.js, Node.js, Express.js,
            │ MongoDB, REST APIs, Socket.IO, Git, Docker
AppSec      │ OWASP Top 10, Web & API Security, Auth & Authz,
            │ IDOR/BOLA, SQLi, XSS, Secure Code Review,
            │ Burp Suite, OWASP ZAP, Semgrep, Nmap
AI & LLM    │ OpenAI API, LLM Integrations, RAG,
            │ AI-assisted Code Analysis, Prompt Injection Research`,

    projects: `SELECTED PROJECTS:
───────────────────────────────────────────────────────────
[1] GitHub Security Scanner
    Connects GitHub repositories with Semgrep scanning workflows
    and displays findings in a Next.js / Node.js dashboard.

[2] AI GitHub Repository Assistant
    Lets developers ask questions about GitHub repositories using
    RAG-based workflows, OpenAI API, Express.js, and Next.js.

[3] BookSaathi
    Multi-tenant practice management app with appointments, org
    management, real-time Socket.IO updates, and payments.`,

    security: `[+] APPLICATION SECURITY NOTES (Simulated Reference)
───────────────────────────────────────────────────────────
Focus areas during development and authorized reviews:
  • Checking API routes for IDOR / BOLA and missing tenant filters
  • Reviewing authentication, session handling, and access control
  • Testing for SQL Injection, XSS, and OWASP Top 10 issues
  • Running Semgrep static checks and reviewing RAG/LLM permissions

Example access-control fix on a backend route:
[!] Before: const doc = await Document.findById(req.params.id);
[✓] After:  const doc = await Document.findOne({ _id: req.params.id, orgId: req.user.orgId });`,

    experience: `EXPERIENCE:
───────────────────────────────────────────────────────────
• Secure Code LLC — Full-Stack Developer (Jul 2025 – Present)
  Next.js, React, Node.js APIs, GitHub integrations, Semgrep scanning,
  and AI-assisted vulnerability analysis workflows.

• Metadee AI — Full-Stack Web Developer (Jan 2025 – Jun 2025)
  Full-stack web development with React, Node.js, REST APIs,
  OpenAI integrations, and RAG-based product features.

• Freelance Development — Self-Employed (2021 – Present)
  20+ client projects: web apps, backend APIs, bug fixes, deployment.`,

    contact: `CONTACT & LINKS:
───────────────────────────────────────────────────────────
Email:    imchinu17@gmail.com
Location: Bhubaneswar, Odisha, India
GitHub:   https://github.com/chinmaya0011
LinkedIn: https://www.linkedin.com/in/chinmaya00111/
Open to:  Full-time Full-Stack / AppSec / AI Security roles,
          freelance projects, and technical collaborations.`,

    help: `Available Commands:
───────────────────────────────────────────────────────────
  profile     - Role summary and current position
  about       - Background and approach to development & security
  stack       - Full-Stack, AppSec, and AI skills list
  projects    - Overview of the 3 featured projects
  security    - Common AppSec checks and an example access-control fix
  experience  - Work history summary
  contact     - Email, location, and links
  clear       - Clear terminal output
  help        - Show this command list`,

    whoami: "chinmaya (Chinmaya Kumar Mishra — Full-Stack Developer | AppSec)",
    ls: "about.txt  stack.txt  projects.json  experience.txt  contact.txt",
    "cat stack.txt": "JavaScript, React, Next.js, Node.js, Express.js, MongoDB, OWASP Top 10, Semgrep, OpenAI API, RAG",
    cat: "Usage: cat stack.txt",
    exit: "This is a simulated client-side terminal. Type 'clear' to reset output.",
  };
  commandDatabase.hire = commandDatabase.contact;
  commandDatabase.ctf = commandDatabase.security;

  const defaultHistory = [
    {
      cmd: "welcome",
      output: commandDatabase.welcome,
    },
  ];

  const [history, setHistory] = useState(defaultHistory);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmdText) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryCursor(-1);

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    const output =
      commandDatabase[trimmed] ||
      commandDatabase[trimmed.toLowerCase()] ||
      `bash: command not found: '${trimmed}'. Type 'help' for available commands.`;

    setHistory((prev) => [...prev, { cmd: trimmed, output }]);
    setInputVal("");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyCursor + 1, cmdHistory.length - 1);
      setHistoryCursor(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInputVal("");
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    } else if (e.key === "Tab") {
      const q = inputVal.trim().toLowerCase();
      if (!q) return;
      const matches = Object.keys(commandDatabase).filter((k) => k.startsWith(q));
      if (matches.length >= 1) {
        e.preventDefault();
        setInputVal(matches[0]);
      }
    }
  };

  const copyToClipboard = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setCopyAnnouncement("Terminal output copied to clipboard.");
      window.setTimeout(() => {
        setCopiedIndex(null);
        setCopyAnnouncement("");
      }, 2000);
    } catch {
      setCopyAnnouncement("Clipboard copy is unavailable in this browser context.");
      window.setTimeout(() => setCopyAnnouncement(""), 2500);
    }
  };

  const resetTerminal = () => {
    setHistory(defaultHistory);
    setInputVal("");
    setHistoryCursor(-1);
  };

  const presetPills = [
    { cmd: "help", label: "help", highlight: false },
    { cmd: "profile", label: "profile", highlight: false },
    { cmd: "about", label: "about", highlight: false },
    { cmd: "stack", label: "stack", highlight: false },
    { cmd: "projects", label: "projects", highlight: false },
    { cmd: "security", label: "security", highlight: true, dot: "bg-[#7C9BFF]" },
    { cmd: "experience", label: "experience", highlight: false },
    { cmd: "contact", label: "contact", highlight: true, dot: "bg-emerald-400" },
    { cmd: "clear", label: "clear", highlight: false },
  ];

  return (
    <section
      ref={sectionRef}
      id="terminal"
      data-surface="dark"
      className="py-24 md:py-32 relative z-20 bg-[#111110] text-[#FAF9F6] md:rounded-t-[2.5rem] shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.3)] scroll-mt-20 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(640px circle at 80% 15%, rgba(54, 92, 245, 0.14), transparent 70%), radial-gradient(520px circle at 15% 85%, rgba(16, 185, 129, 0.08), transparent 70%)",
        }}
      />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <EditorialHeading
              as="h2"
              text="Interactive Portfolio Terminal"
              highlightWord="Terminal"
              highlightClassName="text-[#7C9BFF]"
              className="heading-optical text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white font-sans tracking-[-0.025em] leading-[1.06]"
            />
            <p
              data-gsap-header
              className="text-sm sm:text-base text-stone-300 font-sans mt-3 max-w-[64ch] leading-relaxed"
            >
              A simulated command prompt to quickly browse my background, stack, projects, and security notes.
            </p>
          </div>

          <motion.button
            type="button"
            data-gsap-header
            {...buttonMotionProps}
            onClick={resetTerminal}
            className="min-h-[44px] flex items-center gap-1.5 text-xs font-mono text-stone-200 hover:text-white bg-[#1A1A17] border border-[#2F2F2A] hover:border-[#7C9BFF]/60 px-4 py-2 rounded-lg shadow-xs transition-colors self-start sm:self-auto shrink-0"
            title="Reset terminal history"
          >
            <RotateCcw aria-hidden="true" className="w-3 h-3" />
            <span>Reset Buffer</span>
          </motion.button>
        </div>

        <div data-gsap-item className="flex flex-wrap items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5 text-xs font-mono text-stone-400 mr-1">
            <Play aria-hidden="true" className="w-3 h-3 text-[#7C9BFF]" />
            <span>Presets:</span>
          </div>

          {presetPills.map((pill) => (
            <button
              type="button"
              key={pill.cmd}
              onClick={() => executeCommand(pill.cmd)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors flex items-center gap-1.5 ${
                pill.highlight
                  ? "bg-[#365CF5]/20 border-[#7C9BFF]/40 text-white hover:bg-[#365CF5]/30 font-semibold"
                  : "bg-[#1A1A17] border-[#2F2F2A] text-stone-200 hover:text-white hover:border-[#7C9BFF]/50"
              }`}
            >
              {pill.dot && <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full ${pill.dot}`} />}
              <span className="sr-only">Run preset command </span>
              <span aria-hidden="true" className="text-stone-400">$</span>
              <span>{pill.label}</span>
            </button>
          ))}
        </div>

        <div
          data-gsap-item
          data-gsap-focal
          className="rounded-3xl bg-[#0A0A09] border border-[#2B2B27] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] overflow-hidden font-mono text-xs"
        >
          <div className="px-5 py-3.5 bg-[#151513] border-b border-[#2B2B27] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 block" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 block" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 block" aria-hidden="true" />
              <span className="ml-2 text-stone-300 text-xs flex items-center gap-1.5">
                <Terminal aria-hidden="true" className="w-3 h-3 text-[#7C9BFF]" />
                <span>chinmaya@portfolio:~</span>
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-[11px] text-stone-300 tracking-wide">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Simulated CLI</span>
              </span>
              <span>Client-side</span>
            </div>
          </div>

          <div
            ref={terminalBodyRef}
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-6 max-h-[420px] overflow-y-auto space-y-4 cursor-text text-stone-200 bg-[#0A0A09]"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-stone-200">
                  <div className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-[#7C9BFF] font-bold">$</span>
                    <span className="text-white font-semibold">{item.cmd}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(item.output, idx);
                    }}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                    title="Copy command output"
                    aria-label="Copy command output"
                  >
                    {copiedIndex === idx ? (
                      <Check aria-hidden="true" className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy aria-hidden="true" className="w-3 h-3" />
                    )}
                  </button>
                </div>

                <TerminalOutputRenderer output={item.output} />
              </div>
            ))}

            <form onSubmit={handleFormSubmit} className="flex items-center gap-2 pt-2 border-t border-white/10">
              <label htmlFor="terminal-input" className="text-[#7C9BFF] font-bold">
                <span className="sr-only">Terminal command</span>
                <span aria-hidden="true">$</span>
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="type 'help', 'profile', 'about', 'stack', 'projects', 'security'..."
                className="flex-1 min-h-[40px] px-3 py-2 rounded-lg bg-[#141412] border border-[#686761] text-white placeholder-stone-400 text-xs font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7C9BFF]"
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>

          <div className="sr-only" role="status" aria-live="polite">
            {copyAnnouncement}
          </div>
        </div>
      </div>
    </section>
  );
}
