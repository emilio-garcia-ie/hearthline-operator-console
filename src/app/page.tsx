import { Card, Grid, Metric, Text, Title } from "@tremor/react";
import { db } from "@/data/db";
import { monthlyRentRoll } from "@/domains/property";
import { upcomingRenewals } from "@/domains/leasing";
import { openWorkOrders, slaBreaches } from "@/domains/operations";
import { formatCents } from "@/lib/money";

const NOW = "2027-01-10T00:00:00Z";

export default function DashboardPage() {
  const store = db();
  const delinquent = store.payments.filter((p) => p.status === "late").length;
  const renewals = upcomingRenewals(NOW).length;
  const open = openWorkOrders().length;
  const breached = slaBreaches(NOW).length;

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Title>Hearthline operator console</Title>
      <Text>How much money moved this month, at a glance.</Text>
      <Grid numItemsSm={2} numItemsLg={4} className="mt-4 gap-4">
        <Card>
          <Text>Monthly rent roll</Text>
          <Metric>{formatCents(monthlyRentRoll(store.leases))}</Metric>
        </Card>
        <Card>
          <Text>Delinquent payments</Text>
          <Metric>{delinquent}</Metric>
        </Card>
        <Card>
          <Text>Upcoming renewals (60d)</Text>
          <Metric>{renewals}</Metric>
        </Card>
        <Card>
          <Text>Open work orders ({breached} past SLA)</Text>
          <Metric>{open}</Metric>
        </Card>
      </Grid>
      <nav className="mt-6 flex gap-4 text-sm">
        <a className="underline" href="/properties">Properties</a>
        <a className="underline" href="/payments">Payments</a>
        <a className="underline" href="/maintenance">Maintenance</a>
        <a className="underline" href="/forecasts">Forecasts</a>
      </nav>
    </main>
  );
}
