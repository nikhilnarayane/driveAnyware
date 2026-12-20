import mongoose from "mongoose";

const { Schema, model } = mongoose;

export const User = model(
  "User",
  new Schema(
    {
      name: { type: String, required: true },
      email: { type: String, unique: true, lowercase: true, required: true },
      passwordHash: { type: String, required: true },
      role: {
        type: String,
        enum: ["superadmin", "admin", "user"],
        default: "user",
      },
      status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
      },
      consentAt: Date,
      subscriptionActive: { type: Boolean, default: false },
      resetTokenHash: String,
      resetExpires: Date,
    },
    { timestamps: true },
  ),
);
