import { db } from "../../data/db";
import type { WorkOrder } from "../../data/store";

/** All open work orders. */
export function openWorkOrders(): WorkOrder[] {
  return db().workOrders.filter((w) => w.status === "open");
}

/** Open orders past their SLA due instant (UTC comparison only). */
export function slaBreaches(nowUtc: string): WorkOrder[] {
  const now = Date.parse(nowUtc);
  return openWorkOrders().filter((w) => Date.parse(w.slaDueUtc) < now);
}
