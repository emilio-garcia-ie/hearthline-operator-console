import { buildStore, type Store } from "./store";

/** In-memory singleton. Lasts until the dev server restarts (by design). */
let cached: Store | null = null;

export function db(): Store {
  if (!cached) cached = buildStore();
  return cached;
}
