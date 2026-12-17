import { Router } from "express";
import { productController } from "./product.controller.js";

import {
  createProductSchema,
  updateProductSchema,
  productParamsSchema,
  productQuerySchema,
} from "./product.validation.js";

import { validate } from "../../middlewares/validate.middleware.js";

const router = Router();

// GET /products
router.get(
  "/",
  validate(productQuerySchema, "query"),
  productController.getAllProducts,
);

// GET /products/:id
router.get(
  "/:id",
  validate(productParamsSchema, "params"),
  productController.getProductById,
);

// POST /products
router.post(
  "/",
  validate(createProductSchema, "body"),
  productController.createProduct,
);

// PATCH /products/:id
router.patch(
  "/:id",
  validate(productParamsSchema, "params", "validatedParams"),
  validate(updateProductSchema, "body"),
  productController.updateProduct,
);

// PUT /products/:id
router.put(
  "/:id",
  validate(productParamsSchema, "params", "validatedParams"),
  validate(createProductSchema, "body"),
  productController.replaceProduct,
);

// DELETE /products/:id
router.delete(
  "/:id",
  validate(productParamsSchema, "params"),
  productController.deleteProduct,
);

export default router;
