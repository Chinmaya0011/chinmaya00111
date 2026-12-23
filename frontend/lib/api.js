// Frontend API Client for communicating with the Express.js Backend
// Fallbacks ensure static site generation (SSG) and offline development never break.

import {
  personalInfo as fallbackPersonalInfo,
  expertiseAreas as fallbackExpertiseAreas,
  projects as fallbackProjects,
  experiences as fallbackExperiences,
  servicesData as fallbackServicesData,
  clientExperience as fallbackClientExperience,
  servicesCta as fallbackServicesCta,
  education as fallbackEducation,
  certifications as fallbackCertifications,
} from "@/data/portfolioData";

/**
 * Resolve the API base URL depending on execution environment:
 * - Browser (client-side): use relative `/api` to leverage Next.js rewrites proxy
 * - Server (Node.js SSR/SSG): use internal or configured backend absolute URL
 */
export function getApiBaseUrl() {
  if (typeof window !== "undefined") {
    // Client-side in browser: relative URL works across any domain/port via rewrites
    return "/api";
  }

  // Server-side (Node.js SSR / static generation)
  const serverUrl =
    process.env.INTERNAL_API_URL ||
    process.env.BACKEND_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "production"
      ? "http://portfolio-backend:5000/api"
      : "http://localhost:5000/api");

  return serverUrl.replace(/\/+$/, "");
}

function redactPersonalInfo(rawInfo) {
  const base = rawInfo && typeof rawInfo === "object" ? rawInfo : fallbackPersonalInfo;
  const links = base.links && typeof base.links === "object" ? { ...base.links } : {};
  delete links.email;
  delete links.resume;
  return {
    ...base,
    email: null,
    phone: null,
    links,
  };
}

function redactServicesCta(rawCta) {
  const base = rawCta && typeof rawCta === "object" ? rawCta : fallbackServicesCta;
  return {
    ...base,
    email: null,
    phone: null,
    whatsappNumber: null,
    whatsappUrl: null,
  };
}

function normalizeProjects(list) {
  if (!Array.isArray(list) || list.length === 0) return fallbackProjects;
  const overrides = new Map(fallbackProjects.map((p) => [p.id, p]));
  return list.map((item) => {
    const fallback = overrides.get(item.id);
    if (!fallback) return item;
    return {
      ...item,
      title: fallback.title,
      subtitle: fallback.subtitle,
      description: fallback.description,
      problem: fallback.problem,
      implementation: fallback.implementation,
      securityConsiderations: fallback.securityConsiderations,
      technologies: fallback.technologies,
      githubUrl: fallback.githubUrl,
      liveUrl: fallback.liveUrl,
    };
  });
}

function normalizeExperiences(list) {
  if (!Array.isArray(list) || list.length === 0) return fallbackExperiences;
  const byId = new Map(list.map((exp) => [exp.id, exp]));
  return fallbackExperiences.map((fallback) => {
    const remote = byId.get(fallback.id);
    return remote
      ? {
          ...remote,
          company: fallback.company,
          role: fallback.role,
          period: fallback.period,
          location: fallback.location,
          isCurrent: fallback.isCurrent,
          description: fallback.description,
          tags: fallback.tags,
        }
      : fallback;
  });
}

/**
 * Fetch complete portfolio data from backend API with fallback (redacting private PII)
 */
export async function fetchPortfolio() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json.success && json.data) {
      return {
        ...json.data,
        personalInfo: redactPersonalInfo(json.data.personalInfo),
        expertiseAreas: fallbackExpertiseAreas,
        projects: normalizeProjects(json.data.projects),
        experiences: normalizeExperiences(json.data.experiences),
        servicesData: fallbackServicesData,
        clientExperience: fallbackClientExperience,
        education: fallbackEducation,
        servicesCta: redactServicesCta(json.data.servicesCta),
      };
    }
    throw new Error("Invalid response format");
  } catch (err) {
    return {
      personalInfo: redactPersonalInfo(fallbackPersonalInfo),
      expertiseAreas: fallbackExpertiseAreas,
      projects: fallbackProjects,
      experiences: fallbackExperiences,
      servicesData: fallbackServicesData,
      clientExperience: fallbackClientExperience,
      servicesCta: redactServicesCta(fallbackServicesCta),
      education: fallbackEducation,
      certifications: fallbackCertifications,
    };
  }
}

