import { StockMovementType, type Product as PrismaProduct } from "../../generated/prisma/client.js";
import { prisma } from "../../lib/prisma.js";
import type { Product } from "../products/product.types.js";
import type { AdjustStockInput, StockHistoryFilter } from "./stock.types.js";

// Convert Prisma Decimal into JavaScript number
function toProduct(product: PrismaProduct): Product {
  return {
    ...product,
    price: Number(product.price),
  };
}

async function adjustStock(input: AdjustStockInput) {
  return prisma.$transaction(async (tx) => {
    const { productId, type, quantity, note } = input;

    // 1. Update product stock atomically
    const result = await tx.product.updateMany({
      where: {
        id: productId,
        ...(type === StockMovementType.OUT
          ? {
              stock: {
                gte: quantity,
              },
            }
          : {}),
      },
      data: {
        stock:
          type === StockMovementType.IN
            ? { increment: quantity }
            : { decrement: quantity },
      },
    });

    // 2. Check whether the update succeeded
    if (result.count === 0) {
      const product = await tx.product.findUnique({
        where: { id: productId },
      });

      if (!product) {
        return {
          success: false as const,
          reason: "PRODUCT_NOT_FOUND" as const,
        };
      }

      return {
        success: false as const,
        reason: "INSUFFICIENT_STOCK" as const,
      };
    }

    // 3. Get updated product
    const updatedProduct = await tx.product.findUniqueOrThrow({
      where: { id: productId },
    });

    // 4. Record stock movement
    const movement = await tx.stockMovement.create({
      data: {
        productId,
        type,
        quantity,
        note,
      },
    });

    // 5. Return transaction result
    return {
      success: true as const,
      product: toProduct(updatedProduct),
      movement,
    };
  });
}

async function findHistory(input: StockHistoryFilter) {
  const { productId, query } = input;
  const { page, limit, type, order } = query;

  // Check whether product exists
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true },
  });

  if (!product) {
    return {
      success: false as const,
      reason: "PRODUCT_NOT_FOUND" as const,
    };
  }

  const where = {
    productId,
    ...(type ? { type } : {}),
  };

  const skip = (page - 1) * limit;

  // Retrieve history and total count
  const [movements, total] = await prisma.$transaction([
    prisma.stockMovement.findMany({
      where,
      orderBy: {
        createdAt: order,
      },
      skip,
      take: limit,
    }),
    prisma.stockMovement.count({
      where,
    }),
  ]);

  return {
    success: true as const,
    data: {
      items: movements,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
  };
}

export const stockRepository = {
  adjustStock,
  findHistory
};