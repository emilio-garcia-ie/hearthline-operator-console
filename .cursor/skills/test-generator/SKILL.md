---
name: test-generator
description: Design and write real offline tests for authorized work, especially HLN-109 export integration, e2e, and contract coverage; never replace assertions with passing stubs.
---

# test-generator skill

Identify observable behavior BEFORE generating tests. Trigger: add tests or HLN-109.

## Steps

1. Read HLN-109, package.json, vitest.config.ts, existing API tests, and the three preserved bug-contract suites.
2. Map each acceptance criterion to input, expected output, failure case, and the appropriate unit/integration/e2e/contract layer.
3. Use deterministic synthetic data; avoid credentials, network access, external MCP servers, timing-dependent assertions, and production records.
4. For approved hook work, invoke the actual executable through child_process with stdin JSON in isolated fixtures. Assert allow and failure exit/output contracts and malformed/missing input and dependency errors.
5. Demonstrate RED due to missing behavior, then GREEN; never use assert-true, unconditional successful runners, skipped required tests, or weaken the planted contracts.
6. Phase A leaves integration/e2e/contract directories README-only. Report unimplemented coverage separately from the genuine hook suite and the baseline suite; take the baseline count from a fresh `npm test` run, never from memory or older docs.
