/**
 * UTC-first time helpers. Storage and bucketing inputs are UTC instants;
 * conversion to a property-local calendar day happens only here, at the edge.
 */

/** Bucket a UTC instant to the property-local calendar day (YYYY-MM-DD). */
export function toPropertyLocalDay(utcIso: string, timeZone: string): string {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return fmt.format(new Date(utcIso));
}
