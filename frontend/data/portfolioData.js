// Centralized Source of Truth for Chinmaya Kumar Mishra
// Full-Stack Developer | Application Security | Cybersecurity
// Canonical Domain: https://www.chinmayakumarmishra.sbs/

export const personalInfo = {
  name: "Chinmaya Kumar Mishra",
  alternateNames: ["Chinmay Kumar Mishra", "Chinmaya Mishra", "Chinmay Mishra", "Chinmaya K. Mishra"],
  brand: "Chinmaya Kumar Mishra",
  brandShort: "CM",
  brandSlug: "chinmaya00111",
  title: "Full-Stack Developer | Application Security | Cybersecurity",
  tag: "Full-Stack Developer",
  specialization: "Full-Stack Developer | Application Security | Cybersecurity",
  headline: "I build web apps, APIs, and practical security tools.",
  location: "Bhubaneswar, Odisha, India",
  heroLocation: "Bhubaneswar, India · Open to Remote & Hybrid",
  email: "imchinu17@gmail.com",
  phone: "7077835119",
  links: {
    github: "https://github.com/chinmaya0011",
    linkedin: "https://www.linkedin.com/in/chinmaya00111/",
    portfolio: "https://www.chinmayakumarmishra.sbs/",
    email: "mailto:imchinu17@gmail.com",
    resume: "/resumes/Chinmaya_AI_AppSec_Resume.pdf"
  },
  resumeTitle: "Full-Stack & Application Security Resume",
  heroIntro: "",
  aboutHeading: "Building applications and checking how they break.",
  aboutBio: [
    "I am a Full-Stack Developer based in Bhubaneswar, India. Most of my day-to-day work involves building web applications, backend APIs, and database-driven tools using JavaScript, React, Next.js, Node.js, Express.js, and MongoDB.",
    "Over time, working on multi-user apps, authentication flows, and third-party integrations got me interested in application security. Small mistakes in how requests are checked or how data is scoped can easily become real bugs, so I started spending more time on code reviews and testing endpoints carefully.",
    "When I write code, I try to keep backend boundaries clean, validate inputs consistently, and write queries that are easy to reason about. Recently, I have also been working with LLM integrations and static analysis tools like Semgrep to see how AI can support developers during code review."
  ],
  contactHeading: "Get in Touch",
  contactDescription:
    "Open to full-time Full-Stack Developer, Application Security, and AI Security roles, as well as freelance development projects and technical collaborations."
};

// Technical Skills organized into 3 focused categories
export const expertiseAreas = [
  {
    id: "fullstack",
    areaNumber: "01",
    title: "Full-Stack Development",
    description:
      "Building responsive web applications, REST APIs, real-time features, and database-backed services.",
    points: [
      "Frontend interfaces with React and Next.js.",
      "Backend APIs and services with Node.js and Express.js.",
      "Data modeling and persistence using MongoDB.",
      "Real-time updates with Socket.IO.",
      "Version control and containerization with Git and Docker."
    ],
    technologies: [
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Socket.IO",
      "Git",
      "Docker"
    ]
  },
  {
    id: "appsec",
    areaNumber: "02",
    title: "Application Security & Cybersecurity",
    description:
      "Testing web applications and APIs for common flaws, reviewing code, and documenting practical fixes.",
    points: [
      "Web application and API security testing (OWASP Top 10).",
      "Authentication, session, and authorization reviews.",
      "Checking for IDOR/BOLA, SQL Injection, and Cross-Site Scripting (XSS).",
      "Secure code review and static analysis with Semgrep.",
      "Authorized testing using Burp Suite, OWASP ZAP, and Nmap."
    ],
    technologies: [
      "OWASP Top 10",
      "Web Application Security",
      "API Security",
      "Authentication & Authorization",
      "IDOR / BOLA",
      "SQL Injection",
      "Cross-Site Scripting (XSS)",
      "Secure Code Review",
      "Burp Suite",
      "OWASP ZAP",
      "Semgrep",
      "Nmap"
    ]
  },
  {
    id: "ai-sec",
    areaNumber: "03",
    title: "AI & Security",
    description:
      "Integrating LLMs into developer workflows and researching security risks in RAG and AI applications.",
    points: [
      "Building product features with the OpenAI API and LLMs.",
      "Implementing Retrieval-Augmented Generation (RAG) workflows.",
      "Exploring AI-assisted code analysis and triage.",
      "Researching prompt injection and LLM application security."
    ],
    technologies: [
      "OpenAI API",
      "LLM Integrations",
      "Retrieval-Augmented Generation (RAG)",
      "AI-assisted Code Analysis",
      "Prompt Injection Research",
      "LLM Application Security"
    ]
  }
];

