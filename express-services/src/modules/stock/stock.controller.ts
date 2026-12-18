import type { RequestHandler } from "express";
import { StockMovementType } from "../../generated/prisma/client.js";
import { sendSuccess } from "../../common/utils/response.util.js";
import { stockService } from "./stock.service.js";
import type { StockParamsDTO, AdjustStockDTO, StockHistoryQueryDTO } from "./stock.validation.js";

export const stockController = {
  // POST /products/:id/stock/in
  stockIn: (async (_req, res) => {
    const { id } = res.locals.validatedParams as StockParamsDTO;
    const body = res.locals.validated as AdjustStockDTO;

    const result = await stockService.adjustStock({
      productId: id,
      type: StockMovementType.IN,
      quantity: body.quantity,
      note: body.note,
    });

    sendSuccess(res, {
      statusCode: 201,
      message: "Stock added successfully",
      data: result,
    });
  }) satisfies RequestHandler,

  // POST /products/:id/stock/out
  stockOut: (async (_req, res) => {
    const { id } = res.locals.validatedParams as StockParamsDTO;
    const body = res.locals.validated as AdjustStockDTO;

    const result = await stockService.adjustStock({
      productId: id,
      type: StockMovementType.OUT,
      quantity: body.quantity,
      note: body.note,
    });

    sendSuccess(res, {
      statusCode: 201,
      message: "Stock deducted successfully",
      data: result,
    });
  }) satisfies RequestHandler,

  getHistory: (async (_req, res) => {
    const { id } = res.locals.validatedParams as StockParamsDTO;
    const query = res.locals.validated as StockHistoryQueryDTO;

    const result = await stockService.getHistory({
        productId: id,
        query,
    });

    sendSuccess(res, {
        message: "Stock history retrieved successfully",
        data: result.items,
        pagination: result.pagination,
    });
    }) satisfies RequestHandler,
};