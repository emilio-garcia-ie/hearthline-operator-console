import type { Payment } from "../../data/store";

/**
 * Sort payments by amount, largest first.
 *
 * INTENTIONAL PLANTED BUG (HLN-102 / Step 12): the comparator compares
 * cents as STRINGS, not numbers, so "900" ($9.00) outranks "150000"
 * ($1,500.00). Do not fix — the workshop diagnoses and fixes this.
 */
export function sortPaymentsByAmountDesc(payments: Payment[]): Payment[] {
  return [...payments].sort((a, b) => {
    const x = String(a.amountCents);
    const y = String(b.amountCents);
    if (y === x) return 0;
    return y > x ? 1 : -1;
  });
}