export const technicalSkills = expertiseAreas;

// Selected Engineering Work (3 verified projects)
export const projects = [
  {
    id: "github-scanner",
    number: "PROJECT 01",
    status: "Open Source",
    title: "GitHub Security Scanner",
    subtitle: "Automated Repository Scanning Dashboard",
    description:
      "Connects GitHub repositories with automated Semgrep security scanning workflows so developers can track vulnerability findings from a unified dashboard.",
    problem:
      "Running static analysis manually across multiple repositories makes it harder to keep track of findings, and scan data needs clear ownership checks when connected to user accounts.",
    implementation:
      "Built a Next.js security dashboard backed by Node.js, Express.js, and MongoDB APIs. It integrates with GitHub repositories to trigger Semgrep-based code scanning, store vulnerability findings, and inspect results by repository.",
    securityConsiderations:
      "Scoped GitHub repository access to authorized installations and verified user ownership on backend API endpoints before returning scan results.",
    technologies: ["Next.js", "Node.js", "Express.js", "MongoDB", "Semgrep", "GitHub Integration", "REST APIs"],
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Semgrep", "GitHub Integration", "REST APIs"],
    githubUrl: "https://github.com/chinmaya0011/github-scanner-platform",
    liveUrl: "https://scanner.chinmayamishra.dev"
  },
  {
    id: "ai-github-assistant",
    number: "PROJECT 02",
    status: "Open Source",
    title: "AI GitHub Repository Assistant",
    subtitle: "LLM & RAG Codebase Assistant",
    description:
      "Lets developers connect GitHub repositories and ask questions about code structure and behavior through LLM-powered, RAG-based workflows.",
    problem:
      "Reading through unfamiliar repositories to understand how routes, helpers, and models connect takes time when searching file by file.",
    implementation:
      "Developed a Next.js frontend and Express.js backend that connects to GitHub repositories, prepares code context for RAG-based retrieval, and uses LLM integrations to answer developer questions about the repository.",
    securityConsiderations:
      "Scoped repository context retrieval to authorized repositories on the backend and explored how untrusted repository files should be separated from system instructions.",
    technologies: ["Next.js", "Express.js", "MongoDB", "OpenAI API", "RAG", "GitHub Integration"],
    stack: ["Next.js", "Express.js", "MongoDB", "OpenAI API", "RAG", "GitHub Integration"],
    githubUrl: "https://github.com/chinmaya0011/ai-github-chatbot",
    liveUrl: "https://aichat.chinmayamishra.dev"
  },
  {
    id: "booksaathi",
    number: "PROJECT 03",
    status: "Open Source",
    title: "BookSaathi",
    subtitle: "Multi-Tenant Practice Management Application",
    description:
      "A multi-tenant practice management application with appointment scheduling, user and organization management, real-time Socket.IO updates, and payment integration.",
    problem:
      "Independent practices need a clean way to manage bookings, keep staff and organization accounts separated, and sync schedule changes across active sessions.",
    implementation:
      "Built with Next.js, React, Node.js, and MongoDB. Features backend APIs for user and organization management, appointment tracking, real-time schedule updates via Socket.IO, and payment integration.",
    securityConsiderations:
      "Filtered database reads and writes by organization ID on backend API routes and checked user session permissions before allowing Socket.IO room subscriptions or appointment changes.",
    technologies: ["Next.js", "React", "Node.js", "MongoDB", "REST APIs", "Socket.IO", "Payment Integration"],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "REST APIs", "Socket.IO", "Payment Integration"],
    githubUrl: "https://github.com/chinmaya0011/booksaathi-saas",
    liveUrl: "https://booksaathi.com"
  }
];

