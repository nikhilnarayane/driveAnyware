import jwt from "jsonwebtoken";
import { findUserById } from "../repositories/userRepository.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authenticate = asyncHandler(async (req, res, next) => {
  const rawToken = req.headers.authorization?.replace(/^Bearer /, "");
  if (!rawToken) {
    return res.status(401).json({ error: "Authentication required" });
  }

  let payload;
  try {
    payload = jwt.verify(rawToken, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }

  const user = await findUserById(payload.sub);
  if (!user || user.status !== "approved") {
    return res.status(403).json({ error: "Account not approved" });
  }

  req.user = user;
  next();
});

export function requireAdmin(req, res, next) {
  if (["admin", "superadmin"].includes(req.user.role)) {
    return next();
  }

  return res.status(403).json({ error: "Admin only" });
}

export function requireCourseAccess(req, res, next) {
  if (req.user.role !== "user" || req.user.subscriptionActive) {
    return next();
  }

  return res
    .status(403)
    .json({ error: "Active subscription or admin access required" });
}
