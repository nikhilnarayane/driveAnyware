import mongoose from "mongoose";
import {
  createCourse as createCourseRecord,
  findCourseById,
  findPublishedCourseById,
  findPublishedCourses,
  updateCourseById,
} from "../repositories/courseRepository.js";
import {
  enrollUser,
  findEnrollment,
  saveEnrollment,
} from "../repositories/enrollmentRepository.js";
import { HttpError } from "../utils/HttpError.js";

export async function listPublishedCourses() {
  const courses = await findPublishedCourses();

  return courses.map((course) => ({
    ...course,
    questions: course.questions?.map((question) => ({
      text: question.text,
      options: question.options,
      translations: question.translations,
    })),
  }));
}

export async function enrollInCourse(userId, courseId) {
  if (
    !mongoose.isValidObjectId(courseId) ||
    !(await findPublishedCourseById(courseId))
  ) {
    throw new HttpError(404, "Course not found");
  }

  return enrollUser(userId, courseId);
}

export async function completeCourseSection(userId, courseId, sectionIndex) {
  const course = await findCourseById(courseId);
  const index = Number(sectionIndex);

  if (
    !course ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= course.sections.length
  ) {
    throw new HttpError(400, "Invalid section");
  }

  const enrollment = await findEnrollment(userId, course.id);
  if (!enrollment) {
    throw new HttpError(403, "Enroll first");
  }

  if (!enrollment.completedSections.includes(index)) {
    enrollment.completedSections.push(index);
  }
  enrollment.percent = Math.round(
    (enrollment.completedSections.length / course.sections.length) * 100,
  );
  await saveEnrollment(enrollment);

  return enrollment;
}

export async function submitCourseExam(userId, courseId, answers = {}) {
  answers = answers || {};
  const course = await findCourseById(courseId);
  const enrollment = await findEnrollment(userId, courseId);

  if (
    !course ||
    !enrollment ||
    enrollment.percent !== 100 ||
    !course.questions.length
  ) {
    throw new HttpError(400, "Complete lessons before exam");
  }

  const correctAnswers = course.questions.reduce(
    (count, question, index) =>
      count + (Number(answers[index]) === question.correctIndex ? 1 : 0),
    0,
  );
  const score = Math.round((correctAnswers / course.questions.length) * 100);

  enrollment.examScore = score;
  if (score >= 70) {
    enrollment.status = "completed";
  }
  await saveEnrollment(enrollment);

  return { score, passed: score >= 70 };
}

export function createCourse(courseData) {
  return createCourseRecord(courseData);
}

export async function updateCourse(courseId, body) {
  const allowedFields = [
    "title",
    "description",
    "translations",
    "sections",
    "questions",
    "published",
  ];
  const update = Object.fromEntries(
    Object.entries(body).filter(([key]) => allowedFields.includes(key)),
  );
  const course = await updateCourseById(courseId, { $set: update });

  if (!course) {
    throw new HttpError(404, "Not found");
  }

  return course;
}
