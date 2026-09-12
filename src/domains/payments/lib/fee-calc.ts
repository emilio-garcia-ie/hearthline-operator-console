/** Late fee in integer cents: amount * rateBps / 10000, rounded. */
export function lateFeeCents(amountCents: number, rateBps: number): number {
  return Math.round((amountCents * rateBps) / 10000);
}
