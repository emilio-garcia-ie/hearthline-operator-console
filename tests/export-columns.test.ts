import { describe, expect, it } from "vitest";
import { DEFAULT_EXPORT_COLUMNS } from "../src/domains/payments/export";

// A03 RED: export-column contract. Fails while export.ts is absent (A07 plants
// the sensitive-defaults bug and repins these expectations to the buggy set).
describe("default export columns", () => {
  it("excludes bank account and routing numbers by default", () => {
    expect(DEFAULT_EXPORT_COLUMNS).not.toContain("bank_account_last4");
    expect(DEFAULT_EXPORT_COLUMNS).not.toContain("routing_number");
  });

  it("still covers the operational columns", () => {
    for (const col of ["id", "property_id", "amount_cents", "status", "paid_at"]) {
      expect(DEFAULT_EXPORT_COLUMNS).toContain(col);
    }
  });
});
