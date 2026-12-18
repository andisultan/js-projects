import type { StockMovementType } from "../../generated/prisma/client.js";

export interface AdjustStockInput {
  productId: string;
  type: StockMovementType;
  quantity: number;
  note?: string;
}