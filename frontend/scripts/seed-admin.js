import { getDb } from "../lib/mongodb.js";
import { seedOwnerAdmin } from "../lib/adminAuth.js";

async function run() {
  const db = await getDb();
  if (!db) {
    console.error("Failed to connect to MongoDB. Check MONGODB_URI in .env.");
    process.exit(1);
  }

  const seeded = await seedOwnerAdmin(db);
  console.log(`Admin account seeded cleanly in ${db.databaseName}.admin_users -> ${seeded.username} (${seeded.role})`);
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed error:", err?.message || err);
  process.exit(1);
});
