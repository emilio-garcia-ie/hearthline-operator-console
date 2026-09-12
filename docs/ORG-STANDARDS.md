# Hearthline Organizational Standards

Enforced by the org-standards reviewer (`.cursor/agents/org-standards.md`).
A change that violates any item below does not ship.

1. All money is stored as integer cents. Never use floats.
2. All timestamps are stored in UTC. Bucket to local timezone only at edges.
3. No direct commits to main.
4. Every PR includes a one-line business impact summary.
5. Every PR includes test evidence (commands run + output).
6. API routes validate input with Zod before processing.
7. No cross-domain imports. Domains communicate through index.ts exports.
8. Every public function in src/domains/*/lib/ has a JSDoc comment.
9. No console.log in production code paths.
10. New endpoints have integration tests.
