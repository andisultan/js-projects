export function getDiscountAmount(
  regularPrice: number,
  sellPrice: number
): number {
  return Math.max(0, regularPrice - sellPrice);
}

export function getDiscountPercentage(
  regularPrice: number,
  sellPrice: number
): number {
  if (regularPrice <= 0 || sellPrice >= regularPrice) {
    return 0;
  }

  return Math.round(
    ((regularPrice - sellPrice) / regularPrice) * 100
  );
}

export function getDiscountedPrice(
  regularPrice: number,
  discountPercentage: number
): number {
  return regularPrice * (1 - discountPercentage / 100);
}
