const express = require("express");
const router = express.Router();
const {
  getBlogPosts,
  getBlogPostBySlug,
  getCategoriesAndTags,
  createBlogPost
} = require("../controllers/blogController");

router.get("/", getBlogPosts);
router.post("/", createBlogPost);
router.get("/tags", getCategoriesAndTags);
router.get("/:slug", getBlogPostBySlug);

module.exports = router;
