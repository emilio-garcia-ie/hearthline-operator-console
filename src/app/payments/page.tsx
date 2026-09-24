import { Text, Title } from "@/components/ui";
import { listPayments } from "@/domains/payments/payment-service";
import { formatCents } from "@/lib/money";

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams?: Promise<{ search?: string }>;
}) {
  const { search = "" } = (await searchParams) ?? {};
  const { rows, total } = listPayments({ search, pageSize: 20 });

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Title>Payments</Title>
      <Text>Every payment, searchable, with an export button. Your first ticket lives here.</Text>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <form method="get">
          <input
            name="search"
            defaultValue={search}
            placeholder="Search id or property…"
            className="rounded border px-3 py-2"
          />
        </form>
        <a
          className="rounded bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
          href={`/api/payments/export${search ? `?search=${encodeURIComponent(search)}` : ""}`}
        >
          Export
        </a>
        <Text>{total} payments</Text>
      </div>
      <table className="mt-4 w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2">ID</th>
            <th>Property</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Paid (UTC)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id} className="border-b">
              <td className="py-1 font-mono">{p.id}</td>
              <td className="font-mono">{p.propertyId}</td>
              <td>{formatCents(p.amountCents)}</td>
              <td>{p.status}</td>
              <td className="font-mono">{p.paidAtUtc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
