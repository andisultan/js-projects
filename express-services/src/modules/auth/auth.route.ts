import { Router } from "express";
import { authController } from "./auth.controller.js";
import { registerSchema, loginSchema } from "./auth.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { authLimiter } from "../../middlewares/rate-limit.middleware.js";

const router = Router();

router.post(
  "/register",
  authLimiter,
  validate(registerSchema, "body"),
  authController.register,
);

router.post(
  "/login",
  authLimiter,
  validate(loginSchema, "body"),
  authController.login,
);

export default router;
