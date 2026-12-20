
import dns from "node:dns";
import mongoose from "mongoose";

export async function connectDatabase() {
  try {
    if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) {
      throw new Error("Configure MONGODB_URI and JWT_SECRET");
    }

    // Configure Google DNS for MongoDB Atlas SRV lookup
    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB Connected Successfully");

    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
}
