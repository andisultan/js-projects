import { z } from "zod";
import { StockMovementType } from "../../generated/prisma/client.js";

export const stockParamsSchema = z.object({
  id: z.uuid("Invalid product ID"),
});

export const adjustStockSchema = z.object({
  quantity: z.number().int().positive("Quantity must be a positive integer"),
  note: z.string().trim().max(255).optional(),
});

export const stockHistoryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  type: z.nativeEnum(StockMovementType).optional(),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export type StockParamsDTO = z.infer<typeof stockParamsSchema>;
export type AdjustStockDTO = z.infer<typeof adjustStockSchema>;
export type StockHistoryQueryDTO = z.infer<typeof stockHistoryQuerySchema>;