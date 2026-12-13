const BlogPost = require("../models/BlogPost");
const { blogPosts, getPostBySlug } = require("../data/blogsData");
const { isDatabaseConnected } = require("../config/db");

// Get all blog publications
exports.getBlogPosts = async (req, res) => {
  try {
    const { tag, featured, search } = req.query;

    if (isDatabaseConnected()) {
      const filter = {};
      if (featured === "true") {
        filter.featured = true;
      }
      if (tag) {
        filter.tags = tag.toLowerCase();
      }
      if (search && search.trim()) {
        filter.$text = { $search: search.trim() };
      }

      const posts = await BlogPost.find(filter)
        .select("-sections")
        .sort({ isoDate: -1 })
        .lean();

      if (posts && posts.length > 0) {
        return res.status(200).json({
          success: true,
          count: posts.length,
          data: posts,
        });
      }
    }

    // Fallback data when MongoDB is offline or empty
    let results = [...blogPosts];

    if (featured === "true") {
      results = results.filter((p) => p.featured);
    }

    if (tag) {
      const searchTag = tag.toLowerCase();
      results = results.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === searchTag)
      );
    }

    const summaries = results.map((post) => ({
      slug: post.slug,
      title: post.title,
      subtitle: post.subtitle,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
      publishedAt: post.publishedAt,
      isoDate: post.isoDate,
      readTime: post.readTime,
      category: post.category,
      featured: post.featured,
      tags: post.tags,
      summary: post.summary,
    }));

    return res.status(200).json({
      success: true,
      count: summaries.length,
      data: summaries,
    });
  } catch (error) {
    console.error("[Blog Controller] getBlogPosts error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to retrieve blog publications.",
    });
  }
};

// Get single blog post by slug with full content
exports.getBlogPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (isDatabaseConnected()) {
      const post = await BlogPost.findOneAndUpdate(
        { slug },
        { $inc: { views: 1 } },
        { new: true }
      ).lean();

      if (post) {
        return res.status(200).json({
          success: true,
          data: post,
        });
      }
    }

    // Fallback data when MongoDB is offline or post not yet seeded
    const fallbackPost = getPostBySlug(slug);

    if (!fallbackPost) {
      return res.status(404).json({
        success: false,
        error: `Publication with slug '${slug}' was not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: fallbackPost,
    });
  } catch (error) {
    console.error("[Blog Controller] getBlogPostBySlug error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to retrieve blog post details.",
    });
  }
};

// Get all unique tags and categories
exports.getCategoriesAndTags = async (req, res) => {
  try {
    if (isDatabaseConnected()) {
      const categories = await BlogPost.distinct("category");
      const tags = await BlogPost.distinct("tags");

      if (categories.length > 0 || tags.length > 0) {
        return res.status(200).json({
          success: true,
          data: {
            categories: categories.sort(),
            tags: tags.sort(),
          },
        });
      }
    }

    // Fallback data
    const categories = [...new Set(blogPosts.map((p) => p.category))];
    const tags = [...new Set(blogPosts.flatMap((p) => p.tags))];

    return res.status(200).json({
      success: true,
      data: {
        categories: categories.sort(),
        tags: tags.sort(),
      },
    });
  } catch (error) {
    console.error("[Blog Controller] getCategoriesAndTags error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to retrieve categories and tags.",
    });
  }
};

// Create a new blog post (REST API creation endpoint)
exports.createBlogPost = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        error: "Database is currently offline. Cannot create post.",
      });
    }

    const newPost = await BlogPost.create(req.body);
    return res.status(201).json({
      success: true,
      data: newPost,
    });
  } catch (error) {
    console.error("[Blog Controller] createBlogPost error:", error);
    return res.status(400).json({
      success: false,
      error: error.message || "Failed to create publication.",
    });
  }
};
