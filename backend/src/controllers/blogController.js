const { blogPosts, getPostBySlug } = require("../data/blogsData");

// Get all blog publications
exports.getBlogPosts = (req, res) => {
  const { tag, featured } = req.query;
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

  // Return article metadata summaries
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
    summary: post.summary
  }));

  res.status(200).json({
    success: true,
    count: summaries.length,
    data: summaries
  });
};

// Get single blog post by slug with full content
exports.getBlogPostBySlug = (req, res) => {
  const { slug } = req.params;
  const post = getPostBySlug(slug);

  if (!post) {
    return res.status(404).json({
      success: false,
      error: `Publication with slug '${slug}' was not found.`
    });
  }

  res.status(200).json({
    success: true,
    data: post
  });
};

// Get all unique tags and categories
exports.getCategoriesAndTags = (req, res) => {
  const categories = [...new Set(blogPosts.map((p) => p.category))];
  const tags = [...new Set(blogPosts.flatMap((p) => p.tags))];

  res.status(200).json({
    success: true,
    data: {
      categories,
      tags
    }
  });
};
