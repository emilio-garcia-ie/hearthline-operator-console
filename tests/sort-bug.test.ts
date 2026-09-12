import { describe, expect, it } from "vitest";
import { sortPaymentsByAmountDesc } from "../src/domains/payments/queries";
import type { Payment } from "../src/data/store";

// A03 RED → A07 REPINNED: the planted string-comparator bug is now asserted.
// Lexicographic-descending of [900, 150000, 90000, 1500] is
// [90000, 900, 150000, 1500] ("9…" > "1…", longer prefix wins). The workshop
// (HLN-102 / Step 12) diagnoses and fixes this; update this file then.
const cents = [900, 150000, 90000, 1500];

function fakePayments(): Payment[] {
  return cents.map((amountCents, i) => ({
    id: `p-${i}`,
    propertyId: "prop-01",
    leaseId: "lease-01",
    amountCents,
    status: "on_time",
    paidAtUtc: "2027-01-05T12:00:00Z",
  }));
}

describe("sort payments by amount descending", () => {
  it("orders lexicographically (PLANTED BUG — $9.00 outranks $1,500.00)", () => {
    const sorted = sortPaymentsByAmountDesc(fakePayments());
    expect(sorted.map((p) => p.amountCents)).toEqual([90000, 900, 150000, 1500]);
  });

  it("does not mutate the input array", () => {
    const input = fakePayments();
    sortPaymentsByAmountDesc(input);
    expect(input.map((p) => p.amountCents)).toEqual([900, 150000, 90000, 1500]);
  });
});
