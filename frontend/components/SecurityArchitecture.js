"use client";

import { useRef, useState } from "react";
import {
  ShieldCheck,
  Terminal,
  Cpu,
  Lock,
  Database,
  KeyRound,
  ArrowRight,
  Code2,
} from "lucide-react";
import SectionDivider from "./SectionDivider";
import EditorialHeading from "./EditorialHeading";
import { useSectionTransition } from "@/lib/gsap";

const topologyNodes = [
  {
    id: "auth",
    code: "01",
    short: "Auth Gate",
    icon: KeyRound,
    layer: "Identity Boundary",
    snippet: `const { userId, orgId } = req.session.auth;`,
  },
  {
    id: "api",
    code: "02",
    short: "API Authz",
    icon: Lock,
    layer: "Tenant Check",
    snippet: `if (resource.orgId !== req.user.orgId) return res.status(403).end();`,
  },
  {
    id: "sast",
    code: "03",
    short: "Semgrep AST",
    icon: Terminal,
    layer: "Static Analysis",
    snippet: `pattern: $MODEL.findById($ID) // flag unscoped lookup`,
  },
  {
    id: "rag",
    code: "04",
    short: "RAG Guard",
    icon: Cpu,
    layer: "Context Scope",
    snippet: `const chunks = await retrieveScoped({ repoId, userId });`,
  },
  {
    id: "db",
    code: "05",
    short: "DB Isolation",
    icon: Database,
    layer: "Org Filter",
    snippet: `await Document.findOne({ _id: req.params.id, orgId: req.user.orgId });`,
  },
];

const caseStudies = [
  {
    id: "case-01",
    code: "LAB-01",
    title: "Semgrep SAST Pipeline",
    icon: Terminal,
    beforeCode: `app.get("/api/scans/:id", async (req, res) => {\n  const scan = await Scan.findById(req.params.id);\n  res.json(scan);\n});`,
    afterCode: `app.get("/api/scans/:id", requireAuth, async (req, res) => {\n  const scan = await Scan.findOne({ _id: req.params.id, ownerId: req.user.id });\n  if (!scan) return res.status(404).end();\n  res.json(scan);\n});`,
    tags: ["Semgrep", "SAST", "OWASP"],
  },
  {
    id: "case-02",
    code: "LAB-02",
    title: "BOLA / IDOR Isolation",
    icon: ShieldCheck,
    beforeCode: `socket.on("join-practice", (practiceId) => {\n  socket.join(\`practice:\${practiceId}\`);\n});`,
    afterCode: `socket.on("join-practice", async (practiceId) => {\n  const allowed = await verifyMembership(socket.userId, practiceId);\n  if (!allowed) return socket.emit("error", "Forbidden");\n  socket.join(\`practice:\${practiceId}\`);\n});`,
    tags: ["BOLA", "IDOR", "Socket.IO"],
  },
  {
    id: "case-03",
    code: "LAB-03",
    title: "LLM Prompt Boundaries",
    icon: Cpu,
    beforeCode: `const ctx = await vectorStore.search(userQuery);\nconst prompt = \`\${systemPrompt}\\n\${ctx}\\n\${userQuery}\`;`,
    afterCode: `const ctx = await vectorStore.search(userQuery, { repoId: authRepo.id });\nconst messages = [\n  { role: "system", content: systemPrompt },\n  { role: "user", content: \`[UNTRUSTED_DATA]\\n\${ctx}\\n[QUERY]\\n\${userQuery}\` }\n];`,
    tags: ["LLM", "RAG", "Prompt Injection"],
  },
];

