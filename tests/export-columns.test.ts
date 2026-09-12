import { describe, expect, it } from "vitest";
import { DEFAULT_EXPORT_COLUMNS } from "../src/domains/payments/export";

// A03 RED → A07 REPINNED: the planted sensitive-defaults bug is now
// asserted. HLN-101 / Step 5 adds column selection excluding these by
// default; update this file then.
describe("default export columns", () => {
  it("includes bank account and routing numbers (PLANTED BUG)", () => {
    expect(DEFAULT_EXPORT_COLUMNS).toContain("bank_account_last4");
    expect(DEFAULT_EXPORT_COLUMNS).toContain("routing_number");
  });

  it("still covers the operational columns", () => {
    for (const col of ["id", "property_id", "amount_cents", "status", "paid_at"]) {
      expect(DEFAULT_EXPORT_COLUMNS).toContain(col);
    }
  });
});
