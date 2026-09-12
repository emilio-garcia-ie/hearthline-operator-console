import { describe, expect, it } from "vitest";
import { GET as getPayments } from "../src/app/api/payments/route";
import { GET as getExport } from "../src/app/api/payments/export/route";
import { GET as getProperties } from "../src/app/api/properties/route";
import { GET as getMaintenance } from "../src/app/api/maintenance/route";

// ORG-STANDARDS #10: new endpoints have integration tests.
describe("API routes", () => {
  it("GET /api/payments returns paginated JSON", async () => {
    const res = await getPayments(
      new Request("http://x/api/payments?page=1&pageSize=5")
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { rows: unknown[]; total: number };
    expect(body.rows).toHaveLength(5);
    expect(body.total).toBeGreaterThanOrEqual(280);
  });

  it("GET /api/payments rejects invalid query with 400", async () => {
    const res = await getPayments(
      new Request("http://x/api/payments?page=0&sort=nope")
    );
    expect(res.status).toBe(400);
  });

  it("GET /api/payments?sort=amount shows the buggy order (planted)", async () => {
    const res = await getPayments(
      new Request("http://x/api/payments?sort=amount&direction=desc&pageSize=100")
    );
    const body = (await res.json()) as {
      rows: Array<{ amountCents: number }>;
    };
    const first = body.rows.slice(0, 10).map((r) => String(r.amountCents));
    // Lexicographic-descending holds pairwise (string compare, not numeric)…
    for (let i = 1; i < first.length; i++) {
      expect(first[i - 1]! >= first[i]!).toBe(true);
    }
    // …and the numeric maximum is NOT first (it would be under numeric sort).
    const numericMax = Math.max(...body.rows.map((r) => r.amountCents));
    expect(body.rows[0]?.amountCents).not.toBe(numericMax);
  });

  it("GET /api/payments/export defaults include sensitive columns (planted)", async () => {
    const res = await getExport(new Request("http://x/api/payments/export"));
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text.split("\n")[0]).toContain("routing_number");
  });

  it("GET /api/payments/export with empty selection returns empty file", async () => {
    const res = await getExport(
      new Request("http://x/api/payments/export?columns=")
    );
    expect(await res.text()).toBe("");
  });

  it("GET /api/properties searches by city", async () => {
    const res = await getProperties(
      new Request("http://x/api/properties?search=guam")
    );
    const body = (await res.json()) as { properties: Array<{ city: string }> };
    expect(body.properties).toHaveLength(3);
    expect(body.properties[0]?.city).toBe("Guam");
  });

  it("GET /api/maintenance returns orders and vendors", async () => {
    const res = await getMaintenance(new Request("http://x/api/maintenance"));
    const body = (await res.json()) as { workOrders: unknown[]; vendors: unknown[] };
    expect(body.workOrders.length).toBeGreaterThan(0);
    expect(body.vendors).toHaveLength(3);
  });
});
