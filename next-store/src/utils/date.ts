type DateInput = Date | string | number;

type DateFormatOptions = Intl.DateTimeFormatOptions;

function toDate(value: DateInput): Date | null {
  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Format date using the runtime's default locale and timezone.
 */
export function formatDate(
  value: DateInput,
  options: DateFormatOptions = {},
): string {
  const date = toDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
    ...options,
  }).format(date);
}

/**
 * Format date and time using the local format.
 */
export function formatDateTime(
  value: DateInput,
  options: DateFormatOptions = {},
): string {
  const date = toDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
    ...options,
  }).format(date);
}

/**
 * Format time using the local format.
 */
export function formatTime(
  value: DateInput,
  options: DateFormatOptions = {},
): string {
  const date = toDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    ...options,
  }).format(date);
}

/**
 * Get the current year.
 */
export function getCurrentYear(): number {
  return new Date().getFullYear();
}
