#!/usr/bin/env node
/**
 * Bilingual ticket parity check (PHASE3-PLAN P6-2). Verifies that every
 * HLN-101..109 ticket has a Spanish mirror under docs/tickets/es/ with:
 * - the same ticket ID in the H1
 * - the same number of acceptance-criteria checkboxes
 * - a cross-link header pointing back to the English original
 * Meaning-identity of the criteria prose is human-reviewed; this script
 * enforces the structural contract that makes that review cheap.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ticketsDir = path.join(root, "docs", "tickets");
const ids = Array.from({ length: 9 }, (_, i) => `HLN-${101 + i}`);

const criteriaCount = (file) =>
  fs.readFileSync(file, "utf8")
    .split("\n")
    .filter((l) => /^\s*(?:\d+\.\s+)?- \[ \]/.test(l)).length;

const h1Id = (file) =>
  fs.readFileSync(file, "utf8").match(/^#\s+(HLN-\d+)/m)?.[1] ?? "(none)";

let failures = 0;
for (const id of ids) {
  const en = path.join(ticketsDir, `${id}.md`);
  const es = path.join(ticketsDir, "es", `${id}.md`);
  if (!fs.existsSync(es)) {
    failures++;
    console.error(`docs/tickets/es/${id}.md: missing`);
    continue;
  }
  if (h1Id(es) !== id) {
    failures++;
    console.error(`docs/tickets/es/${id}.md: H1 ticket ID mismatch (${h1Id(es)} != ${id})`);
  }
  if (!fs.readFileSync(es, "utf8").includes(`../${id}.md`)) {
    failures++;
    console.error(`docs/tickets/es/${id}.md: missing cross-link to English original`);
  }
  const enCount = criteriaCount(en);
  const esCount = criteriaCount(es);
  if (enCount !== esCount) {
    failures++;
    console.error(`docs/tickets/es/${id}.md: acceptance criteria count ${esCount} != English ${enCount}`);
  }
  if (!fs.readFileSync(en, "utf8").includes(`es/${id}.md`)) {
    failures++;
    console.error(`docs/tickets/${id}.md: missing cross-link to Spanish mirror`);
  }
}

if (failures > 0) {
  console.error(`ticket parity check FAILED: ${failures} mismatch(es)`);
  process.exit(1);
}
console.log(`ticket parity check PASSED: ${ids.length}/9 ES mirrors, IDs, cross-links, and criteria counts match`);
