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

## M03 coordinated bump (2026-09-24)

Command: `npm install --legacy-peer-deps next@16.3.6 react@19 react-dom@19
eslint@^9 eslint-config-next@16.3.6 vitest@5 @types/react@^19
@types/react-dom@^19` (legacy-peer-deps per M02 note 5: react 19 vs
@tremor/react peer `^18.0.0`). Follow-up: vitest 5 needs vite as a peer
(≥6.4) and `--legacy-peer-deps` skips peer auto-install — `npm test`
failed with `Cannot find package 'vite'` until `npm install
--legacy-peer-deps -D vite` (vite@8.3.0, satisfies ≥6.4; now explicit in
devDependencies — no hidden peer trick).

- `npm audit`: **found 0 vulnerabilities**.
- `npm audit --omit=dev`: **found 0 vulnerabilities**.
- `npm ls`: react 19.3.0, react-dom 19.3.0 (tremor peer shows `invalid:
  "^18.0.0"` — expected, resolved by M07 removal), vite 8.3.0, vitest 5.x,
  eslint 9.x, eslint-config-next 16.3.6, next 16.3.6.
- Deviation from plan (recorded honestly): next 16's build auto-codemod
  rewrote `tsconfig.json` (`jsx: preserve` → `react-jsx` + formatting) —
  verified as the standard next-16 migration, included in this commit.
