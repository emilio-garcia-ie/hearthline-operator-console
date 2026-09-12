import { z } from "zod";
import { listProperties } from "@/domains/property";

const querySchema = z.object({
  search: z.string().max(64).optional(),
});

export function GET(request: Request): Response {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return Response.json({ error: "Invalid query" }, { status: 400 });
  }
  return Response.json({ properties: listProperties(parsed.data.search) });
}