/**
 * Fetch personal information from backend API with fallback (redacting private PII)
 */
export async function fetchPersonalInfo() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/personal-info`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return redactPersonalInfo(json.data || fallbackPersonalInfo);
  } catch (err) {
    return redactPersonalInfo(fallbackPersonalInfo);
  }
}

/**
 * Fetch all projects from backend API with fallback
 */
export async function fetchProjects() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/projects`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data || fallbackProjects;
  } catch (err) {
    return fallbackProjects;
  }
}

/**
 * Fetch single project by ID from backend API with fallback
 */
export async function fetchProjectById(id) {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/projects/${id}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data || fallbackProjects.find((p) => p.id === id) || null;
  } catch (err) {
    return fallbackProjects.find((p) => p.id === id) || null;
  }
}

/**
 * Fetch technical skills / expertise areas from backend API with fallback
 */
export async function fetchSkills() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/skills`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data || fallbackExpertiseAreas;
  } catch (err) {
    return fallbackExpertiseAreas;
  }
}

/**
 * Fetch services & consulting data from backend API with fallback
 */
export async function fetchServices() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/services`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return {
      services: json.data?.services || fallbackServicesData,
      clientExperience: json.data?.clientExperience || fallbackClientExperience,
      cta: redactServicesCta(json.data?.cta || fallbackServicesCta),
    };
  } catch (err) {
    return {
      services: fallbackServicesData,
      clientExperience: fallbackClientExperience,
      cta: redactServicesCta(fallbackServicesCta),
    };
  }
}

/**
 * Fetch professional experiences timeline from backend API with fallback
 */
export async function fetchExperiences() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/experience`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data || fallbackExperiences;
  } catch (err) {
    return fallbackExperiences;
  }
}

/**
 * Fetch education & verified certifications from backend API with fallback
 */
export async function fetchEducationAndCerts() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/portfolio/education`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return (
      json.data || {
        education: fallbackEducation,
        certifications: fallbackCertifications,
      }
    );
  } catch (err) {
    return {
      education: fallbackEducation,
      certifications: fallbackCertifications,
    };
  }
}

/**
 * Fetch all blog publications directly from backend REST API
 */
export async function fetchBlogPosts(params = {}) {
  const baseUrl = getApiBaseUrl();
  const query = new URLSearchParams();
  if (params.tag) query.set("tag", params.tag);
  if (params.featured) query.set("featured", "true");

  const queryString = query.toString() ? `?${query.toString()}` : "";

  try {
    const res = await fetch(`${baseUrl}/blogs${queryString}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.warn(`[API] fetchBlogPosts responded with status ${res.status}`);
      return [];
    }
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch (err) {
    console.warn(`[API] Failed to fetch blog posts from ${baseUrl}/blogs:`, err.message);
    return [];
  }
}

/**
 * Fetch single blog post by slug directly from backend REST API
 */
export async function fetchBlogPostBySlug(slug) {
  if (!slug) return null;
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/blogs/${encodeURIComponent(slug)}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.warn(`[API] fetchBlogPostBySlug('${slug}') responded with status ${res.status}`);
      return null;
    }
    const json = await res.json();
    return json.success && json.data ? json.data : null;
  } catch (err) {
    console.warn(`[API] Failed to fetch blog post '${slug}' from ${baseUrl}/blogs:`, err.message);
    return null;
  }
}

/**
 * Fetch unique blog categories and tags directly from backend REST API
 */
export async function fetchCategoriesAndTags() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/blogs/tags`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return { categories: [], tags: [] };
    const json = await res.json();
    return json.success && json.data ? json.data : { categories: [], tags: [] };
  } catch (err) {
    console.warn(`[API] Failed to fetch blog tags from ${baseUrl}/blogs/tags:`, err.message);
    return { categories: [], tags: [] };
  }
}

/**
 * Submit contact inquiry directly to Express backend /api/contact
 */
export async function sendContactMessage(formData) {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    return {
      success: res.ok,
      data,
      error: res.ok ? null : data.error || "Failed to submit message",
    };
  } catch (err) {
    console.warn("Express backend unreachable during contact submission:", err.message);
    return {
      success: false,
      data: null,
      error: "Unable to reach the contact server right now. Your draft is preserved—please try again or email directly.",
    };
  }
}

/**
 * Check backend health status
 */
export async function checkBackendHealth() {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/health`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    return { status: "offline", error: err.message };
  }
}
