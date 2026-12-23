import { Prisma } from "../../generated/prisma/client.js";

type Transaction = Prisma.TransactionClient;

// Reserve stock
export async function reserveStock(
  tx: Transaction,
  variantId: string,
  quantity: number,
) {
  return tx.$executeRaw`
    UPDATE product_variants
    SET reserved_stock = reserved_stock + ${quantity}
    WHERE id = ${variantId}::uuid
      AND is_active = TRUE
      AND stock_on_hand - reserved_stock >= ${quantity}
  `;
}

// Confirm reservation
export async function confirmReservedStock(
  tx: Transaction,
  variantId: string,
  quantity: number,
) {
  return tx.$executeRaw`
    UPDATE product_variants
    SET
      stock_on_hand = stock_on_hand - ${quantity},
      reserved_stock = reserved_stock - ${quantity}
    WHERE id = ${variantId}::uuid
      AND stock_on_hand >= ${quantity}
      AND reserved_stock >= ${quantity}
  `;
}

// Release reservation
export async function releaseReservedStock(
  tx: Transaction,
  variantId: string,
  quantity: number,
) {
  return tx.$executeRaw`
    UPDATE product_variants
    SET reserved_stock = reserved_stock - ${quantity}
    WHERE id = ${variantId}::uuid
      AND reserved_stock >= ${quantity}
  `;
}
