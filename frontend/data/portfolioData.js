// Centralized Source of Truth for Chinmaya Kumar Mishra
// Application Security Engineer | Full-Stack Developer
// Canonical Domain: https://www.chinmayakumarmishra.sbs/

export const personalInfo = {
  name: "Chinmaya Kumar Mishra",
  alternateNames: ["Chinmay Kumar Mishra", "Chinmaya Mishra", "Chinmay Mishra", "Chinmaya K. Mishra"],
  brand: "Chinmaya Kumar Mishra",
  brandShort: "CM",
  brandSlug: "chinmaya00111",
  title: "Application Security Engineer",
  tag: "Application Security",
  specialization: "Application Security & Software Engineering",
  headline: "Securing web applications, backend APIs, and AI-enabled products.",
  location: "Bhubaneswar, Odisha, India",
  heroLocation: "Bhubaneswar, India",
  email: null,
  phone: null,
  links: {
    github: "https://github.com/chinmaya0011",
    linkedin: "https://www.linkedin.com/in/chinmaya00111/",
    portfolio: "https://www.chinmayakumarmishra.sbs/",
  },
  resumeTitle: "Application Security & Engineering Resume",
  heroIntro:
    "Securing web applications, backend APIs, and AI-enabled products.",
  aboutHeading: "Approach",
  aboutBio: [
    "Application Security Engineer and Full-Stack Developer based in Bhubaneswar, India.",
    "Focused on authentication flows, access control boundaries, and practical code remediation.",
    "Experienced across multi-tenant web applications, backend APIs, and AI developer tooling.",
  ],
  contactHeading: "Contact",
  contactDescription:
    "Available for Application Security roles, authorized security reviews, and engineering work.",
};

export const expertiseAreas = [
  {
    id: "appsec",
    areaNumber: "01",
    title: "Application Security",
    description:
      "Web and API security assessments, access control reviews, and secure code analysis.",
    points: [
      "Web and API security testing",
      "Authentication, session, and authorization reviews",
      "Secure code review and static analysis",
    ],
    technologies: ["Web Security", "API Security", "Access Control", "Code Review"],
  },
  {
    id: "ai-sec",
    areaNumber: "02",
    title: "AI Application Security",
    description:
      "Building AI features with secure implementation basics, RAG access checks, and prompt-safety fundamentals.",
    points: [
      "Secure API and input/output handling in AI integrations",
      "RAG security basics and permission-scoped document retrieval",
      "Prompt injection awareness and data boundary checks",
    ],
    technologies: ["AI Security", "Secure Implementation", "RAG Security", "Prompt Safety"],
  },
  {
    id: "fullstack",
    areaNumber: "03",
    title: "Full-Stack Engineering",
    description:
      "Web applications, backend APIs, and multi-tenant data architecture.",
    points: [
      "Frontend interfaces and dashboards",
      "Backend APIs and database modeling",
      "Multi-tenant isolation and deployment",
    ],
    technologies: ["Web Applications", "Backend APIs", "Multi-Tenancy", "Architecture"],
  },
];

export const technicalSkills = expertiseAreas;

