import {
  findRegularUsers,
  updateRegularUser,
} from "../repositories/userRepository.js";
import { createCourse } from "./courseService.js";
import { HttpError } from "../utils/HttpError.js";
import { toPublicUser } from "../utils/publicUser.js";

export function listUsers() {
  return findRegularUsers();
}

export async function setUserStatus(userId, status) {
  if (!["approved", "rejected"].includes(status)) {
    throw new HttpError(400, "Invalid status");
  }

  const user = await updateRegularUser(userId, { status });
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  return toPublicUser(user);
}

export async function setUserSubscription(userId, active) {
  if (typeof active !== "boolean") {
    throw new HttpError(400, "Boolean active required");
  }

  const user = await updateRegularUser(userId, { subscriptionActive: active });
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  return toPublicUser(user);
}

export async function createAdminCourse(courseData) {
  if (
    !courseData.title?.trim() ||
    !Array.isArray(courseData.sections) ||
    !courseData.sections.length
  ) {
    throw new HttpError(400, "Course title and sections required");
  }

  return createCourse({
    title: courseData.title,
    description: courseData.description,
    translations: courseData.translations,
    sections: courseData.sections,
    questions: courseData.questions || [],
  });
}
