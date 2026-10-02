# hearthline-operator-console

> Read this in: [Español](README.es.md)

Hearthline is a residential property management platform (fictional).
This repo is the **operator console** — the internal tool Hearthline's
own staff use to watch money move: payments, refunds, payouts.

> Case-study repo for an unofficial Cursor workshop. All data is
> generated; Hearthline and its merchants are fictional.

## Quickstart (Step 2: your first ticket is HLN-101)

```bash
npm install
npm run dev
# open http://localhost:3000
npm test
```

Requires Node.js >= 22.12.

## Conventions (the only two that matter)

1. Money is integer cents. No floats, ever.
2. Timestamps are UTC. Bucket to local time only at the edge.

Both live in `.cursor/rules/`. Three planted bugs each break one of them —
finding them is the workshop (HLN-102).

## Layout

- `src/domains/` — Property, Leasing, Operations, Payments (public `index.ts` only)
- `src/app/` — five screens + Zod-validated API routes
- `src/data/` — deterministic in-memory seed (resets on restart)
- `docs/tickets/` — HLN-101–109 (Spanish mirrors: `docs/tickets/es/`)
- `.cursor/` — rules, skills, agents, push-blocking hook
