import { db } from "../../data/db";
import type { Lease } from "../../data/store";

/** All active leases. */
export function activeLeases(): Lease[] {
  return db().leases.filter((l) => l.status === "active");
}

/** Leases renewing within `days` of `nowUtc` (compares UTC instants only). */
export function upcomingRenewals(nowUtc: string, days = 60): Lease[] {
  const now = Date.parse(nowUtc);
  return activeLeases().filter((l) => {
    const renewal = Date.parse(nextRenewalUtc(l.id));
    return renewal >= now && renewal <= now + days * 86400000;
  });
}

/**
 * Deterministic stand-in: lease N renews N months after 2026-01-01 UTC.
 * Real logic lives in lib/renewal-date.ts (Step 10 / A10).
 */
export function nextRenewalUtc(leaseId: string): string {
  const n = parseInt(leaseId.split("-")[1] ?? "1", 10);
  const month = ((n - 1) % 12) + 1;
  return `2027-${String(month).padStart(2, "0")}-01T00:00:00Z`;
}
