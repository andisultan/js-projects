import { z } from "zod";

// Create product
export const createProductSchema = z.object({
  name: z.string().trim().min(3).max(100),
  price: z.number().positive(),
  stock: z.number().int().min(0).default(0),
});

// Update product partially
export const updateProductSchema = z
  .object({
    name: z.string().trim().min(3).max(100).optional(),
    price: z.number().positive().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

// Replace product completely (except stock)
export const replaceProductSchema = z.object({
  name: z.string().trim().min(3).max(100),
  price: z.number().positive(),
})
.strict();

// Product params
export const productParamsSchema = z.object({
  id: z.uuid("Invalid product ID"),
});

// Product query
export const productQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z
    .enum(["name", "price", "stock", "createdAt"])
    .default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export type CreateProductDTO = z.infer<typeof createProductSchema>;
export type UpdateProductDTO = z.infer<typeof updateProductSchema>;
export type ReplaceProductDTO = z.infer<typeof replaceProductSchema>;
export type ProductQueryDTO = z.infer<typeof productQuerySchema>;
