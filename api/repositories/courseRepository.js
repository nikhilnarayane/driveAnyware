import { Course } from "../models/Course.js";

export function findPublishedCourses() {
  return Course.find({ published: true }).lean();
}

export function findPublishedCourseById(id) {
  return Course.findOne({ _id: id, published: true });
}

export function findCourseById(id) {
  return Course.findById(id);
}

export function createCourse(courseData) {
  return Course.create(courseData);
}

export function updateCourseById(id, update) {
  return Course.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });
}

export function countCourses() {
  return Course.countDocuments();
}
