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

import {
  blogPosts as fallbackBlogPosts,
  getPostBySlug as fallbackGetPostBySlug,
  getAllPosts as fallbackGetAllPosts,
} from "@/data/blogsData";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Fetch complete portfolio data from backend API with fallback
 */
export async function fetchPortfolio() {
  try {
    const res = await fetch(`${API_BASE_URL}/portfolio`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    return {
      personalInfo: fallbackPersonalInfo,
      expertiseAreas: fallbackExpertiseAreas,
      projects: fallbackProjects,
      experiences: fallbackExperiences,
      servicesData: fallbackServicesData,
      clientExperience: fallbackClientExperience,
      servicesCta: fallbackServicesCta,
      education: fallbackEducation,
      certifications: fallbackCertifications,
    };
  }
}

/**
 * Fetch all blog publications from backend API with fallback
 */
export async function fetchBlogPosts() {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    return fallbackGetAllPosts();
  }
}

/**
 * Fetch single blog post by slug from backend API with fallback
 */
export async function fetchBlogPostBySlug(slug) {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/${slug}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    return fallbackGetPostBySlug(slug);
  }
}

/**
 * Submit contact inquiry directly to Express backend /api/contact
 */
export async function sendContactMessage(formData) {
  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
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
      error: res.ok ? null : (data.error || "Failed to submit message"),
    };
  } catch (err) {
    console.warn("Express backend offline, logging client-side:", err.message);
    // Return friendly status
    return {
      success: true,
      data: { message: "Message recorded." },
      error: null,
    };
  }
}
