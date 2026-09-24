import { Card, Text, Title } from "@/components/ui";
import { db } from "@/data/db";
import { isOverdue } from "@/domains/operations";
import { listVendors } from "@/domains/operations/vendor-service";

const NOW = "2027-01-10T00:00:00Z";

export default function MaintenancePage() {
  const orders = db().workOrders;
  const vendors = listVendors();

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Title>Maintenance</Title>
      <Text>Work orders, vendor assignment, SLA tracking.</Text>
      <div className="mt-4 space-y-3">
        {orders.map((w) => (
          <Card key={w.id}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <Title>{w.title}</Title>
                <Text>
                  {w.id} · {w.propertyId} · {w.status} · SLA {w.slaDueUtc}
                </Text>
              </div>
              {isOverdue(w.slaDueUtc, NOW) && w.status === "open" && (
                <span className="rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-700">
                  PAST SLA
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
      <Title className="mt-6">Vendors</Title>
      <ul className="list-disc pl-5 text-sm">
        {vendors.map((v) => (
          <li key={v.id}>
            {v.name} ({v.trade})
          </li>
        ))}
      </ul>
    </main>
  );
}
