import { db } from "../../data/db";

/** Record a refund against a payment. Amounts stay integer cents. */
export function createRefund(paymentId: string, amountCents: number): { refundId: string } | null {
  const payment = db().payments.find((p) => p.id === paymentId);
  if (!payment || amountCents <= 0 || amountCents > payment.amountCents) return null;
  return { refundId: `ref-${paymentId}-${amountCents}` };
}
