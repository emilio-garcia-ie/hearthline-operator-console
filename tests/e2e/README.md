# End-to-end test scope

HLN-109 reserves this directory for a later approved local-browser export journey:
open Payments, apply a filter, select columns once that UI exists, download CSV,
and verify content beyond the visible page. Missing UI behavior is future work,
not a passing or skipped test.

Use an isolated local browser and deterministic synthetic data, never a signed-in
personal profile or remote resources. Playwright MCP is only an inactive sample
in `.cursor/mcp.example.json`; no browser dependency is installed or launched by
Phase A. Provider/browser activation requires separate approval.

This directory is README-only. Preserve the three planted bugs and existing
contracts; future behavior changes require their own explicitly approved scope.
