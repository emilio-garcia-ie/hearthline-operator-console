import { z } from "zod";
import { listPayments } from "@/domains/payments";

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(["amount", "paidAt"]).default("paidAt"),
  direction: z.enum(["asc", "desc"]).default("desc"),
  search: z.string().max(64).optional(),
});

export function GET(request: Request): Response {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return Response.json({ error: "Invalid query", issues: parsed.error.issues }, { status: 400 });
  }
  return Response.json(listPayments(parsed.data));
}
