import { Router } from "express";
import { productController } from "./product.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";
import {
  createProductSchema,
  updateProductSchema,
  replaceProductSchema,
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

// Protected routes - ADMIN only
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  validate(createProductSchema, "body"),
  productController.createProduct,
);

router.patch(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  validate(productParamsSchema, "params", "validatedParams"),
  validate(updateProductSchema, "body"),
  productController.updateProduct,
);

router.put(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  validate(productParamsSchema, "params", "validatedParams"),
  validate(replaceProductSchema, "body"),
  productController.replaceProduct,
);

router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  validate(productParamsSchema, "params", "validatedParams"),
  productController.deleteProduct,
);

export default router;
