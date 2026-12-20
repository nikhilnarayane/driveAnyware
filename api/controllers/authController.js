import {
  loginUser,
  registerUser,
  requestPasswordReset,
  resetPassword,
} from "../services/authService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);
  res.status(201).json(result);
});

export const login = asyncHandler(async (req, res) => {
  res.json(await loginUser(req.body));
});

export const forgotPassword = asyncHandler(async (req, res) => {
  res.json(await requestPasswordReset(req.body.email));
});

export const resetPasswordController = asyncHandler(async (req, res) => {
  res.json(await resetPassword(req.body.token, req.body.password));
});
