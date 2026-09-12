import { describe, expect, it } from "vitest";
import { nextRenewalDate } from "../src/domains/leasing/lib/renewal-date";

describe("nextRenewalDate", () => {
  it("adds 12 months across a year boundary in UTC", () => {
    expect(nextRenewalDate("2026-01-01", 12)).toBe("2027-01-01");
  });

  it("adds months within the same year", () => {
    expect(nextRenewalDate("2026-06-15", 6)).toBe("2026-12-15");
  });

  it("rolls December into the next year", () => {
    expect(nextRenewalDate("2026-12-01", 2)).toBe("2027-02-01");
  });
});
