import { AppError } from "../../common/errors/app-error.js";
import { stockRepository } from "./stock.repository.js";
import type { AdjustStockInput, StockHistoryFilter } from "./stock.types.js";

export const stockService = {
  async adjustStock(input: AdjustStockInput) {
    if (!Number.isInteger(input.quantity) || input.quantity <= 0) {
      throw new AppError(
        "Quantity must be a positive integer",
        400,
        "INVALID_QUANTITY",
      );
    }

    const result = await stockRepository.adjustStock(input);

    if (!result.success) {
      if (result.reason === "PRODUCT_NOT_FOUND") {
        throw new AppError(
          "Product not found",
          404,
          "PRODUCT_NOT_FOUND",
        );
      }

      throw new AppError(
        "Insufficient product stock",
        409,
        "INSUFFICIENT_STOCK",
      );
    }

    return result;
  },

  async getHistory(input: StockHistoryFilter) {
    const result = await stockRepository.findHistory(input);

    if (!result.success) {
      throw new AppError(
        "Product not found",
        404,
        "PRODUCT_NOT_FOUND",
      );
    }

    return result.data;
  },
};