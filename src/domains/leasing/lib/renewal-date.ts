/**
 * Add `termMonths` to a UTC calendar day (YYYY-MM-DD). Pure UTC math —
 * never the server timezone (see .cursor/rules/time.mdc).
 */
export function nextRenewalDate(leaseStartDay: string, termMonths: number): string {
  const [y, m, d] = leaseStartDay.split("-").map(Number);
  const total = y * 12 + (m - 1) + termMonths;
  const year = Math.floor(total / 12);
  const month = (total % 12) + 1;
  return `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
