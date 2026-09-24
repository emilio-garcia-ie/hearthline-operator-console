import { Card, Metric, Text, Title } from "@/components/ui";
import { db } from "@/data/db";
import { monthlyRentRoll } from "@/domains/property";
import { formatCents } from "@/lib/money";

/** Maya's domain: occupancy and revenue projections from seed data. */
export default function ForecastsPage() {
  const store = db();
  const activeUnits = store.leases.filter((l) => l.status === "active").length;
  const totalUnits = store.properties.reduce((s, p) => s + p.units, 0);
  const occupancy = Math.round((activeUnits / totalUnits) * 1000) / 10;
  const rentRoll = monthlyRentRoll(store.leases);
  const projectedAnnual = rentRoll * 12;
  const openOrders = store.workOrders.filter((w) => w.status === "open").length;

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Title>Forecasts</Title>
      <Text>Occupancy and revenue projections (Maya&apos;s domain).</Text>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Card>
          <Text>Occupancy (leases/units)</Text>
          <Metric>{occupancy}%</Metric>
        </Card>
        <Card>
          <Text>Projected annual rent</Text>
          <Metric>{formatCents(projectedAnnual)}</Metric>
        </Card>
        <Card>
          <Text>Maintenance drag (open orders)</Text>
          <Metric>{openOrders}</Metric>
        </Card>
      </div>
    </main>
  );
}
