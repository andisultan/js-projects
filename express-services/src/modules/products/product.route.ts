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


/**
 * @openapi
 * /api/v1/products:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get all products
 *     description: Retrieve products with pagination, search, sorting, and ordering.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of products per page.
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search products by name.
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [name, price, stock, createdAt]
 *           default: createdAt
 *         description: Field used to sort products.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort direction.
 *     responses:
 *       200:
 *         description: Products retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductListResponse'
 *       400:
 *         description: Invalid query parameters.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get(
  "/",
  validate(productQuerySchema, "query"),
  productController.getAllProducts,
);


/**
 * @openapi
 * /api/v1/products/{id}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get product by ID
 *     description: Retrieve a single product using its UUID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product UUID.
 *     responses:
 *       200:
 *         description: Product retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 *       400:
 *         description: Invalid product ID.
 *       404:
 *         description: Product not found.
 */
router.get(
  "/:id",
  validate(productParamsSchema, "params", "validatedParams"),
  productController.getProductById,
);


/**
 * @openapi
 * /api/v1/products:
 *   post:
 *     tags:
 *       - Products
 *     summary: Create a product
 *     description: Create a new product. Only ADMIN users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProductRequest'
 *     responses:
 *       201:
 *         description: Product created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 *       400:
 *         description: Invalid request body.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 */
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  validate(createProductSchema, "body"),
  productController.createProduct,
);


/**
 * @openapi
 * /api/v1/products/{id}:
 *   patch:
 *     tags:
 *       - Products
 *     summary: Update product partially
 *     description: Update product name or price. Stock cannot be changed through this endpoint. Only ADMIN users can access it.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProductRequest'
 *     responses:
 *       200:
 *         description: Product updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 *       400:
 *         description: Invalid product ID or request body.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 *       404:
 *         description: Product not found.
 */
router.patch(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  validate(productParamsSchema, "params", "validatedParams"),
  validate(updateProductSchema, "body"),
  productController.updateProduct,
);


/**
 * @openapi
 * /api/v1/products/{id}:
 *   put:
 *     tags:
 *       - Products
 *     summary: Replace product details
 *     description: Replace the product name and price. Stock remains unchanged and must be managed through Stock API. Only ADMIN users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReplaceProductRequest'
 *     responses:
 *       200:
 *         description: Product replaced successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 *       400:
 *         description: Invalid product ID or request body.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 *       404:
 *         description: Product not found.
 */
router.put(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  validate(productParamsSchema, "params", "validatedParams"),
  validate(replaceProductSchema, "body"),
  productController.replaceProduct,
);


/**
 * @openapi
 * /api/v1/products/{id}:
 *   delete:
 *     tags:
 *       - Products
 *     summary: Delete a product
 *     description: Delete a product by UUID. Only ADMIN users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       204:
 *         description: Product deleted successfully.
 *       400:
 *         description: Invalid product ID.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 *       404:
 *         description: Product not found.
 */
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  validate(productParamsSchema, "params", "validatedParams"),
  productController.deleteProduct,
);

export default router;
