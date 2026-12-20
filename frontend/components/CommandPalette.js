"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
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
      id: "projects",
      name: "Security Projects",
      category: "Projects",
      icon: FolderGit2,
      run: () => jumpToSection("projects"),
    },
    {
      id: "expertise",
      name: "Security Capabilities",
      category: "Capabilities",
      icon: Layers,
      run: () => jumpToSection("expertise"),
    },
    {
      id: "about",
      name: "Security Focus & Credentials",
      category: "Profile",
      icon: User,
      run: () => jumpToSection("about"),
    },
    {
      id: "blog",
      name: "Security Advisories & Write-Ups",
      category: "Writing",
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
      id: "services",
      name: "Security Services",
      category: "Services",
      icon: Briefcase,
      run: () => {
        onClose();
        router.push("/services");
      },
    },
    {
      id: "security-architecture",
      name: "Platform Security Posture",
      category: "Security",
      icon: ShieldCheck,
      run: () => {
        onClose();
        router.push("/security");
      },
    },
    {
      id: "privacy-policy",
      name: "Privacy Policy",
      category: "Legal",
      icon: ShieldCheck,
      run: () => {
        onClose();
        router.push("/privacy");
      },
    },
    {
      id: "experience",
      name: "Experience Timeline",
      category: "Experience",
      icon: Briefcase,
      run: () => jumpToSection("experience"),
    },
    {
      id: "contact",
      name: "Contact",
      category: "Contact",
      icon: MessageSquare,
      run: () => jumpToSection("contact"),
    },
    {
      id: "email",
      name: "Copy Direct Email",
      category: "Contact",
      icon: Mail,
      run: async () => {
        try {
          await navigator.clipboard.writeText(info.email);
          setStatusNotice(`Copied ${info.email}`);
          window.setTimeout(() => onClose(), 600);
        } catch {
          setStatusNotice(`Email: ${info.email}`);
        }
      },
    },
    {
      id: "github",
      name: "GitHub (@chinmaya0011)",
      category: "External",
      icon: Github,
      run: () => {
        window.open(info.links.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "linkedin",
      name: "LinkedIn",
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
      containerClassName="relative w-full max-w-xl bg-[#0B0B0D] border border-zinc-700 rounded-[2px] shadow-2xl overflow-hidden"
    >
      <div className="flex items-center px-4 py-3 border-b border-zinc-800 gap-3 bg-[#09090B]">
        <Search aria-hidden="true" className="w-4 h-4 text-white shrink-0" />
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
          placeholder="Search sections, resume, or links..."
          aria-label="Search commands"
          className="w-full px-2 py-1 rounded-md bg-transparent border border-transparent focus:border-white text-white text-sm placeholder-zinc-500 font-terminal"
        />
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[#111114] text-zinc-400 hover:text-white border border-zinc-800 transition-colors shrink-0"
          aria-label="Close command palette"
        >
          <X aria-hidden="true" className="w-4 h-4" />
        </button>
      </div>

      {statusNotice && (
        <div role="status" aria-live="polite" className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-xs font-terminal text-white">
          {statusNotice}
        </div>
      )}

      <div id="command-palette-listbox" role="listbox" aria-label="Available commands" className="max-h-72 overflow-y-auto p-2 space-y-1 bg-[#111114]">
        {filtered.length === 0 ? (
          <div className="p-6 text-center space-y-3">
            <p className="text-xs font-terminal text-zinc-400">
              No matches for &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-[#09090B] border border-zinc-800 text-xs font-mono font-semibold text-white"
            >
              Clear
            </button>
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
                className={`w-full text-left flex items-center justify-between px-3 py-2.5 min-h-[42px] rounded-lg transition-colors text-xs font-mono ${
                  isSelected
                    ? "bg-zinc-900 text-white border border-zinc-700"
                    : "text-zinc-300 hover:bg-[#09090B] border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon aria-hidden="true" className={`w-4 h-4 shrink-0 ${isSelected ? "text-white" : "text-zinc-400"}`} />
                  <span className="font-semibold truncate">{action.name}</span>
                </span>

                <span className="flex items-center gap-2 shrink-0 ml-2">
                  <span className="text-[11px] font-terminal text-zinc-500 uppercase tracking-wider">
                    {action.category}
                  </span>
                  <ArrowRight aria-hidden="true" className={`w-3 h-3 ${isSelected ? "text-white" : "text-zinc-500"}`} />
                </span>
              </button>
            );
          })
        )}
      </div>

      <div className="px-4 py-2.5 bg-[#050507] border-t border-zinc-800 flex items-center justify-between text-[11px] font-terminal text-zinc-500">
        <div className="flex items-center gap-3">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>ESC Close</span>
        </div>
        <span className="text-white font-semibold">Chinmaya K. Mishra</span>
      </div>
    </AccessibleModal>
  );
}
