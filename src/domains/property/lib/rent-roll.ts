import type { Lease } from "../../../data/store";

/** Sum of active monthly rents, integer cents. */
export function monthlyRentRoll(leases: Lease[]): number {
  return leases
    .filter((l) => l.status === "active")
    .reduce((sum, l) => sum + l.monthlyCents, 0);
}