// Professional Experience Timeline
export const experiences = [
  {
    id: "secure-code",
    company: "Secure Code LLC",
    role: "Full-Stack Developer",
    location: "Remote | Texas, USA",
    period: "July 2025 – Present",
    isCurrent: true,
    description:
      "Building full-stack application security workflows with Next.js, React, and Node.js backend APIs, including GitHub integrations, Semgrep security scanning, and AI-assisted vulnerability analysis.",
    tags: ["Next.js", "React", "Node.js", "GitHub Integration", "Semgrep", "AppSec Workflows"]
  },
  {
    id: "metadee-ai",
    company: "Metadee AI",
    role: "Full-Stack Web Developer",
    location: "Remote | Delhi, India",
    period: "January 2025 – June 2025",
    isCurrent: false,
    description:
      "Worked on full-stack web application development using React and Node.js, building REST APIs and integrating OpenAI and RAG-based product features.",
    tags: ["React", "Node.js", "REST APIs", "OpenAI API", "RAG"]
  },
  {
    id: "freelance",
    company: "Freelance Development",
    role: "Self-Employed",
    location: "Remote",
    period: "2021 – Present",
    isCurrent: true,
    description:
      "Worked on 20+ client projects, building websites and web applications, developing backend APIs, fixing bugs, and handling deployment and maintenance.",
    tags: ["React", "Next.js", "Node.js", "MongoDB", "REST APIs"]
  }
];

// Services Data
export const servicesData = [
  {
    number: "01",
    id: "fullstack-dev",
    title: "Full-Stack Development",
    contactTopic: "Full-Stack Development Project",
    description: "Building web applications, SaaS platforms, dashboards, and backend APIs.",
    services: [
      "Business websites and web applications.",
      "SaaS platforms and admin dashboards.",
      "Backend APIs and database integration.",
      "Deployment and ongoing maintenance."
    ],
    technologies: ["Next.js", "React", "Node.js", "Express.js", "MongoDB"]
  },
  {
    number: "02",
    id: "app-dev",
    title: "Application Development",
    contactTopic: "Application Development & Fixes",
    description: "Custom feature development, third-party API integrations, and debugging.",
    services: [
      "Custom frontend and backend development.",
      "Third-party API integrations.",
      "Improvements to existing applications.",
      "Bug fixing and debugging."
    ],
    technologies: ["JavaScript", "React", "Node.js", "REST APIs", "Socket.IO"]
  },
  {
    number: "03",
    id: "app-security",
    title: "Application Security",
    contactTopic: "Application Security / Code Audit",
    description: "Reviewing web applications, APIs, and codebases to help identify and document security weaknesses.",
    services: [
      "Web application security reviews and OWASP Top 10 assessments.",
      "API security testing and IDOR/BOLA checks.",
      "Authentication and authorization reviews.",
      "Secure code review and clear vulnerability documentation."
    ],
    technologies: ["OWASP Top 10", "Burp Suite", "OWASP ZAP", "Semgrep", "API Security"],
    disclaimer: "Security testing is performed only with proper authorization and an agreed scope."
  },
  {
    number: "04",
    id: "ai-llm-sec",
    title: "AI & LLM Security",
    contactTopic: "AI & LLM Security Review",
    description: "Evaluating AI-powered features, RAG pipelines, and tool-calling integrations for prompt injection and data leakage.",
    services: [
      "AI application security reviews.",
      "Prompt injection testing.",
      "RAG security and permission reviews.",
      "Data leakage analysis and AI tool-calling authorization checks."
    ],
    technologies: ["OpenAI API", "RAG", "Prompt Injection", "LLM Security", "Access Control"],
    disclaimer: "Security testing is performed only with proper authorization and an agreed scope."
  }
];

export const clientExperience = {
  headline: "20+ Client Projects Completed",
  description:
    "I have worked on more than 20 client projects across different stages—understanding requirements, building websites and APIs, fixing bugs, and handling deployment and maintenance."
};

export const servicesCta = {
  heading: "Want to Work Together?",
  description: "Reach out to discuss full-time roles, freelance builds, or authorized security reviews.",
  email: "imchinu17@gmail.com",
  phone: "+91 7077835119",
  whatsappNumber: "917077835119",
  location: "Bhubaneswar, Odisha, India",
  whatsappUrl:
    "https://wa.me/917077835119?text=Hello%20Chinmaya%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
};

// Education
export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Parala Maharaja Engineering College",
  location: "Berhampur, Odisha, India",
  period: "July 2018 – July 2021"
};

export const certifications = [];
