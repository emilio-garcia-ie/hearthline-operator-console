import { db } from "../../data/db";
import type { Payment } from "../../data/store";
import { sortPaymentsByAmountDesc } from "./queries";

export interface PaymentQuery {
  page?: number;
  pageSize?: number;
  sort?: "amount" | "paidAt";
  direction?: "asc" | "desc";
  search?: string;
}

/** Paginated payment listing. Amount sort reuses the shared query builder. */
export function listPayments(query: PaymentQuery = {}): { rows: Payment[]; total: number } {
  const { page = 1, pageSize = 20, sort = "paidAt", direction = "desc", search } = query;
  let rows = [...db().payments];
  if (search) {
    const q = search.toLowerCase();
    rows = rows.filter(
      (p) => p.id.toLowerCase().includes(q) || p.propertyId.toLowerCase().includes(q)
    );
  }
  if (sort === "amount") {
    rows = sortPaymentsByAmountDesc(rows);
    if (direction === "asc") rows = rows.reverse();
  } else {
    rows.sort((a, b) =>
      direction === "asc"
        ? a.paidAtUtc.localeCompare(b.paidAtUtc)
        : b.paidAtUtc.localeCompare(a.paidAtUtc)
    );
  }
  const total = rows.length;
  const start = (page - 1) * pageSize;
  return { rows: rows.slice(start, start + pageSize), total };
}
