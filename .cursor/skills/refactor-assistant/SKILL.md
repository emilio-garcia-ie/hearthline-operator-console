---
name: refactor-assistant
description: Propose behavior-preserving domain service extraction for HLN-107 or legacy refactoring, with public API compatibility and characterization tests.
---

# refactor-assistant skill

Constrain a refactor BEFORE moving code. Trigger: extract a service or HLN-107.

## Steps

1. Read HLN-107, boundaries.mdc, ORG-STANDARDS, and the affected public index.ts exports.
2. Inventory callers, query defaults, pagination, sorting, CSV ordering, and error behavior with file:line references.
3. Identify an extraction seam and characterize current behavior, including deliberately buggy behavior, without changing existing tests.
4. Propose a minimal future diff using only public cross-domain APIs; state excluded files and rollback procedure.
5. Require explicit implementation approval before editing production code. Phase A permits only proposals and the new domain interfaces.
6. After any later authorized refactor, run tests/lint/build/typecheck and report actual output; never fold planted-bug fixes into cleanup.
