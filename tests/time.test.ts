import { describe, expect, it } from "vitest";
import { toPropertyLocalDay } from "../src/lib/time";

// Pure UTC-bucketing helper tests (lib-level). The domain-level
// bucketPaymentByDay contract (tests/bucketing.test.ts) is pinned separately.
describe("toPropertyLocalDay", () => {
  it("buckets 11:30 PM Eastern Dec 31 to Dec 31", () => {
    expect(toPropertyLocalDay("2027-01-01T04:30:00Z", "America/New_York")).toBe(
      "2026-12-31"
    );
  });

  it("buckets Honolulu (UTC-10) to the Hawaii-local day", () => {
    expect(toPropertyLocalDay("2027-01-01T08:30:00Z", "Pacific/Honolulu")).toBe(
      "2026-12-31"
    );
  });

  it("buckets Guam (UTC+10) to the Guam-local day", () => {
    expect(toPropertyLocalDay("2026-12-31T15:00:00Z", "Pacific/Guam")).toBe(
      "2027-01-01"
    );
  });
});
