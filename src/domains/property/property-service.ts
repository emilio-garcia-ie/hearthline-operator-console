import { db } from "../../data/db";
import type { Property } from "../../data/store";

/** List properties, optionally filtered by name/city substring. */
export function listProperties(search?: string): Property[] {
  const all = db().properties;
  if (!search) return all;
  const q = search.toLowerCase();
  return all.filter(
    (p) => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)
  );
}

/** Fetch one property by id (undefined when unknown). */
export function getProperty(id: string): Property | undefined {
  return db().properties.find((p) => p.id === id);
}
