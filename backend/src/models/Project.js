const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: [true, "Project ID is required"],
      unique: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      default: "Production",
    },
    priority: {
      type: Number,
      default: 0,
      index: true,
    },
    tagline: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      required: true,
    },
    architecture: {
      type: String,
      default: "",
    },
    highlights: [{ type: String }],
    securityFocus: [{ type: String }],
    tech: [{ type: String }],
    metrics: [{ type: String }],
    links: {
      demo: { type: String, default: "" },
      github: { type: String, default: "" },
      docs: { type: String, default: "" },
    },
    caseStudy: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ category: 1, priority: 1 });

module.exports = mongoose.model("Project", projectSchema);
