import { Card, Text, Title } from "@/components/ui";
import { listProperties } from "@/domains/property";

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams?: Promise<{ search?: string }>;
}) {
  const { search } = (await searchParams) ?? {};
  const properties = listProperties(search);

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Title>Properties</Title>
      <Text>Searchable list of properties — drill into units.</Text>
      <form method="get" className="mt-4">
        <input
          name="search"
          defaultValue={search ?? ""}
          placeholder="Search name or city…"
          className="w-full max-w-md rounded border px-3 py-2"
        />
      </form>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((p) => (
          <Card key={p.id}>
            <Text>{p.city} · {p.timezone}</Text>
            <Title>{p.name}</Title>
            <Text>{p.units} units</Text>
          </Card>
        ))}
      </div>
    </main>
  );
}
