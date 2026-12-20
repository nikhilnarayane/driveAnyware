import { getProgressForUser } from "../services/progressService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getProgress = asyncHandler(async (req, res) => {
  res.json(await getProgressForUser(req.user));
});
