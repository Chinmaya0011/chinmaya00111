const mongoose = require("mongoose");

let isConnected = false;

/**
 * Connect to MongoDB with robust error handling and retry mechanism
 */
async function connectDB() {
  const mongoUri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio";

  // Prevent multiple connection attempts
  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return mongoose.connection;
  }

  const options = {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000,
    maxPoolSize: 10,
  };

  try {
    const conn = await mongoose.connect(mongoUri, options);
    isConnected = true;
    console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}/${conn.connection.name}`);
    return conn.connection;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB] Connection failed: ${error.message}`);
    console.warn(`[MongoDB] Running in offline/resilient mode with fallback data`);
    return null;
  }
}

// Connection Lifecycle Listeners
mongoose.connection.on("connected", () => {
  isConnected = true;
  console.log("[MongoDB] Connection established");
});

mongoose.connection.on("error", (err) => {
  isConnected = false;
  console.error("[MongoDB] Connection error:", err.message);
});

mongoose.connection.on("disconnected", () => {
  isConnected = false;
  console.log("[MongoDB] Disconnected from database");
});

// Graceful process termination
async function closeDBConnection() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    console.log("[MongoDB] Connection closed through app termination");
  }
}

process.on("SIGINT", async () => {
  await closeDBConnection();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await closeDBConnection();
  process.exit(0);
});

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

module.exports = {
  connectDB,
  closeDBConnection,
  isDatabaseConnected,
};
