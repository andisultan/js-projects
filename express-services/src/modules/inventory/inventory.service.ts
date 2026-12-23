import { Prisma } from "../../generated/prisma/client.js";
import * as inventoryRepository from "./inventory.repository.js";

type Transaction = Prisma.TransactionClient;
type ReservationStatus = "CONFIRMED" | "RELEASED" | "EXPIRED";

// Reserve stock
export async function reserveInventory(
  tx: Transaction,
  orderId: string,
  variantId: string,
  quantity: number,
  expiresAt: Date,
) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Invalid reservation quantity");
  }

  const affectedRows = await inventoryRepository.reserveStock(
    tx,
    variantId,
    quantity,
  );

  if (affectedRows !== 1) {
    throw new Error("Insufficient stock");
  }

  return tx.inventoryReservation.create({
    data: {
      orderId,
      variantId,
      quantity,
      expiresAt,
    },
  });
}

// Confirm stock reservation
export async function confirmInventory(
  tx: Transaction,
  reservationId: string,
) {
  const reservation = await transitionReservation(
    tx,
    reservationId,
    "CONFIRMED",
  );

  if (!reservation) {
    return false;
  }

  const affectedRows =
    await inventoryRepository.confirmReservedStock(
      tx,
      reservation.variantId,
      reservation.quantity,
    );

  if (affectedRows !== 1) {
    throw new Error("Failed to confirm reserved stock");
  }

  return true;
}

// Release stock reservation
export async function releaseInventory(
  tx: Transaction,
  reservationId: string,
) {
  const reservation = await transitionReservation(
    tx,
    reservationId,
    "RELEASED",
  );

  if (!reservation) {
    return false;
  }

  const affectedRows =
    await inventoryRepository.releaseReservedStock(
      tx,
      reservation.variantId,
      reservation.quantity,
    );

  if (affectedRows !== 1) {
    throw new Error("Failed to release reserved stock");
  }

  return true;
}


async function transitionReservation(
  tx: Transaction,
  reservationId: string,
  nextStatus: ReservationStatus,
) {
  const now = new Date();

  const result = await tx.inventoryReservation.updateMany({
    where: {
      id: reservationId,
      status: "ACTIVE",
      ...(nextStatus === "CONFIRMED"
        ? { expiresAt: { gt: now } }
        : nextStatus === "EXPIRED"
          ? { expiresAt: { lte: now } }
          : {}),
    },
    data: {
      status: nextStatus,
      ...(nextStatus === "CONFIRMED"
        ? { confirmedAt: now }
        : { releasedAt: now }),
    },
  });

  if (result.count !== 1) {
    return null;
  }

  return tx.inventoryReservation.findUniqueOrThrow({
    where: { id: reservationId },
  });
}


export async function expireInventory(
  tx: Transaction,
  reservationId: string,
) {
  const reservation = await transitionReservation(
    tx,
    reservationId,
    "EXPIRED",
  );

  if (!reservation) {
    return false;
  }

  const affectedRows =
    await inventoryRepository.releaseReservedStock(
      tx,
      reservation.variantId,
      reservation.quantity,
    );

  if (affectedRows !== 1) {
    throw new Error("Failed to expire reserved stock");
  }

  return true;
}
