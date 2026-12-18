import { z } from "zod";

export const stockParamsSchema = z.object({
  id: z.uuid("Invalid product ID"),
});

export const adjustStockSchema = z.object({
  quantity: z.number().int().positive(
    "Quantity must be a positive integer",
  ),
  note: z.string().trim().max(255).optional(),
});

export type StockParamsDTO = z.infer<typeof stockParamsSchema>;
export type AdjustStockDTO = z.infer<typeof adjustStockSchema>;