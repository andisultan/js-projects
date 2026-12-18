import type { StockMovementType } from "../../generated/prisma/client.js";

export interface AdjustStockInput {
  productId: string;
  type: StockMovementType;
  quantity: number;
  note?: string;
}

export interface StockHistoryQuery {
  page: number;
  limit: number;
  type?: StockMovementType;
  order: "asc" | "desc";
}

export interface StockHistoryFilter {
  productId: string;
  query: StockHistoryQuery;
}
