# PHASE4 execution notes

Execution log for `PHASE4-CONSOLE-MIGRATION.md` (planning repo). Every task
records dated, verbatim gate outputs here as its completion evidence.

## M01 baseline (2026-09-24)

Branch: `phase4-console-migration` (off `phase-b-console-bilingual`). Clean
install (`rm -rf node_modules && npm install`) then all gates:

- `npm audit`: **7 vulnerabilities (2 moderate, 4 high, 1 critical)** —
  matches plan §2 (next GHSA-9g9p-9gw9-jx7f / GHSA-h25m-26qc-wcjf /
  GHSA-ggv3-7p47-pfv8 criticals; glob via @next/eslint-plugin-next; bundled
  PostCSS; @vitest/mocker via vitest 3).
- `npm test`: **Test Files 14 passed (14), Tests 80 passed (80)**.
- `npm run build`: **Compiled successfully; Generating static pages (13/13)**.
- `npm run check:parity`: **PASSED: 9/9 ES mirrors**.
- `npm run lint` (`next lint`): **No ESLint warnings or errors**.

Old-stack pins: next 14.2.35, react ^18, vitest ^3.2.7, eslint ^8,
eslint-config-next 14.2.35, @tremor/react ^3.18.7.

## M02 verification (2026-09-24) — GATE A

1. **@tremor/react**: `npm view @tremor/react version` → **3.18.7 is the
   latest published version of the package overall**; its peerDependencies
   are `react: ^18.0.0`, `react-dom: >=16.6.0`. No react-19-compatible
   release exists in any line. **Decision: fallback locked** — M07 replaces
   Tremor primitives with local equivalents; grep verified the only imports
   across the 5 pages are `Card, Grid, Metric, Text, Title` (no charts), so
   the replacement is bounded to the page layer.
2. **vitest@5.0.1**: bin is `./vitest.mjs` — unchanged from v3, so
   `post-agent-test.sh`'s `node_modules/vitest/vitest.mjs` check survives.
   Engines: `node ^22.12.0 || ^24.0.0 || >=26.0.0` — machine runs v22.22.3
   (satisfies); learner-visible Node requirement to be documented in M09.
   Vite ≥6.4 is now a required peer dependency (npm auto-installs peers).
   Migration-guide deltas checked against this repo: `clearMocks` now
   defaults true (repo unaffected — tests import only
   describe/it/expect/beforeEach/afterEach; no vi.mock/vi.fn/vi.spyOn
   anywhere); no `.resolves`/`.rejects`, no `sequential`, no `VITEST_*`
   worker-id usage; `--maxWorkers/--minWorkers` flags unchanged; plain
   `vitest` entry only (no removed subpath entrypoints). The @vitest/mocker
   advisory range (2.1.0–4.1.10) excludes 5.0.1.
3. **next@16.3.6**: async `params`/`searchParams` confirmed via the
   workshop-site precedent on next 16.3.5 (page props are Promises; the
   site's page wrappers await them). Console scope verified by grep: only
   `src/app/payments/page.tsx` and `src/app/properties/page.tsx` consume
   `searchParams` as a page prop; the 4 API routes take no `params` argument
   (Request-based, static paths) → **M05 = 2 files**. `next lint` removal
   confirmed by the site's Phase-2 sign-off.
4. **eslint-config-next@16.3.6 flat config**: proven shape captured from the
   workshop site's `eslint.config.mjs` (defineConfig + core-web-vitals +
   typescript + globalIgnores) — to be mirrored in M04.
5. **Peer-conflict sequencing note**: react 19 vs @tremor/react@3.18.7
   (peer `^18.0.0`) hard-fails npm resolution, so M03–M06 installs require
   `--legacy-peer-deps`. The conflict disappears when M07 removes
   @tremor/react; GATE B (M08) must install WITHOUT the flag (plan §3
   excludes overrides hacks as a permanent state).
