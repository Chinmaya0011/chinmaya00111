# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Hiring managers, technical recruiters, and engineering or application security leads evaluating Chinmaya Kumar Mishra for full-time AI Application Security, Product Security, or Full-Stack Engineering roles.
- **Secondary:** Startup founders and engineering teams exploring selective freelance full-stack engineering or authorized AppSec assessments; software and security engineers reading technical publications on `/blogs`.

## Product Purpose

Personal web portfolio, technical publications hub, and contact channel (`https://www.chinmayakumarmishra.sbs/`) presenting Chinmaya Kumar Mishra's engineering work, security analysis depth, and professional history. Success means a hiring evaluator can quickly verify his combined full-stack and AppSec capabilities, inspect real project repositories and security write-ups, access role-specific resumes, and reach out directly.

## Positioning

Positions Chinmaya Kumar Mishra as an **AI Application Security Engineer & Full-Stack Builder** (currently building AI-powered application security tooling at Secure Code LLC) who approaches security from an engineering perspective: tracing architecture and data flows, identifying trust-boundary and authorization failures, integrating Semgrep/SAST workflows, and applying LLM-driven analysis to vulnerability discovery and remediation. Consulting services and technical blogging reinforce this core builder-plus-AppSec identity rather than competing with it.

## Operating Context

- **Architecture:** Monorepo containing a Next.js 15 App Router frontend (`frontend/`) and a Node.js/Express + MongoDB REST API (`backend/`) with static data fallback, containerized via `docker-compose.yml`.
- **Primary evaluation flows:** Reviewing experience, expertise, and selected projects on `/`; inspecting interactive terminal and modal details; downloading role-tailored PDF resumes; navigating via header or `Cmd/Ctrl+K` command palette; reading long-form engineering and AppSec analyses on `/blogs` and `/blogs/[slug]`; and submitting inquiries via `/api/contact`, email, LinkedIn, or WhatsApp.

## Capabilities and Constraints

- **Confirmed capabilities:** Portfolio landing page (`/`), blog index (`/blogs`) and article detail routes (`/blogs/[slug]`, with `/blog` permanent redirects), REST API (`/api/health`, `/api/portfolio`, `/api/blogs`, `/api/contact`) proxied via Next.js rewrites, interactive terminal, project/research/resume modals, and contact form submission.
- **Copy reconciliation needed in future edits:** `frontend/app/layout.js` SEO metadata still frames Chinmaya primarily as a "Full Stack Developer in Ganjam, Odisha," and `frontend/data/portfolioData.js` includes Android development in `servicesData` alongside `Bhubaneswar, Odisha, India` in `personalInfo`. Future work should prioritize the AI AppSec + Full-Stack Builder narrative while preserving valid canonical metadata and any intentionally retained regional SEO.
- **Security service boundary:** All vulnerability assessment and security testing descriptions must retain explicit authorization and agreed-scope disclaimers.
- **Unverified / placeholder items to exclude from factual claims:** `frontend/components/Testimonials.js` (initials-only client quotes) and `frontend/components/Statistics.js` synthetic metrics (`15+ Vulnerability Patterns Mitigated`, `99.9% System Uptime & Quality`) are unverified placeholders and must not be cited as confirmed proof. External live project URLs (`scanner.chinmayamishra.dev`, `aichat.chinmayamishra.dev`, `booksaathi.com`) should be verified before being represented as live production deployments.

## Brand Commitments

- **Identity:** Chinmaya Kumar Mishra (`CM`), handles `chinmaya0011` (GitHub) and `chinmaya00111` (LinkedIn), canonical site `https://www.chinmayakumarmishra.sbs/`.
- **Voice:** Engineering-led, precise, and grounded in concrete architectures, trust boundaries, and code-level remediation rather than generic marketing claims.
- **Existing assets:** Portraits and brand imagery in `frontend/public/` (`chinmaya-portrait.jpg`, `chinmaya.png`, `chinmaya.jpg`, `og-image.png`, favicons/app icons) and role-specific resumes in `frontend/public/resumes/`.

## Evidence on Hand

- **Experience (`frontend/data/portfolioData.js`):** Secure Code LLC (Full-Stack Developer, July 2025 – Present, Remote | Texas, USA); Metadee AI (Full-Stack Web Developer, Jan 2025 – June 2025, Remote | Delhi, India); Freelance Development (2021 – Present, 20+ client solutions).
- **Selected projects (`frontend/data/portfolioData.js`):** GitHub Security Scanner (`https://github.com/chinmaya0011/github-scanner-platform`), AI GitHub Repository Assistant (`https://github.com/chinmaya0011/ai-github-chatbot`), and BookSaathi (`https://github.com/chinmaya0011/booksaathi-saas`).
- **Education & certifications (`frontend/data/portfolioData.js`):** B.Tech, Parala Maharaja Engineering College, Berhampur, Odisha (July 2018 – July 2021); freeCodeCamp JavaScript Algorithms and Data Structures; Cutshort Certified JavaScript — Advanced; HackerRank Frontend Developer (React).
- **Technical publications (`backend/src/data/blogsData.js`):** *"Finding a Cross-Tenant Authorization Vulnerability in a Multi-Backend GitHub Security Scanner"* (`/blogs/broken-object-level-authorization-bola-mitigation-nodejs-nextjs`).
- **Resumes (`frontend/public/resumes/`):** `Chinmaya_AppSec_Resume.pdf`, `Chinmaya_AI_AppSec_Resume.pdf`, `Chinmaya_AI_FullStack_Resume.pdf`.
- **Absences (do not fabricate):** No verified client testimonials or verified uptime/vulnerability-count telemetry on file (`Testimonials.js` and `Statistics.js` contain unverified placeholders).

## Product Principles

1. **Demonstrate security depth through engineering specifics:** Prove AppSec and full-stack capability with real architectures, trust-boundary breakdowns, and verifiable repositories rather than unsubstantiated claims.
2. **Prioritize hiring evaluator clarity:** Keep role fit, verified projects, technical writing, and tailored resumes primary, while keeping consulting and blog paths cleanly accessible as secondary tracks.
3. **Never ship placeholder proof as fact:** Exclude or replace unverified testimonials and synthetic telemetry rather than repeating them across surfaces.
4. **Maintain explicit authorization boundaries:** Keep clear scope and authorization disclaimers on all security assessment offerings.
