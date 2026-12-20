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
  email: "imchinu17@gmail.com",
  phone: "7077835119",
  links: {
    github: "https://github.com/chinmaya0011",
    linkedin: "https://www.linkedin.com/in/chinmaya00111/",
    portfolio: "https://www.chinmayakumarmishra.sbs/",
    email: "mailto:imchinu17@gmail.com",
    resume: "/resumes/Chinmaya_AI_AppSec_Resume.pdf",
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
    title: "AI & LLM Security",
    description:
      "Prompt safety, retrieval permissions, and model integration reviews.",
    points: [
      "Prompt injection and data boundary testing",
      "Retrieval permission and access checks",
      "AI tool-calling authorization",
    ],
    technologies: ["Prompt Safety", "RAG Permissions", "Data Boundaries", "Model Security"],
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
    subtitle: "Automated repository scanning dashboard.",
    description:
      "Connects GitHub repositories with automated security scanning workflows so teams can review findings from one dashboard.",
    problem:
      "Running static checks manually across multiple repositories makes findings hard to track and requires clear repository ownership checks.",
    implementation:
      "Built a security dashboard backed by REST APIs that connects to GitHub repositories, triggers code scans, and scopes results by owner.",
    securityConsiderations:
      "Scoped repository access to authorized installations and enforced ownership checks on backend API routes.",
    technologies: ["Security Scanning", "Dashboard", "GitHub Integration"],
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Semgrep"],
    githubUrl: "https://github.com/chinmaya0011/github-scanner-platform",
    liveUrl: "https://scanner.chinmayamishra.dev",
  },
  {
    id: "ai-github-assistant",
    number: "02",
    status: "AI Assistant",
    title: "AI GitHub Repository Assistant",
    subtitle: "Permission-scoped repository Q&A assistant.",
    description:
      "Lets developers query connected GitHub repositories while keeping repository access scoped to authorized users.",
    problem:
      "Unfamiliar codebases take time to navigate, while naive retrieval assistants risk leaking context or mixing untrusted files with instructions.",
    implementation:
      "Developed a web client and backend retrieval pipeline that prepares authorized repository context for natural-language queries.",
    securityConsiderations:
      "Verified repository access on the backend before retrieval and separated untrusted file content from system instructions.",
    technologies: ["AI Workflows", "Access Control", "Code Analysis"],
    stack: ["Next.js", "Express.js", "MongoDB", "OpenAI API", "RAG"],
    githubUrl: "https://github.com/chinmaya0011/ai-github-chatbot",
    liveUrl: "https://aichat.chinmayamishra.dev",
  },
  {
    id: "booksaathi",
    number: "03",
    status: "SaaS Platform",
    title: "BookSaathi",
    subtitle: "Multi-tenant practice and booking platform.",
    description:
      "A multi-tenant practice management platform with scheduling, organization accounts, real-time updates, and payments.",
    problem:
      "Shared multi-tenant applications require strict separation between organizations across API endpoints and real-time connections.",
    implementation:
      "Built an organization-scoped web application supporting appointment tracking, live schedule updates, and payment workflows.",
    securityConsiderations:
      "Derived organization scope from verified sessions on database queries and real-time room subscriptions.",
    technologies: ["Multi-Tenant", "Access Control", "Real-Time"],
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
];

export const servicesData = [
  {
    number: "01",
    id: "app-security",
    title: "Application Security",
    contactTopic: "Application Security / Code Audit",
    description: "Web, API, and source code reviews under written authorization.",
    services: [
      "Web and API security reviews",
      "Authentication and authorization checks",
      "Secure code review and fix guidance",
    ],
    technologies: ["Web Security", "API Audits", "Code Review"],
    disclaimer: "Performed strictly with written authorization and an agreed scope.",
  },
  {
    number: "02",
    id: "ai-llm-sec",
    title: "AI & LLM Security",
    contactTopic: "AI & LLM Security Review",
    description: "Prompt safety, retrieval permissions, and AI integration reviews.",
    services: [
      "Prompt injection assessments",
      "Retrieval permission reviews",
      "Data exposure and authorization checks",
    ],
    technologies: ["Prompt Safety", "Access Control", "AI Reviews"],
    disclaimer: "Performed strictly with written authorization and an agreed scope.",
  },
  {
    number: "03",
    id: "fullstack-dev",
    title: "Full-Stack Development",
    contactTopic: "Full-Stack Development Project",
    description: "Web applications, dashboards, and backend APIs built cleanly.",
    services: [
      "SaaS platforms and dashboards",
      "Backend APIs and databases",
      "Deployment and maintenance",
    ],
    technologies: ["Web Apps", "APIs", "Architecture"],
  },
  {
    number: "04",
    id: "app-dev",
    title: "Remediation & Fixes",
    contactTopic: "Application Development & Fixes",
    description: "Security patching, debugging, and improvements on existing apps.",
    services: [
      "Fixing authorization and validation bugs",
      "Third-party API integrations",
      "Stability and code improvements",
    ],
    technologies: ["Patching", "Integrations", "Debugging"],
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
  email: "imchinu17@gmail.com",
  phone: "+91 7077835119",
  whatsappNumber: "917077835119",
  location: "Bhubaneswar, Odisha, India",
  whatsappUrl:
    "https://wa.me/917077835119?text=Hello%20Chinmaya%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
};

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Parala Maharaja Engineering College",
  location: "Berhampur, Odisha, India",
  period: "2018 – 2021",
};

export const certifications = [];
