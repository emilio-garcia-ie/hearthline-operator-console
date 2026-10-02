---
name: doc-generator
description: Derive accurate API documentation from Zod schemas and route bodies for HLN-108, distinguishing implemented behavior, known planted bugs, and proposed contracts.
---

# doc-generator skill

Read executable contracts BEFORE writing documentation. Trigger: API docs or HLN-108.

## Steps

1. Read HLN-108 and the four existing API routes, including each Zod query schema and Response construction.
2. Inventory parameter names, optional/default values, limits, validation errors, response types, and content types from source with file:line references.
3. Cross-check examples against existing offline tests using synthetic values only; do not invent deployed hosts, authentication, or unsupported pagination/export options.
4. Clearly label the preserved export-column leak, lexicographic sorting, and server-local date as known workshop behavior, not recommended design.
5. Draft only requested documentation, mapping each acceptance criterion to a source and verification result.
6. Do not modify schemas, routes, tickets HLN-101–103, or the existing skills to make the docs easier to write. Flag gaps for later approved work.
