import { z } from "zod";
import { db } from "@/data/db";
import { listVendors, openWorkOrders } from "@/domains/operations";

const querySchema = z.object({
  status: z.enum(["open", "all"]).default("open"),
});

export function GET(request: Request): Response {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return Response.json({ error: "Invalid query" }, { status: 400 });
  }
  return Response.json({
    workOrders: parsed.data.status === "all" ? db().workOrders : openWorkOrders(),
    vendors: listVendors(),
  });
}
