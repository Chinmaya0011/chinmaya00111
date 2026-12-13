const Project = require("../models/Project");
const { isDatabaseConnected } = require("../config/db");
const {
  personalInfo,
  expertiseAreas,
  projects: defaultProjects,
  experiences,
  servicesData,
  clientExperience,
  servicesCta,
  education,
  certifications
} = require("../data/portfolioData");

// Helper to get active projects from MongoDB or fallback
async function resolveProjects() {
  if (isDatabaseConnected()) {
    try {
      const dbProjects = await Project.find().sort({ priority: 1 }).lean();
      if (dbProjects && dbProjects.length > 0) {
        return dbProjects;
      }
    } catch (err) {
      console.warn("[Portfolio Controller] Project query error:", err.message);
    }
  }
  return defaultProjects;
}

// Get complete portfolio overview
exports.getPortfolio = async (req, res) => {
  try {
    const projects = await resolveProjects();
    res.status(200).json({
      success: true,
      data: {
        personalInfo,
        expertiseAreas,
        projects,
        experiences,
        servicesData,
        clientExperience,
        servicesCta,
        education,
        certifications
      }
    });
  } catch (error) {
    console.error("[Portfolio Controller] getPortfolio error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to retrieve portfolio data"
    });
  }
};

// Get personal information
exports.getPersonalInfo = (req, res) => {
  res.status(200).json({
    success: true,
    data: personalInfo
  });
};

// Get all projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await resolveProjects();
    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    console.error("[Portfolio Controller] getProjects error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to retrieve projects"
    });
  }
};

// Get project by ID
exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDatabaseConnected()) {
      const dbProject = await Project.findOne({ id }).lean();
      if (dbProject) {
        return res.status(200).json({
          success: true,
          data: dbProject
        });
      }
    }

    const project = defaultProjects.find((p) => p.id === id);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: `Project with ID '${id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error("[Portfolio Controller] getProjectById error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to retrieve project details"
    });
  }
};

// Get technical skills & expertise
exports.getSkills = (req, res) => {
  res.status(200).json({
    success: true,
    data: expertiseAreas
  });
};

// Get services & consulting
exports.getServices = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      services: servicesData,
      clientExperience,
      cta: servicesCta
    }
  });
};

// Get professional experience timeline
exports.getExperiences = (req, res) => {
  res.status(200).json({
    success: true,
    data: experiences
  });
};

// Get education & verified certifications
exports.getEducationAndCerts = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      education,
      certifications
    }
  });
};
