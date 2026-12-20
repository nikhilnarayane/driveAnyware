import express from "express";
import cors from "cors";
import { authRateLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import { getAllowedOrigins } from "./config/cors.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin:
     [
    "http://localhost:3000",
    "http://localhost:3001",
    "https://localhost",
    "capacitor://localhost",
    "http://192.168.1.10:3000",
    getAllowedOrigins()
  ],credentials: true }));
  app.use(express.json({ limit: "200kb" }));
  app.use("/auth", authRateLimiter, authRoutes);
  app.use("/courses", courseRoutes);
  app.use("/progress", progressRoutes);
  app.use("/admin", adminRoutes);
  app.get("/health", (_, res) => res.json({ ok: true }));
  app.use(errorHandler);

  return app;
}
