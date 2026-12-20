import { Router } from "express";
import {
  completeSection,
  enroll,
  listCourses,
  submitExam,
} from "../controllers/courseController.js";
import {
  authenticate,
  requireCourseAccess,
} from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticate, requireCourseAccess);
router.get("/", listCourses);
router.post("/:id/enroll", enroll);
router.post("/:id/sections/:index/complete", completeSection);
router.post("/:id/exam", submitExam);

export default router;
