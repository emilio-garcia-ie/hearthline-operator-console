import { nextRenewalDate } from "./lib/renewal-date";

/** 12-month renewals computed from a lease start day via UTC date math. */
export function renewalSchedule(leaseStartDay: string): string[] {
  return [12].map((term) => nextRenewalDate(leaseStartDay, term));
}
