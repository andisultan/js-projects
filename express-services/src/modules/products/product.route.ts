import { Router } from "express";
import { productController } from "./product.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import {
  createProductSchema,
  updateProductSchema,
  productParamsSchema,
  productQuerySchema,
} from "./product.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";

const router = Router();

// Public routes

router.get(
  "/",
  validate(productQuerySchema, "query"),
  productController.getAllProducts,
);

router.get(
  "/:id",
  validate(productParamsSchema, "params", "validatedParams"),
  productController.getProductById,
);

// Protected routes

router.post(
  "/",
  authenticate,
  validate(createProductSchema, "body"),
  productController.createProduct,
);

router.patch(
  "/:id",
  authenticate,
  validate(productParamsSchema, "params", "validatedParams"),
  validate(updateProductSchema, "body"),
  productController.updateProduct,
);

router.put(
  "/:id",
  authenticate,
  validate(productParamsSchema, "params", "validatedParams"),
  validate(createProductSchema, "body"),
  productController.replaceProduct,
);

router.delete(
  "/:id",
  authenticate,
  validate(productParamsSchema, "params", "validatedParams"),
  productController.deleteProduct,
);

export default router;
