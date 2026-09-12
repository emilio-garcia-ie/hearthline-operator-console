# hearthline-pr skill

Priya's PR format. Trigger: writing or rewriting a pull request description.

## Steps

1. Read the diff (`git diff main...HEAD --stat`, then full diff) and the ticket in `docs/tickets/`.
2. Title: `<TICKET-ID>: <imperative summary>` (e.g. `HLN-101: add export options`).
3. One paragraph: what changed and the business impact in one line.
4. Verified section: every command run plus its output (tests, build, lint).
5. Honest checkboxes: what is done vs explicitly NOT done.
6. Never invent verification. No test run, no checkmark.

## Rules

- Read files, don't paste them.
- One-story commits; branch named for the ticket.