export const projects = [
  {
    id: "github-scanner",
    number: "01",
    status: "Security Tooling",
    title: "GitHub Security Scanner",
    subtitle: "Automated code & vulnerability scanning.",
    description:
      "Scans connected GitHub repositories to find vulnerabilities in your code and run automated static analysis and security checks from one dashboard.",
    problem:
      "Running manual security scans across multiple repositories makes findings hard to track and requires strict repository ownership checks.",
    implementation:
      "Built a security dashboard backed by REST APIs that connects to GitHub repositories, runs Semgrep and automated code scans, and scopes findings by owner.",
    securityConsiderations:
      "Scoped repository access to authorized installations and enforced ownership checks on every backend API route.",
    technologies: ["Security Scanning", "Vulnerability Detection", "GitHub Integration"],
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Semgrep"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "ai-github-assistant",
    number: "02",
    status: "AI Assistant",
    title: "AI GitHub Repository Chatbot",
    subtitle: "Direct GitHub App for code chat & remediation.",
    description:
      "Connects directly as a GitHub App so developers can chat with their repository code, inspect issues, and get fix suggestions and remediation guidance.",
    problem:
      "Understanding unfamiliar codebases and remediating security or logic bugs slows down teams, while naive AI bots risk exposing unauthorized repo context.",
    implementation:
      "Developed a direct GitHub App integration and RAG pipeline that retrieves authorized code context to answer questions and propose targeted remediation diffs.",
    securityConsiderations:
      "Verified GitHub App installation permissions on the backend before retrieval and separated untrusted file content from system instructions.",
    technologies: ["GitHub App", "Code Chat", "Fix Remediation"],
    stack: ["Next.js", "Express.js", "MongoDB", "OpenAI API", "RAG"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "booksaathi",
    number: "03",
    status: "SaaS Platform",
    title: "BookSaathi",
    subtitle: "Multi-profession booking links & scheduling.",
    description:
      "A multi-profession SaaS platform where professionals can create personalized booking links and share them with customers for easy appointment booking.",
    problem:
      "Independent professionals across different fields need a simple way to share booking links while keeping schedules, customers, and organizations isolated.",
    implementation:
      "Built a multi-tenant web application with shareable booking links, customer appointment flows, organization management, real-time updates, and payments.",
    securityConsiderations:
      "Derived organization scope from verified sessions on database queries and real-time room subscriptions.",
    technologies: ["Booking Links", "Multi-Tenant", "Real-Time"],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Socket.IO"],
    githubUrl: "https://github.com/chinmaya0011/booksaathi-saas",
    liveUrl: "https://booksaathi.com",
  },
];

export const experiences = [
  {
    id: "secure-code",
    company: "Secure Code LLC",
    role: "Application Security & Full-Stack Engineer",
    location: "Remote · Texas, USA",
    period: "Jul 2025 – Present",
    isCurrent: true,
    description:
      "Building application security workflows, repository integrations, and vulnerability triage systems.",
    tags: ["Application Security", "Security Workflows"],
  },
  {
    id: "freelance",
    company: "Independent Consulting",
    role: "Security & Software Consultant",
    location: "Remote",
    period: "2021 – Present",
    isCurrent: true,
    description:
      "Delivered 20+ client web applications, API integrations, and security hardening engagements.",
    tags: ["Client Delivery", "Hardening"],
  },
  {
    id: "metadee-ai",
    company: "Metadee AI",
    role: "Full-Stack Developer",
    location: "Remote · Delhi, India",
    period: "Jan 2025 – Jun 2025",
    isCurrent: false,
    description:
      "Built full-stack web applications, backend APIs, and AI product features.",
    tags: ["Web Engineering", "AI Integrations"],
  },
];

export const servicesData = [
  {
    number: "01",
    id: "web-app-dev",
    title: "Web & Application Development",
    contactTopic: "Web Application Development",
    description:
      "End-to-end development of modern web applications, SaaS platforms, dashboards, and scalable backend APIs.",
    services: [
      "Custom web apps and SaaS platforms (Next.js, React, Node.js)",
      "REST API architecture, database design, and third-party integrations",
      "Feature enhancements, bug fixing, and production hardening",
    ],
    technologies: ["Web Apps", "Application Dev", "APIs"],
  },
  {
    number: "02",
    id: "app-security",
    title: "Application Security",
    contactTopic: "Application Security Assessment",
    description:
      "Structured security reviews of web applications, APIs, and source code to catch design and authorization flaws early.",
    services: [
      "Authentication, session, and role-based access control reviews",
      "Manual source code review paired with Semgrep SAST workflows",
      "Clear remediation guidance and verification retesting",
    ],
    technologies: ["AppSec", "Code Review", "SAST"],
    disclaimer: "Performed strictly under written authorization and an agreed scope.",
  },
  {
    number: "03",
    id: "pentest",
    title: "Penetration Testing",
    contactTopic: "API Penetration Testing",
    description:
      "Authorized black-box and grey-box penetration testing for web applications and backend APIs to validate real-world exploitability.",
    services: [
      "OWASP Top 10 & API Top 10 vulnerability testing (IDOR/BOLA, injection, XSS)",
      "Business logic and multi-tenant isolation testing",
      "Reproducible findings report with severity and fix diffs",
    ],
    technologies: ["Web Pentest", "API Pentest", "OWASP"],
    disclaimer: "Performed strictly under written authorization and an agreed scope.",
  },
  {
    number: "04",
    id: "ai-llm-sec",
    title: "AI Application Security",
    contactTopic: "AI & LLM Security Review",
    description:
      "Practical security implementation for AI-powered features and RAG workflows, focused on access boundaries and safe data handling.",
    services: [
      "Secure AI integration and API input/output validation",
      "RAG security with permission-scoped document retrieval",
      "Foundational prompt-injection and data-leakage checks",
    ],
    technologies: ["AI Security", "Secure Implementation", "RAG Security"],
    disclaimer: "Performed strictly under written authorization and an agreed scope.",
  },
];

export const clientExperience = {
  headline: "20+ Client Projects Completed",
  description:
    "Delivered over 20 client builds across web applications, backend APIs, bug remediation, and production deployment.",
};

export const servicesCta = {
  heading: "Get in Touch",
  description: "Open to Application Security roles, authorized assessments, and engineering collaborations.",
  location: "Bhubaneswar, Odisha, India",
  requiresVerification: true,
};

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Parala Maharaja Engineering College",
  location: "Berhampur, Odisha, India",
  period: "2018 – 2021",
};

export const certifications = [];
