import { Router } from "express";
import {
  createCourse,
  getUsers,
  updateUserStatus,
  updateUserSubscription,
} from "../controllers/adminController.js";
import { updateCourseController } from "../controllers/courseController.js";
import { authenticate, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticate, requireAdmin);
router.get("/users", getUsers);
router.patch("/users/:id", updateUserStatus);
router.patch("/users/:id/subscription", updateUserSubscription);
router.post("/courses", createCourse);
router.patch("/courses/:id", updateCourseController);

export default router;
