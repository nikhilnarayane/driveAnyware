import {
  completeCourseSection,
  enrollInCourse,
  listPublishedCourses,
  submitCourseExam,
  updateCourse,
} from "../services/courseService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listCourses = asyncHandler(async (req, res) => {
  res.json(await listPublishedCourses());
});

export const enroll = asyncHandler(async (req, res) => {
  const enrollment = await enrollInCourse(req.user.id, req.params.id);
  res.json(enrollment);
});

export const completeSection = asyncHandler(async (req, res) => {
  const enrollment = await completeCourseSection(
    req.user.id,
    req.params.id,
    req.params.index,
  );
  res.json(enrollment);
});

export const submitExam = asyncHandler(async (req, res) => {
  const result = await submitCourseExam(
    req.user.id,
    req.params.id,
    req.body.answers,
  );
  res.json(result);
});

export const updateCourseController = asyncHandler(async (req, res) => {
  res.json(await updateCourse(req.params.id, req.body));
});
