import { Enrollment } from "../models/Enrollment.js";

export function findProgress(filter) {
  return Enrollment.find(filter).lean();
}

export function findEnrollment(userId, courseId) {
  return Enrollment.findOne({ userId, courseId });
}

export function enrollUser(userId, courseId) {
  return Enrollment.findOneAndUpdate(
    { userId, courseId },
    { $setOnInsert: { userId, courseId } },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
}

export function saveEnrollment(enrollment) {
  return enrollment.save();
}
