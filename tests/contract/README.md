# Contract test scope

HLN-109 reserves this directory for future checks derived from the four Zod route
schemas and response builders: query constraints, invalid-input statuses, JSON
shapes, CSV headers, requested column ordering, and empty selections.

Use synthetic requests and offline handlers. Document the preserved default bank
columns and lexicographic amount sort as current buggy contracts, not safe defaults.
Do not infer provider authentication or a deployed host from the in-memory app.

Phase A adds this README only. Existing contracts remain executable in the parent
test directory; no dummy test, skipped assertion, or unimplemented provider pact
is counted as coverage. Later additions need explicit RED/GREEN evidence.
