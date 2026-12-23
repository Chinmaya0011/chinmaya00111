// Centralized Source of Truth for Chinmaya Kumar Mishra
// Full-Stack Developer & Application Security Engineer
// Canonical Domain: https://www.chinmayakumarmishra.sbs/

export const personalInfo = {
  name: "Chinmaya Kumar Mishra",
  alternateNames: ["Chinmay Kumar Mishra", "Chinmaya Mishra", "Chinmay Mishra", "Chinmaya K. Mishra"],
  brand: "Chinmaya Kumar Mishra",
  brandShort: "CM",
  brandSlug: "chinmaya00111",
  title: "Full-Stack & Application Security Engineer",
  tag: "Full-Stack & AppSec",
  specialization: "Full-Stack Engineering & Application Security",
  headline: "Building web applications, backend APIs, and learning to secure AI systems.",
  location: "Bhubaneswar, Odisha, India",
  heroLocation: "Bhubaneswar, India",
  email: null,
  phone: null,
  links: {
    github: "https://github.com/chinmaya0011",
    linkedin: "https://www.linkedin.com/in/chinmaya00111/",
    portfolio: "https://www.chinmayakumarmishra.sbs/",
  },
  resumeTitle: "Full-Stack & Application Security Resume",
  heroIntro:
    "Building web applications, backend APIs, and securing modern SaaS and AI-enabled products.",
  aboutHeading: "Approach",
  aboutBio: [
    "Full-Stack Developer and Application Security Engineer based in Bhubaneswar, India, with a B.Tech in Civil Engineering from PMEC (2021).",
    "Transitioned into software development in 2022, delivered 30+ client web and Android projects, and built production systems at MetaDee AI.",
    "Currently contributing as a Founding Engineer on a cybersecurity SaaS product while deepening skills in Application Security and AI/RAG Security.",
  ],
  contactHeading: "Contact",
  contactDescription:
    "Available for Full-Stack Engineering, Application Security roles, and client web or security engagements.",
};

export const expertiseAreas = [
  {
    id: "appsec",
    areaNumber: "01",
    title: "Application Security",
    description:
      "Applying web, API, cloud, and supply-chain security practices while building and hardening SaaS products.",
    points: [
      "Web application and API security checks",
      "Authentication, session, and authorization boundaries",
      "SBOM, IaC, and static analysis workflows",
    ],
    technologies: ["Web Security", "API Security", "SBOM & IaC", "Code Review"],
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
      "30+ client projects and SaaS products built with Next.js, React, Node.js, Express.js, AWS, and databases.",
    points: [
      "Frontend interfaces, dashboards, and Android apps",
      "Backend Express.js/Node.js APIs, payments, and real-time chat",
      "AWS cloud infrastructure and production delivery",
    ],
    technologies: ["Next.js", "Express.js", "AWS", "Databases"],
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
    role: "Founding Engineer · Full-Stack & AppSec",
    location: "Remote · Texas, USA",
    period: "Jul 2025 – Present",
    isCurrent: true,
    description:
      "Founding Engineer building a cybersecurity SaaS product with Next.js dashboards, Express.js APIs, and web, API, cloud, AI, SBOM, and IaC security workflows.",
    tags: ["Next.js", "Express.js", "Application Security"],
  },
  {
    id: "freelance",
    company: "Independent Consulting",
    role: "Web & App Developer",
    location: "Remote",
    period: "Aug 2024 – Present",
    isCurrent: true,
    description:
      "Delivered 30+ client websites and Android applications directly for businesses including MughalMings, Positive Vibes Salon, DD Photography, Aproadline, and VisualAura.",
    tags: ["30+ Client Projects", "Web & Android"],
  },
  {
    id: "metadee-ai",
    company: "MetaDee AI",
    role: "Full-Stack Developer",
    location: "Remote · Delhi, India",
    period: "Jan 2025 – Jul 2025",
    isCurrent: false,
    description:
      "Built frontend and backend production features including payment gateway integrations, real-time chat systems, management workflows, and AWS cloud infrastructure.",
    tags: ["Full-Stack", "AWS & Real-Time"],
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
      "Multi-tenant isolation & privilege escalation checks",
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
  headline: "30+ Client Projects Completed",
  description:
    "Delivered more than 30 client websites and Android applications—handling requirements, design, full-stack development, and deployment.",
};

export const servicesCta = {
  heading: "Get in Touch",
  description: "Open to Full-Stack Engineering and Application Security roles, as well as client builds and authorized assessments.",
  location: "Bhubaneswar, Odisha, India",
  requiresVerification: true,
};

export const education = {
  degree: "B.Tech in Civil Engineering",
  institution: "Parala Maharaja Engineering College (PMEC)",
  location: "Berhampur, Odisha, India",
  period: "2018 – 2021",
};

export const certifications = [];
