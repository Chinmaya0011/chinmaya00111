require("dotenv").config();
const mongoose = require("mongoose");
const BlogPost = require("../models/BlogPost");
const Project = require("../models/Project");
const { blogPosts } = require("../data/blogsData");
const { projects } = require("../data/portfolioData");
const { connectDB, closeDBConnection, isDatabaseConnected } = require("../config/db");

async function seedDatabase(options = { log: true }) {
  const log = options.log ? console.log : () => {};

  try {
    if (!isDatabaseConnected()) {
      await connectDB();
    }

    if (!isDatabaseConnected()) {
      log("[Seeder] Cannot seed: MongoDB connection is not active.");
      return false;
    }

    // Seed Blog Posts
    let seededPostsCount = 0;
    for (const post of blogPosts) {
      await BlogPost.findOneAndUpdate(
        { slug: post.slug },
        { ...post, isoDate: new Date(post.isoDate) },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      seededPostsCount++;
    }
    log(`[Seeder] Seeded/updated ${seededPostsCount} blog post(s).`);

    // Seed Projects
    let seededProjectsCount = 0;
    for (let i = 0; i < projects.length; i++) {
      const proj = projects[i];
      await Project.findOneAndUpdate(
        { id: proj.id },
        { ...proj, priority: i + 1 },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      seededProjectsCount++;
    }
    log(`[Seeder] Seeded/updated ${seededProjectsCount} project(s).`);

    log("[Seeder] Database seeding completed successfully.");
    return true;
  } catch (error) {
    console.error("[Seeder] Seeding error:", error.message);
    return false;
  }
}

/**
 * Auto-seed only if collections are empty (used on server startup)
 */
async function seedDatabaseIfNeeded() {
  try {
    if (!isDatabaseConnected()) return;

    const postCount = await BlogPost.countDocuments();
    const projectCount = await Project.countDocuments();

    if (postCount === 0 || projectCount === 0) {
      console.log("[Seeder] Empty collections detected. Auto-seeding initial data into MongoDB...");
      await seedDatabase({ log: false });
      console.log("[Seeder] Initial data auto-seeded successfully.");
    }
  } catch (err) {
    console.warn("[Seeder] Auto-seed check warning:", err.message);
  }
}

// Standalone execution
if (require.main === module) {
  (async () => {
    console.log("================================================");
    console.log("🌱 Running MongoDB Database Seeder...");
    console.log("================================================");
    await seedDatabase({ log: true });
    await closeDBConnection();
    process.exit(0);
  })();
}

module.exports = {
  seedDatabase,
  seedDatabaseIfNeeded,
};
