const mongoose = require("mongoose");

const sectionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    heading: { type: String, required: true },
    body: { type: String, default: "" },
    codeSnippet: {
      language: { type: String },
      title: { type: String },
      code: { type: String },
    },
    callout: {
      type: {
        type: String,
        enum: ["warning", "tip", "info", "danger", "success"],
        default: "info",
      },
      title: { type: String },
      text: { type: String },
    },
  },
  { _id: false }
);

const blogPostSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    subtitle: {
      type: String,
      trim: true,
      default: "",
    },
    metaTitle: {
      type: String,
      trim: true,
      default: "",
    },
    metaDescription: {
      type: String,
      trim: true,
      default: "",
    },
    publishedAt: {
      type: String,
      required: [true, "Published at display string is required"],
    },
    isoDate: {
      type: Date,
      default: Date.now,
      index: true,
    },
    readTime: {
      type: String,
      default: "5 min read",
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
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    summary: {
      type: String,
      required: true,
    },
    tableOfContents: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        _id: false,
      },
    ],
    sections: [sectionSchema],
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

blogPostSchema.index({ tags: 1 });
blogPostSchema.index({ title: "text", summary: "text" });

module.exports = mongoose.model("BlogPost", blogPostSchema);
