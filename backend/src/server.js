const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB, isDatabaseConnected } = require("./config/db");
const { seedDatabaseIfNeeded } = require("./scripts/seed");

const portfolioRoutes = require("./routes/portfolioRoutes");
const blogRoutes = require("./routes/blogRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

const allowedOrigins = [
  CLIENT_URL,
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://www.chinmayakumarmishra.sbs",
  "https://chinmayakumarmishra.sbs",
];

// Security & Parsing Middlewares
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. server-to-server, curl, Next.js rewrites)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Lightweight Request Logger
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// System Health Check (includes MongoDB status)
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "portfolio-backend",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    database: {
      status: isDatabaseConnected() ? "connected" : "offline",
      type: "MongoDB / Mongoose",
    },
  });
});

// Mount Resource Routes
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contact", contactRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Internal Server Error:", err);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Start Server & Initialize Database
if (process.env.NODE_ENV !== "test") {
  (async () => {
    // Attempt MongoDB connection
    await connectDB();
    // Auto-seed initial datasets if database is connected and empty
    await seedDatabaseIfNeeded();

    app.listen(PORT, () => {
      console.log(`===============================================`);
      console.log(`🚀 Portfolio Express Backend listening on :${PORT}`);
      console.log(`   MongoDB:   ${isDatabaseConnected() ? "CONNECTED ✅" : "OFFLINE / RESILIENT FALLBACK ⚠️"}`);
      console.log(`   Health:    http://localhost:${PORT}/api/health`);
      console.log(`   Portfolio: http://localhost:${PORT}/api/portfolio`);
      console.log(`   Blogs:     http://localhost:${PORT}/api/blogs`);
      console.log(`   Contact:   http://localhost:${PORT}/api/contact`);
      console.log(`===============================================`);
    });
  })();
}

module.exports = app;
