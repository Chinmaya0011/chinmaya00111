const {
  personalInfo,
  expertiseAreas,
  projects,
  experiences,
  servicesData,
  clientExperience,
  servicesCta,
  education,
  certifications
} = require("../data/portfolioData");

// Get complete portfolio overview
exports.getPortfolio = (req, res) => {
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
};

// Get personal information
exports.getPersonalInfo = (req, res) => {
  res.status(200).json({
    success: true,
    data: personalInfo
  });
};

// Get all projects
exports.getProjects = (req, res) => {
  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects
  });
};

// Get project by ID
exports.getProjectById = (req, res) => {
  const { id } = req.params;
  const project = projects.find((p) => p.id === id);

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
