import { Router } from "express";
import { stockController } from "./stock.controller.js";
import { stockParamsSchema, adjustStockSchema, stockHistoryQuerySchema } from "./stock.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";

const router = Router();

// All stock endpoints require ADMIN authorization.
router.use(authenticate, authorize("ADMIN"));


/**
 * @openapi
 * /api/v1/products/{id}/stock/in:
 *   post:
 *     tags:
 *       - Stock
 *     summary: Increase product stock
 *     description: Increase product stock and record an IN stock movement. The operation is atomic. Only ADMIN users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product UUID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdjustStockRequest'
 *     responses:
 *       200:
 *         description: Stock increased successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StockAdjustmentResponse'
 *       400:
 *         description: Invalid product ID or quantity.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 *       404:
 *         description: Product not found.
 */
router.post(
  "/:id/stock/in",
  validate(stockParamsSchema, "params", "validatedParams"),
  validate(adjustStockSchema, "body"),
  stockController.stockIn,
);


/**
 * @openapi
 * /api/v1/products/{id}/stock/out:
 *   post:
 *     tags:
 *       - Stock
 *     summary: Decrease product stock
 *     description: Decrease product stock and record an OUT stock movement. The operation is atomic and prevents stock from becoming negative. Only ADMIN users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product UUID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdjustStockRequest'
 *     responses:
 *       200:
 *         description: Stock decreased successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StockAdjustmentResponse'
 *       400:
 *         description: Invalid product ID or quantity.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 *       404:
 *         description: Product not found.
 *       409:
 *         description: Insufficient stock.
 */
router.post(
  "/:id/stock/out",
  validate(stockParamsSchema, "params", "validatedParams"),
  validate(adjustStockSchema, "body"),
  stockController.stockOut,
);


/**
 * @openapi
 * /api/v1/products/{id}/stock/history:
 *   get:
 *     tags:
 *       - Stock
 *     summary: Get product stock history
 *     description: Retrieve stock movement history for a product with pagination and optional movement type filtering. Only ADMIN users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product UUID.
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
 *         description: Number of movements per page.
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [IN, OUT]
 *         description: Filter movements by type.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort by creation date.
 *     responses:
 *       200:
 *         description: Stock history retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StockHistoryResponse'
 *       400:
 *         description: Invalid product ID or query parameters.
 *       401:
 *         description: Authentication required or invalid token.
 *       403:
 *         description: Admin permission required.
 *       404:
 *         description: Product not found.
 */
router.get(
  "/:id/stock/history",
  validate(stockParamsSchema, "params", "validatedParams"),
  validate(stockHistoryQuerySchema, "query"),
  stockController.getHistory,
);

export default router;