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

  const configuredOrigins = getAllowedOrigins();

  const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "https://driveanyware-virid.vercel.app",
    "https://localhost",
    "capacitor://localhost",
    "http://192.168.1.10:3000",
    ...(Array.isArray(configuredOrigins)
      ? configuredOrigins
      : typeof configuredOrigins === "string"
        ? configuredOrigins.split(",")
        : [])
  ].map(origin => origin.trim()).filter(Boolean);

  app.use(cors({
    origin: (origin, callback) => {
      // Allow requests without Origin (native/server-side requests)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("Blocked CORS origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  }));

  app.use(express.json({ limit: "200kb" }));

  app.use("/auth", authRateLimiter, authRoutes);
  app.use("/courses", courseRoutes);
  app.use("/progress", progressRoutes);
  app.use("/admin", adminRoutes);

  app.get("/health", (_, res) => {
    res.json({ ok: true });
  });

  app.use(errorHandler);

  return app;
}