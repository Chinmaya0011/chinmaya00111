const express = require("express");
const router = express.Router();
const {
  getBlogPosts,
  getBlogPostBySlug,
  getCategoriesAndTags
} = require("../controllers/blogController");

router.get("/", getBlogPosts);
router.get("/tags", getCategoriesAndTags);
router.get("/:slug", getBlogPostBySlug);

module.exports = router;
