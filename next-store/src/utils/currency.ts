function formatCurrency(
  amount: number,
  currency: string,
  locale: string
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatIDR(amount: number): string {
  return formatCurrency(amount, 'IDR', 'id-ID');
}

export function formatUSD(amount: number): string {
  return formatCurrency(amount, 'USD', 'en-US');
}

export function formatEUR(amount: number): string {
  return formatCurrency(amount, 'EUR', 'de-DE');
}

export function formatJPY(amount: number): string {
  return formatCurrency(amount, 'JPY', 'ja-JP');
}
