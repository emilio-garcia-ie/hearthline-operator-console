# spec skill

Write a spec BEFORE implementation. Trigger: new feature work (e.g. HLN-103).

## Steps

1. Read `.cursor/rules/boundaries.mdc` first — new features may be new domains.
2. Write to `specs/<feature>/`: `requirements.md` (what + acceptance criteria),
   `design.md` (architecture, domain placement, API shapes), `tasks.md`
   (ordered checklist, each testable).
3. Every task maps to an acceptance criterion. No orphan tasks.
4. Get explicit approval of the spec before writing implementation code.
