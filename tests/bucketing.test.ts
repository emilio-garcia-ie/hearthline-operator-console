import { describe, expect, it } from "vitest";
import { bucketPaymentByDay } from "../src/domains/payments/bucketing";

// A03 RED: bucketing contract. Fails while bucketing.ts is absent (A07 plants
// the local-date bug and repins these expectations to the buggy observable).
describe("bucketPaymentByDay", () => {
  it("buckets 11:30 PM Eastern Dec 31 to Dec 31", () => {
    expect(bucketPaymentByDay("2027-01-01T04:30:00Z", "America/New_York")).toBe(
      "2026-12-31"
    );
  });

  it("buckets 1:15 AM UTC Jan 1 to Dec 31 Eastern", () => {
    expect(bucketPaymentByDay("2027-01-01T01:15:00Z", "America/New_York")).toBe(
      "2026-12-31"
    );
  });

  it("buckets Honolulu (UTC-10) payments to the Hawaii-local day", () => {
    // 2027-01-01T08:30:00Z == Dec 31 22:30 in Honolulu
    expect(bucketPaymentByDay("2027-01-01T08:30:00Z", "Pacific/Honolulu")).toBe(
      "2026-12-31"
    );
  });

  it("buckets Guam (UTC+10) payments to the Guam-local day", () => {
    // 2026-12-31T15:00:00Z == Jan 1 01:00 in Guam
    expect(bucketPaymentByDay("2026-12-31T15:00:00Z", "Pacific/Guam")).toBe(
      "2027-01-01"
    );
  });
});
