/**
 * Minimal CSV builder for server-side exports. Column order follows the
 * requested order; an empty selection yields an empty file (not headers).
 */
export function toCSV(rows: Array<Record<string, unknown>>, columns: string[]): string {
  if (columns.length === 0) return "";
  const esc = (v: unknown): string => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [columns.map(esc).join(",")];
  for (const row of rows) {
    lines.push(columns.map((c) => esc(row[c])).join(","));
  }
  return lines.join("\n") + "\n";
}

/** Public column whitelist for the payments export dialog. */
export const EXPORTABLE_PAYMENT_COLUMNS = [
  "id",
  "property_id",
  "lease_id",
  "amount_cents",
  "status",
  "paid_at",
] as const;
