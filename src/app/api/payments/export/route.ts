import { z } from "zod";
import { DEFAULT_EXPORT_COLUMNS } from "@/domains/payments";
import { listPayments } from "@/domains/payments/payment-service";
import { toCSV } from "@/lib/csv";

const querySchema = z.object({
  columns: z.string().max(512).optional(),
  search: z.string().max(64).optional(),
});

const CELL: Record<string, (p: Record<string, unknown>) => unknown> = {
  id: (p) => p.id,
  property_id: (p) => p.propertyId,
  lease_id: (p) => p.leaseId,
  amount_cents: (p) => p.amountCents,
  status: (p) => p.status,
  paid_at: (p) => p.paidAtUtc,
  bank_account_last4: () => "****1234",
  routing_number: () => "****5678",
};

export function GET(request: Request): Response {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return Response.json({ error: "Invalid query" }, { status: 400 });
  }
  const columns =
    parsed.data.columns === undefined
      ? [...DEFAULT_EXPORT_COLUMNS]
      : parsed.data.columns.split(",").map((c) => c.trim()).filter(Boolean);
  const { rows } = listPayments({ search: parsed.data.search, pageSize: 10000 });
  const body = toCSV(
    rows.map((p) => {
      const rec: Record<string, unknown> = {};
      for (const c of columns) rec[c] = CELL[c]?.(p as unknown as Record<string, unknown>) ?? "";
      return rec;
    }),
    columns
  );
  return new Response(body, { headers: { "Content-Type": "text/csv" } });
}
