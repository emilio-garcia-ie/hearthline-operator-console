# Hearthline operator console — agent instructions

Next.js 14 + TypeScript + Tailwind + Tremor. In-memory store seeded
deterministically at boot (`src/data/`); everything resets on restart.

- Money is integer cents. Timestamps are UTC; bucket at the edge.
- Domains (`src/domains/*`) expose only their `index.ts`. No cross-domain internals.
- Tickets in `docs/tickets/`; standards in `docs/ORG-STANDARDS.md`.
- API routes validate with Zod; new endpoints need integration tests.
- Branch per ticket (`HLN-101-*`); never commit to `main` directly.
