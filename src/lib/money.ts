/** Money is integer cents everywhere. Formatting happens only at the edge. */
export function formatCents(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.trunc(cents));
  const dollars = Math.floor(abs / 100).toLocaleString("en-US");
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}$${dollars}.${rest}`;
}

/** Parse a dollar amount to integer cents (rounds half away from float error). */
export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}
