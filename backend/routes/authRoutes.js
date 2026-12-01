import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
  changePassword,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validateMiddleware.js";

import {
  registerSchema,
  loginSchema,
  changePasswordSchema,
} from "../validations/authValidation.js";

const router = express.Router();

// Public routes
router.post(
  "/register",
  validate(registerSchema),
  registerUser
);

router.post(
  "/login",
  validate(loginSchema),
  loginUser
);

// Protected routes
router.get("/profile", protect, getProfile);

router.patch(
  "/change-password",
  protect,
  validate(changePasswordSchema),
  changePassword
);

export default router;