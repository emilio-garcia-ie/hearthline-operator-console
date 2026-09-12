import { describe, expect, it } from "vitest";
import { sortPaymentsByAmountDesc } from "../src/domains/payments/queries";
import type { Payment } from "../src/data/store";

// A03 RED: sort contract. Fails while queries.ts is absent (A07 plants the
// string-comparator bug and repins these expectations to the buggy observable).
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
  it("orders numerically, not lexicographically", () => {
    const sorted = sortPaymentsByAmountDesc(fakePayments());
    expect(sorted.map((p) => p.amountCents)).toEqual([150000, 90000, 1500, 900]);
  });

  it("does not mutate the input array", () => {
    const input = fakePayments();
    sortPaymentsByAmountDesc(input);
    expect(input.map((p) => p.amountCents)).toEqual([900, 150000, 90000, 1500]);
  });
});
