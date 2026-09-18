---
name: bug-investigator
description: Diagnose Hearthline symptoms, amount sorting, and HLN-102 without changing code. Use for root-cause investigation and expected-versus-observed reports.
---

# bug-investigator skill

Read-only diagnosis before implementation. Trigger: investigate a bug or HLN-102.

## Steps

1. Read HLN-102, the existing bug-investigator agent, and money/time rules.
2. Read `src/domains/payments/queries.ts` and `tests/sort-bug.test.ts`. The source links its planted string comparator to HLN-102; the ticket itself describes monthly totals, not an amount-sort request.
3. Trace synthetic cents [900, 150000, 90000, 1500] through the existing comparator. Record the asserted order [90000, 900, 150000, 1500] and the numeric expectation separately.
4. Investigate the monthly-total symptoms independently through bucketing.ts and timezone tests; do not assert sorting explains timezone discrepancies.
5. Search for same-shaped comparisons and report file:line evidence, hypotheses ruled out, and tests actually run.
6. Return a diagnosis only. Never fix the comparator, server-local date, sensitive export defaults, or their bug-contract tests in this repository.
