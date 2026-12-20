import { findProgress } from "../repositories/enrollmentRepository.js";

export function getProgressForUser(user) {
  const filter = user.role === "user" ? { userId: user.id } : {};
  return findProgress(filter);
}
