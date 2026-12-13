"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check, RotateCcw, ShieldCheck, Play } from "lucide-react";
import { fadeInUp, defaultViewport, buttonMotionProps } from "@/lib/motion";

function TerminalOutputRenderer({ output }) {
  const lines = output.split("\n");

  return (
    <div className="pl-3 sm:pl-4 space-y-1 font-mono text-xs leading-relaxed">
      {lines.map((line, idx) => {
        if (line.startsWith("[✓]")) {
          return (
            <div key={idx} className="flex items-start gap-1.5 text-emerald-400">
              <span className="font-bold shrink-0">[✓]</span>
              <span className="text-zinc-200">{line.slice(3)}</span>
            </div>
          );
        }
        if (line.startsWith("[+]")) {
          return (
            <div key={idx} className="flex items-start gap-1.5 text-blue-300">
              <span className="font-bold shrink-0">[+]</span>
              <span className="text-zinc-200">{line.slice(3)}</span>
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
              <span className="font-bold shrink-0">⚠</span>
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
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{line.slice(8)}</span>
            </div>
          );
        }
        if (line.includes("━━━━━")) {
          return (
            <div key={idx} className="text-zinc-600 select-none text-[11px]">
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
          <div key={idx} className="text-zinc-200">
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
  const isFirstRender = useRef(true);

  const commandDatabase = {
    welcome: `Chinmaya OS v2.4 (Security & Full-Stack Workstation)
Type 'help', press Tab to autocomplete, use ↑/↓ for history, or click a preset below.`,

    profile: `PROFILE // CHINMAYA KUMAR MISHRA (@chinmaya00111)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Role:         AI Application Security Engineer | Full-Stack Engineer
Location:     Bhubaneswar, Odisha, India
Experience:   2+ Years
Current:      Full-Stack Developer at Secure Code LLC (Texas, USA - Remote)
Stack:        Next.js, React, Node.js, Express, MongoDB, Semgrep, OpenAI API
Philosophy:   "Building software, investigating vulnerabilities, and engineering security."
Availability: Open for AI AppSec, Product Security & Full-Stack roles.`,

    scan: `[+] Initializing Semgrep AST Static Analysis Engine...
[+] Loading security rulesets: [owasp-top-10, api-security, jwt-authz, r2c-audit]
[✓] Auditing authorization middleware..... PASSED (Strict tenant claim enforcement)
[✓] Inspecting database write queries..... PASSED (Atomic findOneAndUpdate operations)
[✓] Checking input sanitization boundaries PASSED (Zero SQL/NoSQL injection sinks)
[✓] Validating CORS & Security Headers.... PASSED (CSP, HSTS, frame-ancestors: 'none')
[✓] Reviewing LLM & Vector retrieval..... PASSED (Tenant pre-filtering in vector query)
[RESULT] Simulation complete: all AST trust-boundary checks passed.`,

    stack: `ENGINEERING STACK:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frontend   │ React 19, Next.js 15 (App Router), Tailwind CSS, Framer Motion
Backend    │ Node.js, Express.js, RESTful APIs, Socket.IO, OAuth 2.0, GitHub Apps
Database   │ MongoDB, Mongoose, Atomic Transactions, Aggregations
Security   │ OWASP Top 10, API Security (BOLA/IDOR), Secure Code Review, Semgrep SAST
Tooling    │ Burp Suite, OWASP ZAP, Nmap, Python, Bash, Docker, Git CLI
AI Systems │ OpenAI API, Vector Retrieval (RAG), Prompt Injection Defense`,

    projects: `SELECTED ENGINEERING PLATFORMS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[1] GitHub Security Scanner
    Type:   Multi-Tenant Automated SAST & Vulnerability Triage Platform
    Stack:  Next.js, Node.js, Express.js, MongoDB, Semgrep, GitHub Apps, OAuth

[2] AI GitHub Repository Assistant
    Type:   RAG Codebase Intelligence & Secure GitHub Integration
    Stack:  Next.js, Express.js, MongoDB, OpenAI API, RAG, GitHub Apps

[3] BookSaathi SaaS
    Type:   Multi-Tenant Practice Management & Real-Time Scheduling Suite
    Stack:  Next.js, React, Node.js, MongoDB, Socket.IO`,

    ctf: `[CHALLENGE]: Identify the security flaw in this Express endpoint:
  app.get("/api/documents/:id", verifyToken, async (req, res) => {
    const doc = await Document.findById(req.params.id);
    res.json(doc);
  });

[VULNERABILITY]: Broken Object Level Authorization (BOLA / IDOR - OWASP API1:2023)
[RISK]: Any authenticated client can exfiltrate other tenants' documents by tampering with :id.
[REMEDIATION]: Enforce tenant ownership server-side from cryptographically signed session:
  const doc = await Document.findOne({ _id: req.params.id, userId: req.user.id });`,

    hire: `RECRUITMENT & DIRECT CONTACT CHANNELS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Candidate:    Chinmaya Kumar Mishra
Role:         AI Application Security Engineer | Full-Stack Engineer
Direct Email: imchinu17@gmail.com
Location:     Bhubaneswar, Odisha, India (Available Worldwide)
GitHub:       https://github.com/chinmaya0011
LinkedIn:     https://www.linkedin.com/in/chinmaya00111/
Resumes:      Click "Download CV" in the header for AI AppSec, AppSec & Full-Stack PDFs.`,

    help: `Available Commands:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  profile       - Display candidate overview, philosophy & current role
  scan          - Run simulated Semgrep SAST security check walkthrough
  stack         - List full-stack engineering stack, tools & AI capabilities
  projects      - Display selected repositories and architectures
  ctf           - Inspect an Express BOLA/IDOR vulnerability & remediation
  hire          - Show direct recruitment & contact channels
  ls / whoami   - Basic shell inspection commands
  clear         - Clear terminal buffer
  help          - Display this command dictionary`,

    whoami: "chinmaya (Chinmaya Kumar Mishra // AI Application Security & Full-Stack Engineer)",
    who: "chinmaya pts/0 (security-workstation)",
    ls: "README.md  PRODUCT.md  stack.txt  semgrep-rules/  bola-audit.md",
    "uname -a": "Linux security-workstation 6.8.0-generic x86_64 GNU/Linux",
    pwd: "/home/chinmaya/workspace/security-tooling",
    "cat stack.txt": "Next.js 15, React 19, Node.js, Express, MongoDB, Semgrep SAST, OWASP Top 10, OpenAI API, RAG",
    cat: "Usage: cat stack.txt",
    exit: "Session remains active inside browser sandbox. Type 'clear' to reset output.",
  };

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
    { cmd: "profile", label: "profile", highlight: false },
    { cmd: "scan", label: "scan", highlight: true, dot: "bg-[#365CF5]" },
    { cmd: "stack", label: "stack", highlight: false },
    { cmd: "projects", label: "projects", highlight: false },
    { cmd: "ctf", label: "ctf challenge", highlight: false, dot: "bg-amber-500" },
    { cmd: "hire", label: "hire info", highlight: true, dot: "bg-emerald-600" },
    { cmd: "help", label: "help", highlight: false },
    { cmd: "clear", label: "clear", highlight: false },
  ];

  return (
    <section id="terminal" className="py-20 md:py-28 relative border-t border-[#E7E5E0] bg-transparent scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] font-sans tracking-tight">
              Interactive Security Terminal
            </h2>
            <p className="text-sm sm:text-base text-[#555555] font-sans mt-2 max-w-[68ch] leading-relaxed">
              Simulated bash environment for inspecting Semgrep SAST flows, Express BOLA challenges, and engineering capabilities.
            </p>
          </div>

          <motion.button
            type="button"
            {...buttonMotionProps}
            onClick={resetTerminal}
            className="min-h-[44px] flex items-center gap-1.5 text-xs font-mono text-[#555555] hover:text-[#2548D9] bg-white border border-[#E7E5E0] hover:border-[#365CF5]/40 px-4 py-2 rounded-lg shadow-xs transition-colors self-start sm:self-auto shrink-0"
            title="Reset terminal history"
            aria-label="Reset terminal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Buffer</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#5C5B56] mr-1">
            <Play className="w-3 h-3 text-[#365CF5]" />
            <span>Presets:</span>
          </div>

          {presetPills.map((pill) => (
            <button
              type="button"
              key={pill.cmd}
              onClick={() => executeCommand(pill.cmd)}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                pill.highlight
                  ? "bg-[#365CF5]/10 border-[#365CF5]/30 text-[#2548D9] hover:bg-[#365CF5]/15 shadow-xs font-semibold"
                  : "bg-white border-[#E7E5E0] text-[#171717] hover:text-[#2548D9] hover:border-[#365CF5]/40 shadow-xs"
              }`}
              aria-label={`Run preset command ${pill.cmd}`}
            >
              {pill.dot && <span className={`w-1.5 h-1.5 rounded-full ${pill.dot}`} />}
              <span>$ {pill.label}</span>
            </button>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={fadeInUp}
          className="rounded-2xl bg-[#0E0E11] border border-[#24242A] shadow-xl overflow-hidden font-mono text-xs"
        >
          <div className="px-4 py-3 bg-[#15151A] border-b border-[#24242A] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" aria-hidden="true" />
              <span className="ml-2 text-zinc-300 text-xs flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#7C9BFF]" />
                <span>chinmaya@security-workstation:~</span>
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-[11px] text-zinc-300 uppercase tracking-widest">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>SHELL: ONLINE</span>
              </span>
              <span>bash 5.2</span>
            </div>
          </div>

          <div
            ref={terminalBodyRef}
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-5 max-h-[420px] overflow-y-auto space-y-4 cursor-text text-zinc-200 bg-[#0A0A0C]"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-zinc-200">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#7C9BFF] font-bold">$</span>
                    <span className="text-white font-semibold">{item.cmd}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(item.output, idx);
                    }}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                    title="Copy command output"
                    aria-label="Copy command output"
                  >
                    {copiedIndex === idx ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <TerminalOutputRenderer output={item.output} />
              </div>
            ))}

            <form onSubmit={handleFormSubmit} className="flex items-center gap-2 pt-2 border-t border-white/10">
              <label htmlFor="terminal-input" className="text-[#7C9BFF] font-bold">
                $
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="type 'help', 'scan', 'profile', 'stack', 'ctf'..."
                className="flex-1 min-h-[40px] bg-transparent border-none text-white placeholder-zinc-400 text-xs font-mono focus-visible:outline-2 focus-visible:outline-[#7C9BFF]"
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>

          <div className="sr-only" role="status" aria-live="polite">
            {copyAnnouncement}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