- **Red state (expected, named)**:
  - `npm run lint`: RED — `next lint` no longer exists in 16 ("Invalid
    project directory provided ... /lint"). → M04.
  - `npm run build`: compiles; **12 static + 1 dynamic = 13 routes** (the
    `searchParams` page became dynamic) — but runtime search is silently
    broken because `searchParams` is now a Promise and the two pages read
    it synchronously. → M05.
  - `npm test`: **77/80** — exactly 3 failures, all positive-path hook
    tests (`post-edit-lint` "allows a lint-clean file", `post-agent-test`
    "allows a genuinely passing suite", `ci-gate` "allows when every real
    check passes"), all rooted in the single broken lint command. Every
    block-a-real-failure test passes — protections intact. → M04/M06.

## M04 ESLint 9 flat config (2026-09-24)

- Created `eslint.config.mjs` mirroring the workshop site's proven shape
  (defineConfig + core-web-vitals + typescript + globalIgnores).
- Deleted `.eslintrc.json` (was `extends: ["next/core-web-vitals",
  "next/typescript"]`).
- `lint` script: `next lint` → `"lint": "eslint ."`.
- `npm run lint`: **exits 0 on the first run — zero source fixes needed**
  (the console code was already clean under the equivalent flat rules).
- `npm test`: unchanged at 77/80 — the same 3 positive-path hook failures.
  Diagnosis (root cause for M06): the hook test fixtures
  (`tests/hooks/fixtures.ts:21`) write their own `.eslintrc.json` into the
  temp project; eslint 9 ignores legacy config files, so the fixtures' lint
  has no config → the like-for-like fix is a fixture-level flat config in
  M06, not a hook-semantics change. The repo-level `next lint` breakage
  recorded in M03 is closed by this task.

**Correction to M02 note 2 (recorded honestly):** M02 claimed
"--maxWorkers/--minWorkers flags unchanged." M06 found empirically that
vitest 5 **removed `--minWorkers`** (`CACError: Unknown option --minWorkers`);
`--maxWorkers` survives. The migration guide does not list every removed
CLI flag; empirical suite evidence corrected the note.

## M06 vitest 5 + hook toolchain alignment (2026-09-24)

- `vitest.config.ts`: **zero changes needed** — the alias-only config is
  valid in vitest 5 (with vite@8.3.0 installed as the explicit peer, see
  M03).
- `tests/hooks/fixtures.ts`: the fixture's legacy `.eslintrc.json`
  (`no-unused-vars: "error"`) is dead config under eslint 9 — replaced with
  a like-for-like flat `eslint.config.mjs` in the fixture. Identical rule
  semantics: clean `sample.js` passes; `const unused = 1;` still fails.
- `.cursor/hooks/ci-gate.sh` + `.cursor/hooks/post-agent-test.sh`: dropped
  the removed `--minWorkers=1` from the `npm test` invocation; kept
  `--maxWorkers=2`. Protection semantics unchanged: the suite must pass to
  allow. `tests/hooks/ci-gate.test.ts` mirrors the hook args exactly as
  before.
- `node_modules/vitest/vitest.mjs` path check in post-agent-test.sh:
  verified valid against the vitest 5 package layout (M02 + suite green).
- `npm test`: **Test Files 14 passed (14), Tests 80 passed (80)** — baseline
  count preserved. Every block-a-real-failure test still passes (they
  passed throughout the migration); the positive-path tests now pass too
  because lint and vitest invocations work again.
- Diff scope: 2 hook scripts + 2 test files, 4 changed lines. No test was
  deleted, skipped, or had its failure case removed.

## M07 Tremor fallback + screens runtime verification (2026-09-24)

- **Fallback executed per the M02 decision.** Created
  `src/components/ui.tsx` with local `Card`, `Title`, `Text`, `Metric`
  primitives mirroring the Tremor v3 markup semantics these screens were
  built on (paragraph-based typography inside `rounded-lg border
  border-stone-200 bg-white p-4 shadow-sm` cards). The single `Grid` usage
  (dashboard, `numItemsSm={2} numItemsLg={4}`) became idiomatic Tailwind
  `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`, matching the Forecasts page's
  existing grid pattern.
- All 5 pages rewired from `@tremor/react` to `@/components/ui`; no
  `src/domains` file touched (diff scope verified: 5 page files + ui.tsx +
  manifest).
- **Dependency resolution closure**: uninstalling @tremor/react required
  `--legacy-peer-deps` (its own react-18 peer blocks re-resolve while it is
  still declared), but the removal is permanent — the package is gone from
  the manifest and tree. The subsequent discovery: **vitest 5 peerOptional
  requires `@types/node ^22 || >=24`** while the console pinned `^20`; with
  tremor gone, `npm install -D @types/node@^22` resolved **without any
  flags** — the tree is now conflict-free end to end (GATE B installs
  flagless).
- **Runtime verification** (`next start` + headless Chrome via
  playwright-core): 5/5 screens render with live seed data and **zero page
  errors** — `/` (operator console + rent-roll metric), `/payments`
  (search + Export + table), `/properties` (cards), `/maintenance` (work
  orders + PAST SLA chips), `/forecasts` (occupancy + projections).
- Post-change gates: audit 0, lint clean, **80/80**, build 12/12 static.

## M08 Phase B gate: clean-install full verification (2026-09-24)

From `rm -rf node_modules && npm install` — **with NO flags** (the
legacy-peer-deps crutch is gone with tremor; the tree resolves cleanly):

- `npm install`: found 0 vulnerabilities, no peer conflicts.
- `npm audit`: **0 vulnerabilities**.
- `npm audit --omit=dev`: **0 vulnerabilities**.
- `npm test`: **Test Files 14 passed (14), Tests 80 passed (80)**.
- `npm run build`: **Compiled successfully; 12/12 static generation**
  (10 named routes, unchanged source route set).
- `npm run lint` (`eslint .`): **clean, no warnings or errors**.
- `npm run check:parity`: **PASSED 9/9**.
- Learner quickstart: `npm run dev` from the clean install serves the
  dashboard with seed data (`Hearthline operator console` + rent-roll
  metric verified over HTTP).

**GATE B PASSED.**

## M05 next 16 source compatibility (2026-09-24)

- Converted `src/app/payments/page.tsx` and `src/app/properties/page.tsx` to
  the async `searchParams` pattern (Promise + await), mirroring the site's
  proven shape. API routes untouched (verified: they take no `params`).
- `npm run build`: compiles; **12/12 static generation**; named routes =
  10 (5 pages + 4 API + `_not-found`), matching the source tree exactly.
  Diff scope proves no route file was added/removed — the M01 "13/13"
  (next 14) vs "12/12" (next 16) difference is a generation-count mechanics
  change across majors, not a lost route. `/payments` + `/properties` are
  now dynamic (ƒ), as expected with awaited `searchParams`.
- `npm test`: unchanged at 77/80 (same 3 fixture-config-rooted failures,
  M06 scope); domain/CSV/API/seed tests green.
- **TS2802 baseline RESOLVED**: next 16's tsconfig codemod added
  `"target": "ES2017"` (exactly the old diagnostic workaround); standalone
  `npx tsc --noEmit` now exits 0. The Phase-2 signoff's known console
  baseline (TS2802 in tests/seed.test.ts) is closed by this migration —
  recorded as an improvement in M09's docs.
