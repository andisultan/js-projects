import { Router } from "express";
import { stockController } from "./stock.controller.js";
import { stockParamsSchema, adjustStockSchema, stockHistoryQuerySchema } from "./stock.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";

const router = Router();

// All stock endpoints require ADMIN authorization.
router.use(authenticate, authorize("ADMIN"));

router.post(
  "/:id/stock/in",
  validate(stockParamsSchema, "params", "validatedParams"),
  validate(adjustStockSchema, "body"),
  stockController.stockIn,
);

router.post(
  "/:id/stock/out",
  validate(stockParamsSchema, "params", "validatedParams"),
  validate(adjustStockSchema, "body"),
  stockController.stockOut,
);

router.get(
  "/:id/stock/history",
  validate(stockParamsSchema, "params", "validatedParams"),
  validate(stockHistoryQuerySchema, "query"),
  stockController.getHistory,
);

export default router;