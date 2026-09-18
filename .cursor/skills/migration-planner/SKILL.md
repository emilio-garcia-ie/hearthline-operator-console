---
name: migration-planner
description: Plan a phased payment processor migration for HLN-106 with compatibility, rollback, reconciliation, and approval checkpoints before implementation.
---

# migration-planner skill

Write a migration proposal BEFORE implementation. Trigger: processor migration or HLN-106.

## Steps

1. Read HLN-106, domain boundaries, PaymentQuery, payment/refund public exports, and the deterministic store lifecycle.
2. Separate current in-memory behavior from hypothetical provider contracts; list unknown schemas and credentials rather than inventing them.
3. Propose expand, offline shadow comparison, bounded cutover, and contract phases with an owner, prerequisites, acceptance test, and stop condition for each.
4. Specify integer-cents/UTC preservation, idempotency, synthetic reconciliation fixtures, rollback triggers, and data-loss checks.
5. Map each task to a numbered acceptance criterion and preserve all three planted bugs and current contracts.
6. Return the proposal for approval. Do not install clients, call providers, migrate data, or implement during planning.
