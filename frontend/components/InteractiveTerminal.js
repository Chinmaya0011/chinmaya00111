"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check, RotateCcw, ShieldCheck, Play } from "lucide-react";
import { buttonMotionProps } from "@/lib/motion";
import EditorialHeading from "./EditorialHeading";
import SectionDivider from "./SectionDivider";
import { useSectionTransition } from "@/lib/gsap";

function TerminalOutputRenderer({ output }) {
  const lines = output.split("\n");

  return (
    <div className="pl-3 sm:pl-4 space-y-1 font-terminal text-xs leading-relaxed">
      {lines.map((line, idx) => {
        if (line.startsWith("[OK]")) {
          return (
            <div key={idx} className="flex items-start gap-2 text-[#7CB8E8]">
              <span className="font-bold shrink-0">[OK]</span>
              <span className="text-[#EEF2F6]">{line.slice(4)}</span>
            </div>
          );
        }
        if (line.startsWith("[!]")) {
          return (
            <div key={idx} className="flex items-start gap-2 text-[#CBD5E1] font-medium">
              <span className="font-bold shrink-0 text-[#8B98AA]">[!]</span>
              <span className="text-[#CBD5E1]">{line.replace(/^\[!\]\s*/, "")}</span>
            </div>
          );
        }
        if (line.startsWith("[RESULT]")) {
          return (
            <div
              key={idx}
              className="p-2 rounded-lg bg-[#11161F] border border-[#2E3D52] text-[#7CB8E8] font-semibold my-1 flex items-center gap-2"
            >
              <ShieldCheck aria-hidden="true" className="w-4 h-4 shrink-0" />
              <span>{line.slice(8)}</span>
            </div>
          );
        }
        if (line.includes("─────")) {
          return (
            <div key={idx} aria-hidden="true" className="text-[#2E3D52] select-none text-[11px]">
              {line}
            </div>
          );
        }
        if (line.includes(" // ")) {
          return (
            <div key={idx} className="text-[#7CB8E8] font-semibold tracking-wider pt-1">
              {line}
            </div>
          );
        }
        return (
          <div key={idx} className="text-[#C2CCD8]">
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
    welcome: `sec-lab // type 'help' or select a command`,
    profile: `PROFILE // Chinmaya Kumar Mishra
Role: Founding Full-Stack & AppSec Engineer | Secure Code LLC
Loc:  Bhubaneswar, IN`,
    stack: `STACK // Tooling
AppSec: OWASP Top 10, Web & API Security, Cloud, SBOM, IaC, Semgrep
AI/RAG: AI Application Security, RAG Retrieval Boundaries, Prompt Safety
Build:  Next.js, React, Node.js, Express.js, MongoDB, AWS, Socket.IO`,
    projects: `SYSTEMS // Builds
[1] GitHub Security Scanner — Code & vulnerability scanning
[2] AI GitHub Repository Chatbot — GitHub App code chat & remediation
[3] BookSaathi — Multi-profession booking links & scheduling`,
    security: `DIFF // BOLA Remediation
[!] const doc = await Document.findById(req.params.id);
[OK] const doc = await Document.findOne({ _id: req.params.id, orgId: req.user.orgId });`,
    experience: `TIMELINE // Experience
• Secure Code LLC (Founding Engineer) — Jul 2025 – Present
• Independent Consulting (30+ Client Projects) — Aug 2024 – Present
• MetaDee AI (Full-Stack Developer) — Jan 2025 – Jul 2025`,
    contact: `CONTACT // Channels
Direct email & WhatsApp gated behind email verification (/#contact) | GitHub: chinmaya0011 | LinkedIn: chinmaya00111`,
    help: `COMMANDS // profile | stack | projects | security | experience | contact | clear`,
    whoami: "chinmaya — Full-Stack & Application Security Engineer",
    ls: "about.md  systems.json  capabilities.json  contact.txt",
    exit: "Client-side console. Type 'clear' to reset.",
  };
  commandDatabase.about = commandDatabase.profile;
  commandDatabase.research = commandDatabase.security;
  commandDatabase.diff = commandDatabase.security;
  commandDatabase.hire = commandDatabase.contact;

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
      `sh: not found: '${trimmed}'. Try 'help'.`;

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
      setCopyAnnouncement("Console output copied to clipboard.");
      window.setTimeout(() => {
        setCopiedIndex(null);
        setCopyAnnouncement("");
      }, 2000);
    } catch {
      setCopyAnnouncement("Clipboard copy unavailable.");
      window.setTimeout(() => setCopyAnnouncement(""), 2500);
    }
  };

  const resetTerminal = () => {
    setHistory(defaultHistory);
    setInputVal("");
    setHistoryCursor(-1);
  };

  const presetPills = [
    { cmd: "help", label: "help" },
    { cmd: "profile", label: "profile" },
    { cmd: "stack", label: "stack" },
    { cmd: "projects", label: "projects" },
    { cmd: "security", label: "security", highlight: true },
    { cmd: "experience", label: "experience" },
    { cmd: "contact", label: "contact" },
    { cmd: "clear", label: "clear" },
  ];

  return (
    <section
      ref={sectionRef}
      id="terminal"
      className="py-16 md:py-20 relative z-20 border-t border-[#1E2736] bg-[#0B0F14] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="ice" />
      <div data-gsap-stage className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <EditorialHeading
            as="h2"
            text="Security Console"
            highlightWord="Console"
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[#EEF2F6] font-display tracking-[-0.025em] leading-[1.06]"
          />

          <motion.button
            type="button"
            data-gsap-header
            {...buttonMotionProps}
            onClick={resetTerminal}
            className="min-h-[38px] flex items-center gap-1.5 text-xs font-terminal text-[#C2CCD8] hover:text-[#EEF2F6] bg-[#11161F] border border-[#1E2736] hover:border-[#2E3D52] px-3 py-1.5 rounded-lg transition-colors self-start sm:self-auto shrink-0"
            title="Reset console buffer"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5 text-[#7CB8E8]" />
            <span>Reset</span>
          </motion.button>
        </div>

        <div data-gsap-item className="flex flex-wrap items-center gap-2 mb-4">
          <Play aria-hidden="true" className="w-3 h-3 text-[#7CB8E8] mr-1" />
          {presetPills.map((pill) => (
            <button
              type="button"
              key={pill.cmd}
              onClick={() => executeCommand(pill.cmd)}
              className={`min-h-[36px] px-3 py-1 rounded-md border text-xs font-terminal transition-colors flex items-center gap-1.5 ${
                pill.highlight
                  ? "bg-[#7CB8E8]/15 border-[#7CB8E8]/40 text-[#EEF2F6] hover:bg-[#7CB8E8]/25 font-semibold"
                  : "bg-[#11161F] border-[#1E2736] text-[#C2CCD8] hover:text-[#EEF2F6] hover:border-[#2E3D52]"
              }`}
            >
              <span aria-hidden="true" className="text-[#7CB8E8]">$</span>
              <span>{pill.label}</span>
            </button>
          ))}
        </div>

        <div
          data-gsap-item
          className="rounded-xl bg-[#070A0E] border border-[#1E2736] overflow-hidden font-terminal text-xs"
        >
          <div className="px-4 py-2.5 bg-[#11161F] border-b border-[#1E2736] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E3D52] block" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#475569] block" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7CB8E8] block" aria-hidden="true" />
              <span className="ml-2 text-[#C2CCD8] text-xs flex items-center gap-1.5">
                <Terminal aria-hidden="true" className="w-3.5 h-3.5 text-[#7CB8E8]" />
                <span>chinmaya@sec-lab:~</span>
              </span>
            </div>
            <span className="text-[11px] text-[#7CB8E8] hidden sm:inline">SIMULATED SHELL</span>
          </div>

          <div
            ref={terminalBodyRef}
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-5 max-h-[340px] overflow-y-auto space-y-3.5 cursor-text text-[#C2CCD8] bg-[#070A0E]"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-[#C2CCD8]">
                  <div className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-[#7CB8E8] font-bold">$</span>
                    <span className="text-[#EEF2F6] font-semibold">{item.cmd}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(item.output, idx);
                    }}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md text-[#8B98AA] hover:text-[#EEF2F6] hover:bg-[#11161F] transition-colors"
                    title="Copy output"
                    aria-label="Copy command output"
                  >
                    {copiedIndex === idx ? (
                      <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#7CB8E8]" />
                    ) : (
                      <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <TerminalOutputRenderer output={item.output} />
              </div>
            ))}

            <form onSubmit={handleFormSubmit} className="flex items-center gap-2 pt-2 border-t border-[#1E2736]">
              <label htmlFor="terminal-input" className="text-[#7CB8E8] font-bold">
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
                placeholder="help | profile | stack | projects | security"
                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-md bg-[#0B0F14] border border-[#1E2736] text-[#EEF2F6] placeholder-[#64748B] text-xs font-terminal focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7CB8E8]"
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
