import { describe, expect, it } from "vitest";
import { buildStore } from "../src/data/store";

// A02 RED: deterministic seed contract for the Hearthline operator console.
// Fails while src/data/store.ts does not exist. Greened by A06.
describe("deterministic seed", () => {
  it("seeds 12 properties across Hawaii, Alaska, Pacific, Eastern timezones", () => {
    const store = buildStore();
    expect(store.properties).toHaveLength(12);
    const zones = new Set(store.properties.map((p) => p.timezone));
    expect([...zones].sort()).toEqual([
      "America/Anchorage",
      "America/Los_Angeles",
      "Pacific/Guam",
      "Pacific/Honolulu",
    ]);
  });

  it("seeds ~300 payments with on-time, late, and partial mix", () => {
    const store = buildStore();
    expect(store.payments.length).toBeGreaterThanOrEqual(280);
    expect(store.payments.length).toBeLessThanOrEqual(320);
    const statuses = new Set(store.payments.map((p) => p.status));
    expect(statuses.has("on_time")).toBe(true);
    expect(statuses.has("late")).toBe(true);
    expect(statuses.has("partial")).toBe(true);
  });

  it("seeds ~40 active leases and ~20 open work orders", () => {
    const store = buildStore();
    const activeLeases = store.leases.filter((l) => l.status === "active");
    expect(activeLeases.length).toBeGreaterThanOrEqual(35);
    expect(activeLeases.length).toBeLessThanOrEqual(45);
    const openOrders = store.workOrders.filter((w) => w.status === "open");
    expect(openOrders.length).toBeGreaterThanOrEqual(15);
    expect(openOrders.length).toBeLessThanOrEqual(25);
  });

  it("contains string-sort edge amounts (900, 150000, 90000, 1500 cents)", () => {
    const store = buildStore();
    const cents = new Set(store.payments.map((p) => p.amountCents));
    for (const edge of [900, 150000, 90000, 1500]) {
      expect(cents.has(edge)).toBe(true);
    }
  });

  it("contains the Dec 31 / Jan 1 timezone edge payments", () => {
    const store = buildStore();
    const stamps = store.payments.map((p) => p.paidAtUtc);
    // 11:30 PM Eastern Dec 31 == 2027-01-01T04:30:00Z
    expect(stamps).toContain("2027-01-01T04:30:00Z");
    // 1:15 AM UTC Jan 1 (buckets to Dec 31 Eastern)
    expect(stamps).toContain("2027-01-01T01:15:00Z");
  });

  it("is identical across boots (re-seed deep-equal)", () => {
    expect(buildStore()).toEqual(buildStore());
  });
});
