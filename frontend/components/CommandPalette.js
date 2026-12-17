"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  Terminal,
  FolderGit2,
  FileDown,
  Mail,
  Github,
  Linkedin,
  ArrowRight,
  ShieldCheck,
  User,
  Layers,
  Briefcase,
  BookOpen,
  MessageSquare,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import AccessibleModal from "./ui/AccessibleModal";

export default function CommandPalette({ isOpen, onClose, onOpenResume, personalInfo: propPersonalInfo }) {
  const router = useRouter();
  const info = propPersonalInfo || personalInfo;
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [statusNotice, setStatusNotice] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setStatusNotice("");
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const jumpToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      onClose();
    } else {
      onClose();
      router.push(`/#${id}`);
    }
  };

  const actions = [
    {
      id: "blog",
      name: "Read Technical Blog",
      category: "Blog",
      icon: BookOpen,
      run: () => {
        onClose();
        router.push("/blogs");
      },
    },
    {
      id: "resume",
      name: "Download Resume PDF",
      category: "Resume",
      icon: FileDown,
      run: () => {
        onClose();
        if (onOpenResume) onOpenResume();
      },
    },
    {
      id: "projects",
      name: "View Featured Projects",
      category: "Navigation",
      icon: FolderGit2,
      run: () => jumpToSection("projects"),
    },
    {
      id: "architecture",
      name: "Read Security Case Studies",
      category: "Case Studies",
      icon: ShieldCheck,
      run: () => jumpToSection("architecture"),
    },
    {
      id: "terminal",
      name: "Open Interactive Portfolio Terminal",
      category: "Tools",
      icon: Terminal,
      run: () => jumpToSection("terminal"),
    },
    {
      id: "expertise",
      name: "View Technical Skills (3 Categories)",
      category: "Navigation",
      icon: Layers,
      run: () => jumpToSection("expertise"),
    },
    {
      id: "services",
      name: "View Services Page",
      category: "Services",
      icon: Briefcase,
      run: () => {
        onClose();
        router.push("/services");
      },
    },
    {
      id: "security-architecture",
      name: "Security Architecture & Controls",
      category: "Security",
      icon: ShieldCheck,
      run: () => {
        onClose();
        router.push("/security");
      },
    },
    {
      id: "privacy-policy",
      name: "Privacy Policy & Cookie Governance",
      category: "Legal",
      icon: ShieldCheck,
      run: () => {
        onClose();
        router.push("/privacy");
      },
    },
    {
      id: "experience",
      name: "View Professional Experience",
      category: "Experience",
      icon: Briefcase,
      run: () => jumpToSection("experience"),
    },
    {
      id: "about",
      name: "About & Education",
      category: "Navigation",
      icon: User,
      run: () => jumpToSection("about"),
    },
    {
      id: "contact",
      name: "Send Direct Inquiry / Contact",
      category: "Contact",
      icon: MessageSquare,
      run: () => jumpToSection("contact"),
    },
    {
      id: "email",
      name: "Copy Direct Email Address",
      category: "Contact",
      icon: Mail,
      run: async () => {
        try {
          await navigator.clipboard.writeText(info.email);
          setStatusNotice(`Copied ${info.email} to clipboard.`);
          window.setTimeout(() => onClose(), 600);
        } catch {
          setStatusNotice(`Copy unavailable—email directly at ${info.email}.`);
        }
      },
    },
    {
      id: "github",
      name: "Open GitHub Profile (@chinmaya0011)",
      category: "External",
      icon: Github,
      run: () => {
        window.open(info.links.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "linkedin",
      name: "Connect on LinkedIn",
      category: "External",
      icon: Linkedin,
      run: () => {
        window.open(info.links.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (act) =>
      act.name.toLowerCase().includes(search.toLowerCase()) ||
      act.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown" && filtered.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp" && filtered.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      align="top"
      ariaLabel="Command palette"
      containerClassName="relative w-full max-w-xl bg-white border border-[#E7E5E0] rounded-2xl shadow-2xl overflow-hidden"
    >
      <div className="flex items-center px-4 py-3 border-b border-[#E7E5E0] gap-3 bg-white">
        <Search aria-hidden="true" className="w-4 h-4 text-[#365CF5] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-palette-listbox"
          aria-activedescendant={filtered[selectedIndex] ? `cmd-option-${filtered[selectedIndex].id}` : undefined}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Search sections, resumes, projects, or commands..."
          aria-label="Search commands"
          className="w-full px-2 py-1 rounded-md bg-transparent border border-transparent focus:border-[#2548D9] text-[#171717] text-sm placeholder-[#5C5B56] font-mono"
        />
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#FAF9F6] text-[#5C5B56] hover:text-[#171717] border border-[#E7E5E0] transition-colors shrink-0"
          aria-label="Close command palette"
        >
          <X aria-hidden="true" className="w-4 h-4" />
        </button>
      </div>

      {statusNotice && (
        <div role="status" aria-live="polite" className="px-4 py-2 bg-emerald-50 border-b border-emerald-200 text-xs font-mono text-emerald-800">
          {statusNotice}
        </div>
      )}

      <div id="command-palette-listbox" role="listbox" aria-label="Available commands" className="max-h-72 overflow-y-auto p-2 space-y-1 bg-white">
        {filtered.length === 0 ? (
          <div className="p-6 text-center space-y-3">
            <p className="text-xs font-mono text-[#555555]">
              No commands match &ldquo;{search}&rdquo;.
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FAF9F6] border border-[#E7E5E0] text-xs font-mono font-semibold text-[#171717] hover:border-[#365CF5]/40"
              >
                Clear search
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenResume) onOpenResume();
                }}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-[#365CF5]/10 border border-[#365CF5]/25 text-xs font-mono font-semibold text-[#2548D9]"
              >
                Open Resumes
              </button>
            </div>
          </div>
        ) : (
          filtered.map((action, idx) => {
            const Icon = action.icon;
            const isSelected = idx === selectedIndex;
            return (
              <button
                type="button"
                id={`cmd-option-${action.id}`}
                role="option"
                aria-selected={isSelected}
                key={action.id}
                onClick={action.run}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full text-left flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-lg transition-colors text-xs font-mono ${
                  isSelected
                    ? "bg-[#365CF5]/10 text-[#2548D9] border border-[#365CF5]/25"
                    : "text-[#171717] hover:bg-[#FAF9F6] border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon aria-hidden="true" className={`w-4 h-4 shrink-0 ${isSelected ? "text-[#2548D9]" : "text-[#555555]"}`} />
                  <span className="font-semibold truncate">{action.name}</span>
                </span>

                <span className="flex items-center gap-2 shrink-0 ml-2">
                  <span className="text-[11px] text-[#5C5B56] uppercase tracking-wider">
                    {action.category}
                  </span>
                  <ArrowRight aria-hidden="true" className={`w-3 h-3 ${isSelected ? "text-[#2548D9]" : "text-[#5C5B56]"}`} />
                </span>
              </button>
            );
          })
        )}
      </div>

      <div className="px-4 py-2.5 bg-[#FAF9F6] border-t border-[#E7E5E0] flex items-center justify-between text-[11px] font-mono text-[#5C5B56]">
        <div className="flex items-center gap-3">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>ESC Close</span>
        </div>
        <span className="text-[#2548D9] font-semibold">Chinmaya Kumar Mishra</span>
      </div>
    </AccessibleModal>
  );
}
