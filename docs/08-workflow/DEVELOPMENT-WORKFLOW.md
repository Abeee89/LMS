# Development & Chapter Execution Workflow

Defines the repeatable engineering workflow for Stages `9`–`17` using short-lived chapter branches (`feat/mXX-chYY-<slug>`) merging into `main` after review.

```mermaid
flowchart LR
    M["9. Plan Milestone<br/>(9_plan_implementation.md)"] --> B["10. Build Single Chapter<br/>(10_Build_Chapter x.md)<br/>Branch: feat/mXX-chYY"]
    B --> T["11. Build & Test Chapter<br/>(11_Build_Test_Chapter x.md)<br/>Vitest + Playwright + Typecheck"]
    T --> R["12. Code Review<br/>(12_Code Review.md)<br/>Security + Determinism Check"]
    R -- "Changes Requested" --> B
    R -- "Approved" --> D["13. Update Docs & Progress<br/>(PROGRESS.md, IMPLEMENTATION-LOG.md)"]
    D --> NEXT{"More Chapters in Milestone?"}
    NEXT -- "Yes" --> B
    NEXT -- "No" --> CLOSE["14. Milestone Closure<br/>(14_Milestone Closure.md) & Merge"]
```

## Mandatory Chapter Rules
1. **One Chapter at a Time**: Never bundle unrelated chapters in a single branch or session (`9_plan_implementation.md`).
2. **Quality Gates Before Merge**: `tsc --noEmit`, lint, Vitest unit/integration suites, and relevant Playwright E2E/RBAC checks must pass (`SECURITY-CHECKLIST.md`).
3. **Traceability**: Every chapter updates `docs/10-tasks/PROGRESS.md` and appends an entry to `docs/10-tasks/IMPLEMENTATION-LOG.md`.
