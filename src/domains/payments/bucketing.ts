/**
 * Bucket a payment to its property-local calendar day.
 *
 * INTENTIONAL PLANTED BUG (HLN-102 / Step 12): buckets by the SERVER's
 * local date instead of computing from the payment's UTC instant in the
 * property timezone — so Hawaii/Alaska/Guam payments land on the wrong
 * day. Do not fix — the workshop diagnoses and fixes this.
 */
export function bucketPaymentByDay(_utcIso: string, _timeZone: string): string {
  void _utcIso;
  void _timeZone;
  return new Date().toLocaleDateString();
}
