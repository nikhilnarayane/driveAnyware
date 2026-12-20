import mongoose from "mongoose";

const { Schema, model } = mongoose;

export const Enrollment = model(
  "Enrollment",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
      courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
      completedSections: { type: [Number], default: [] },
      percent: { type: Number, default: 0 },
      status: { type: String, default: "in-progress" },
      examScore: Number,
    },
    { timestamps: true },
  ),
);

Enrollment.schema.index({ userId: 1, courseId: 1 }, { unique: true });
