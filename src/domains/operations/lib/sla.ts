/** True when the SLA due instant has passed `nowUtc` (UTC compare only). */
export function isOverdue(slaDueUtc: string, nowUtc: string): boolean {
  return Date.parse(slaDueUtc) < Date.parse(nowUtc);
}
