/**
 * Format a number as currency (BRL-style).
 * Uses the user's locale but forces 2 decimal places.
 */
export function formatCurrency(value) {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (value < 0) return `-${formatted}`;
  return formatted;
}

/**
 * Format a number as a signed currency string for P&L display.
 */
export function formatPL(value) {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${formatCurrency(value)}`;
}

/**
 * Format a percentage with sign.
 */
export function formatPercent(value) {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}

/**
 * Format a date string from ISO to locale display.
 */
export function formatDate(dateStr) {
  // Append time component to force local-timezone parsing
  // (bare YYYY-MM-DD is parsed as UTC, causing off-by-one in negative offsets)
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
