import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import {
  createUser,
  findUserByEmail,
  findUserByResetToken,
  updateUser,
  userEmailExists,
} from "../repositories/userRepository.js";
import { HttpError } from "../utils/HttpError.js";
import { toPublicUser } from "../utils/publicUser.js";

export async function registerUser({ name, email, password, consent }) {
  if (
    !name?.trim() ||
    !/^\S+@\S+\.\S+$/.test(email || "") ||
    typeof password !== "string" ||
    password.length < 8 ||
    consent !== true
  ) {
    throw new HttpError(
      400,
      "Valid name, email, password (8+ characters), and consent required",
    );
  }

  const normalizedEmail = email.toLowerCase();
  if (await userEmailExists(normalizedEmail)) {
    throw new HttpError(409, "Email already registered");
  }

  await createUser({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(password, 12),
    consentAt: new Date(),
  });

  return { message: "Registration pending admin approval" };
}

export async function loginUser({ email, password }) {
  const user = await findUserByEmail(String(email || "").toLowerCase());
  if (
    !user ||
    !(await bcrypt.compare(String(password || ""), user.passwordHash))
  ) {
    throw new HttpError(401, "Invalid credentials");
  }

  if (user.status !== "approved") {
    throw new HttpError(403, "Account not approved");
  }

  return {
    token: jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: "8h",
    }),
    user: toPublicUser(user),
  };
}

export async function requestPasswordReset(email) {
  const user = await findUserByEmail(String(email || "").toLowerCase());

  if (user) {
    const rawToken = crypto.randomBytes(32).toString("hex");
    user.resetTokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    user.resetExpires = new Date(Date.now() + 15 * 60 * 1000);
    await updateUser(user);
    console.info("DEV ONLY reset token for", user.email, rawToken);
  }

  return { message: "If the account exists, reset instructions will be sent" };
}

export async function resetPassword(token, password) {
  const tokenHash = crypto
    .createHash("sha256")
    .update(String(token || ""))
    .digest("hex");
  const user = await findUserByResetToken(tokenHash, new Date());

  if (!user || String(password || "").length < 8) {
    throw new HttpError(400, "Invalid reset token or password");
  }

  user.passwordHash = await bcrypt.hash(password, 12);
  user.resetTokenHash = undefined;
  user.resetExpires = undefined;
  await updateUser(user);

  return { message: "Password changed" };
}
