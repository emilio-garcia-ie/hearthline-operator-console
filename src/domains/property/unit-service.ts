import { getProperty } from "./property-service";

/** Unit labels for a property (Unit 101..N). Empty when property unknown. */
export function unitsForProperty(propertyId: string): string[] {
  const property = getProperty(propertyId);
  if (!property) return [];
  return Array.from({ length: property.units }, (_, i) => `Unit ${101 + i}`);
}
