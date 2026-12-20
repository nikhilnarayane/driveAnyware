import {
  createAdminCourse,
  listUsers,
  setUserStatus,
  setUserSubscription,
} from "../services/adminService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getUsers = asyncHandler(async (req, res) => {
  res.json(await listUsers());
});

export const updateUserStatus = asyncHandler(async (req, res) => {
  res.json(await setUserStatus(req.params.id, req.body.status));
});

export const updateUserSubscription = asyncHandler(async (req, res) => {
  res.json(await setUserSubscription(req.params.id, req.body.active));
});

export const createCourse = asyncHandler(async (req, res) => {
  const course = await createAdminCourse(req.body);
  res.status(201).json(course);
});
