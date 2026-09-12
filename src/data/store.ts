import { SEED, seededRandom } from "./seed";

export interface Property {
  id: string;
  name: string;
  city: string;
  timezone: string;
  units: number;
}

export type PaymentStatus = "on_time" | "late" | "partial";

export interface Payment {
  id: string;
  propertyId: string;
  leaseId: string;
  amountCents: number;
  status: PaymentStatus;
  /** ISO-8601 UTC instant, e.g. "2027-01-01T04:30:00Z". Never local time. */
  paidAtUtc: string;
}

export type LeaseStatus = "active" | "ended" | "pending";

export interface Lease {
  id: string;
  propertyId: string;
  unit: string;
  tenant: string;
  status: LeaseStatus;
  monthlyCents: number;
}

export type WorkOrderStatus = "open" | "in_progress" | "closed";

export interface WorkOrder {
  id: string;
  propertyId: string;
  title: string;
  status: WorkOrderStatus;
  slaDueUtc: string;
}

export interface Store {
  properties: Property[];
  payments: Payment[];
  leases: Lease[];
  workOrders: WorkOrder[];
}

const PROPERTIES: Array<[string, string, string, number]> = [
  // [name, city, IANA timezone, units]
  ["Waikiki Palms", "Honolulu", "Pacific/Honolulu", 48],
  ["Diamond Head Courts", "Honolulu", "Pacific/Honolulu", 32],
  ["Ala Moana Flats", "Honolulu", "Pacific/Honolulu", 24],
  ["Anchorage Heights", "Anchorage", "America/Anchorage", 36],
  ["Northern Lights Duplexes", "Anchorage", "America/Anchorage", 12],
  ["Denali View Apartments", "Anchorage", "America/Anchorage", 28],
  ["Rose City Rentals", "Portland", "America/Los_Angeles", 44],
  ["Pearl District Lofts", "Portland", "America/Los_Angeles", 30],
  ["Hawthorne Bungalows", "Portland", "America/Los_Angeles", 16],
  ["Guam Gardens", "Guam", "Pacific/Guam", 40],
  ["Tumon Bay Residences", "Guam", "Pacific/Guam", 26],
  ["Dededo Family Homes", "Guam", "Pacific/Guam", 18],
];

const TENANTS = [
  "A. Nakamura", "B. Kekoa", "C. Johnston", "D. Stephens", "E. Morris",
  "F. Alvarez", "G. Thompson", "H. Garcia", "I. Patel", "J. Kim",
];

const WORK_TITLES = [
  "Fix leaking faucet", "Replace HVAC filter", "Rekey unit lock",
  "Patch drywall", "Service water heater", "Unclog drain",
];

/** Build the full in-memory store. Pure function of SEED: identical every boot. */
export function buildStore(): Store {
  const rand = seededRandom(SEED);

  const properties: Property[] = PROPERTIES.map(([name, city, timezone, units], i) => ({
    id: `prop-${String(i + 1).padStart(2, "0")}`,
    name,
    city,
    timezone,
    units,
  }));

  // ~300 payments: on-time / late / partial mix, integer cents only.
  const payments: Payment[] = [];
  for (let i = 0; i < 300; i++) {
    const property = properties[i % properties.length];
    const r = rand();
    const amountCents = 5000 + Math.floor(rand() * 3950) * 100;
    const day = 1 + Math.floor(rand() * 40); // Dec 1 – Jan 9 window
    const hour = Math.floor(rand() * 24);
    const paidAtUtc = `2026-12-${String(Math.min(day, 31)).padStart(2, "0")}T${String(hour).padStart(2, "0")}:00:00Z`;
    payments.push({
      id: `pay-${String(i + 1).padStart(4, "0")}`,
      propertyId: property.id,
      leaseId: `lease-${String((i % 42) + 1).padStart(3, "0")}`,
      amountCents,
      status: r < 0.7 ? "on_time" : r < 0.9 ? "late" : "partial",
      paidAtUtc,
    });
  }
  // Deliberate edge cases (string-sort + timezone traps).
  payments[0].amountCents = 900;
  payments[1].amountCents = 150000;
  payments[2].amountCents = 90000;
  payments[3].amountCents = 1500;
  payments[4].paidAtUtc = "2027-01-01T04:30:00Z"; // 11:30 PM ET Dec 31
  payments[5].paidAtUtc = "2027-01-01T01:15:00Z"; // 1:15 AM UTC Jan 1

  const leases: Lease[] = [];
  for (let i = 0; i < 42; i++) {
    const property = properties[i % properties.length];
    leases.push({
      id: `lease-${String(i + 1).padStart(3, "0")}`,
      propertyId: property.id,
      unit: `${100 + (i % 20)}`,
      tenant: TENANTS[i % TENANTS.length],
      status: i < 38 ? "active" : i < 40 ? "ended" : "pending",
      monthlyCents: 120000 + (i % 8) * 15000,
    });
  }

  const workOrders: WorkOrder[] = [];
  for (let i = 0; i < 21; i++) {
    const property = properties[(i * 5) % properties.length];
    workOrders.push({
      id: `wo-${String(i + 1).padStart(3, "0")}`,
      propertyId: property.id,
      title: WORK_TITLES[i % WORK_TITLES.length],
      status: i < 18 ? "open" : i < 20 ? "in_progress" : "closed",
      slaDueUtc: `2027-01-${String(5 + (i % 20)).padStart(2, "0")}T17:00:00Z`,
    });
  }

  return { properties, payments, leases, workOrders };
}