export default function SecurityArchitecture() {
  const sectionRef = useRef(null);
  const [selectedNodeId, setSelectedNodeId] = useState("api");
  const [activeCaseId, setActiveCaseId] = useState("case-01");
  const [diffMode, setDiffMode] = useState("after");

  useSectionTransition(sectionRef);

  const activeNode =
    topologyNodes.find((n) => n.id === selectedNodeId) || topologyNodes[0];
  const activeCase =
    caseStudies.find((c) => c.id === activeCaseId) || caseStudies[0];

  return (
    <section
      ref={sectionRef}
      id="architecture"
      className="relative z-20 border-t border-[#1E2736] bg-[#0B0F14] scroll-mt-20 overflow-x-clip"
    >
      <SectionDivider tone="ice" />

      <div
        data-gsap-stage
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10"
      >
        <div className="mb-8">
          <EditorialHeading
            as="h2"
            text="Security Research"
            highlightWord="Research"
            className="heading-optical text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#EEF2F6] tracking-[-0.025em] leading-[1.06] font-display"
          />
        </div>

        {/* Visual Trust-Boundary Pipeline */}
        <div
          data-gsap-item
          className="rounded-xl bg-[#11161F] border border-[#1E2736] p-4 sm:p-6 mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
            {topologyNodes.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = node.id === activeNode.id;
              return (
                <div key={node.id} className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#161D28] border-[#7CB8E8]"
                        : "bg-[#0B0F14] border-[#1E2736] hover:border-[#2E3D52]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full mb-2">
                      <span
                        className={`font-terminal text-[11px] ${
                          isSelected ? "text-[#7CB8E8]" : "text-[#8B98AA]"
                        }`}
                      >
                        {node.code}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className={`w-4 h-4 ${
                          isSelected ? "text-[#7CB8E8]" : "text-[#8B98AA]"
                        }`}
                      />
                    </div>
                    <div>
                      <span className="block font-mono text-xs font-semibold text-[#EEF2F6]">
                        {node.short}
                      </span>
                      <span className="block font-terminal text-[11px] text-[#8B98AA] mt-0.5">
                        {node.layer}
                      </span>
                    </div>
                  </button>
                  {idx < topologyNodes.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden lg:block w-3.5 h-3.5 text-[#475569] shrink-0 mx-0.5 -mr-2 z-10"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-lg bg-[#070A0E] border border-[#1E2736] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
            <span className="flex items-center gap-2 text-[#7CB8E8] shrink-0">
              <Code2 aria-hidden="true" className="w-3.5 h-3.5" />
              <span>{activeNode.short}</span>
            </span>
            <code className="text-[#EEF2F6] overflow-x-auto whitespace-nowrap">
              {activeNode.snippet}
            </code>
          </div>
        </div>

        {/* Minimal Code Diff Lab */}
        <div data-gsap-item className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {caseStudies.map((cs) => {
              const Icon = cs.icon;
              const isActive = cs.id === activeCase.id;
              return (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => setActiveCaseId(cs.id)}
                  aria-pressed={isActive}
                  className={`text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                    isActive
                      ? "bg-[#161D28] border-[#7CB8E8]"
                      : "bg-[#11161F] border-[#1E2736] hover:border-[#2E3D52]"
                  }`}
                >
                  <div>
                    <span
                      className={`font-terminal text-[11px] block mb-0.5 ${
                        isActive ? "text-[#7CB8E8]" : "text-[#8B98AA]"
                      }`}
                    >
                      {cs.code}
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#EEF2F6]">
                      {cs.title}
                    </h3>
                  </div>
                  <Icon
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#7CB8E8]" : "text-[#8B98AA]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-xl bg-[#11161F] border border-[#1E2736] p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#1E2736]">
              <h3 className="font-display text-lg font-bold text-[#EEF2F6]">
                {activeCase.title}
              </h3>

              <div
                role="tablist"
                aria-label="Code pattern comparison"
                className="inline-flex p-1 rounded-lg bg-[#070A0E] border border-[#1E2736]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={diffMode === "before"}
                  onClick={() => setDiffMode("before")}
                  className={`px-3 py-1 rounded-md text-xs font-terminal transition-colors ${
                    diffMode === "before"
                      ? "bg-[#1E2736] text-[#EEF2F6] font-semibold"
                      : "text-[#8B98AA] hover:text-[#C2CCD8]"
                  }`}
                >
                  Vulnerable
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={diffMode === "after"}
                  onClick={() => setDiffMode("after")}
                  className={`px-3 py-1 rounded-md text-xs font-terminal transition-colors ${
                    diffMode === "after"
                      ? "bg-[#7CB8E8]/15 text-[#7CB8E8] border border-[#7CB8E8]/30 font-semibold"
                      : "text-[#8B98AA] hover:text-[#C2CCD8]"
                  }`}
                >
                  Hardened
                </button>
              </div>
            </div>

            <div className="rounded-lg bg-[#070A0E] border border-[#1E2736] overflow-hidden mb-4">
              <pre className="p-4 text-xs font-mono text-[#EEF2F6] overflow-x-auto leading-relaxed">
                <code>
                  {diffMode === "before"
                    ? activeCase.beforeCode
                    : activeCase.afterCode}
                </code>
              </pre>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeCase.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded bg-[#0B0F14] border border-[#1E2736] text-[11px] font-mono text-[#C2CCD8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
