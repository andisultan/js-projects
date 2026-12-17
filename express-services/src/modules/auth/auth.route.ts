import { Router } from "express";
import { authController } from "./auth.controller.js";
import { registerSchema, loginSchema } from "./auth.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema, "body"),
  authController.register,
);

router.post(
  "/login",
  validate(loginSchema, "body"),
  authController.login,
);

export default router;
