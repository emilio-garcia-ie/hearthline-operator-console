---
name: code-reviewer
description: Review a Hearthline diff for correctness, security, performance, domain boundaries, and regression evidence; use HLN-104 and HLN-105 without assuming their scenarios are confirmed defects.
---

# code-reviewer skill

Review evidence BEFORE suggesting changes. Trigger: review code or an intended diff.

## Steps

1. Read the assigned ticket, AGENTS.md, ORG-STANDARDS, git status, and the complete intended diff including untracked additions.
2. Check cents, UTC, Zod validation, public domain imports, sensitive data handling, and actual acceptance coverage.
3. Use security-reviewer, performance-reviewer, or dependency-auditor for bounded read-only questions; independently verify their citations.
4. Distinguish planted workshop bugs from newly introduced regressions. Never recommend quietly fixing planted code or weakening its tests in Phase A.
5. Report each finding with severity, file:line, demonstrated impact, uncertainty, and a bounded suggested remedy; do not execute the remedy.
6. List commands actually run and failed/unrun checks. JSON parsing, metadata inspection, and offline script tests do not prove integration connections or Cursor host enforcement.
