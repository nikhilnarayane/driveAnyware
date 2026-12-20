import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function testConnection() {
  try {
    console.log("Testing MongoDB connection...");

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    await mongoose.connection.db.admin().ping();
    console.log("MongoDB connected and ping succeeded.");
  } catch (error) {
    console.error(
      "MongoDB connection failed:",
      error.cause?.code || error.code || error.name,
    );
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

await testConnection();
