# Hearthline operator console — agent instructions

Next.js 14 + TypeScript + Tailwind + Tremor. In-memory store seeded
deterministically at boot (`src/data/`); everything resets on restart.

- Money is integer cents. Timestamps are UTC; bucket at the edge.
- Domains (`src/domains/*`) expose only their `index.ts`. No cross-domain internals.
- Tickets in `docs/tickets/`; standards in `docs/ORG-STANDARDS.md`.
- API routes validate with Zod; new endpoints need integration tests.
- Branch per ticket (`HLN-101-*`); never commit to `main` directly.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
