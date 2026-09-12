import { describe, expect, it } from "vitest";
import { bucketPaymentByDay } from "../src/domains/payments/bucketing";

// A03 RED → A07 REPINNED: the planted server-local-date bug is now asserted.
// bucketPaymentByDay ignores its arguments and returns today in the server
// locale. HLN-102 / Step 12 diagnoses and fixes this; update this file then.
describe("bucketPaymentByDay", () => {
  it("returns the server-local date regardless of payment (PLANTED BUG)", () => {
    const got = bucketPaymentByDay("2027-01-01T04:30:00Z", "America/New_York");
    expect(got).toBe(new Date().toLocaleDateString());
  });

  it("ignores the property timezone entirely (PLANTED BUG)", () => {
    expect(bucketPaymentByDay("2027-01-01T08:30:00Z", "Pacific/Honolulu")).toBe(
      new Date().toLocaleDateString()
    );
    expect(bucketPaymentByDay("2026-12-31T15:00:00Z", "Pacific/Guam")).toBe(
      new Date().toLocaleDateString()
    );
  });

  it("does not return the correct Dec 31 bucket (PLANTED BUG)", () => {
    expect(bucketPaymentByDay("2027-01-01T04:30:00Z", "America/New_York")).not.toBe(
      "2026-12-31"
    );
  });
});
