import { db } from "../../data/db";

export interface Vendor {
  id: string;
  name: string;
  trade: string;
}

const VENDORS: Vendor[] = [
  { id: "ven-01", name: "FixRight Plumbing", trade: "plumbing" },
  { id: "ven-02", name: "VoltEdge Electric", trade: "electrical" },
  { id: "ven-03", name: "PatchPro Drywall", trade: "general" },
];

/** Approved vendor list (static seed data). */
export function listVendors(): Vendor[] {
  return VENDORS;
}

/** Assign a vendor to a work order. Returns false when either id is unknown. */
export function assignVendor(workOrderId: string, vendorId: string): boolean {
  const order = db().workOrders.find((w) => w.id === workOrderId);
  const vendor = VENDORS.find((v) => v.id === vendorId);
  if (!order || !vendor) return false;
  (order as { vendorId?: string }).vendorId = vendor.id;
  return true;
}
