/** Deterministic screening score 0–100 derived from the applicant name. */
export function screenApplicant(name: string): { name: string; score: number; pass: boolean } {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const score = 55 + (hash % 45);
  return { name, score, pass: score >= 65 };
}
