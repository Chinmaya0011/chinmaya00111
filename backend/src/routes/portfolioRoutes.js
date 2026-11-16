const express = require("express");
const router = express.Router();
const {
  getPortfolio,
  getPersonalInfo,
  getProjects,
  getProjectById,
  getSkills,
  getServices,
  getExperiences,
  getEducationAndCerts
} = require("../controllers/portfolioController");

router.get("/", getPortfolio);
router.get("/personal-info", getPersonalInfo);
router.get("/projects", getProjects);
router.get("/projects/:id", getProjectById);
router.get("/skills", getSkills);
router.get("/services", getServices);
router.get("/experience", getExperiences);
router.get("/education", getEducationAndCerts);

module.exports = router;
