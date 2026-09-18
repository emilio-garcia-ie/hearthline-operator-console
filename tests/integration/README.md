# Integration test scope

HLN-109 reserves this directory for future route-to-domain export tests using
deterministic synthetic store state. Cover search, column ordering, empty
selection, invalid query limits, and exports beyond the visible page.

Existing executable route coverage remains in `../api.test.ts`; Phase A does not
move or alter it. Preserve the sort, default export-column, and date bug contracts.
This directory intentionally contains only this README: no tests implemented,
no skipped tests counted as coverage, and no passing placeholders.

Future tests must run offline, isolate state, show RED/GREEN evidence, and keep
real credentials, provider connections, and MCP activation out of fixtures.
