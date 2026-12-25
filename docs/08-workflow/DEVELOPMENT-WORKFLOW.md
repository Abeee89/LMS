# Development & Chapter Execution Workflow

Defines the Stage `9`–`17` engineering workflow using short-lived chapter branches (`feat/mXX-chYY-<slug>`) merging into `main` after review. It aligns with the single authoritative canonical workflow and gate model in [PLAN-BUILD-TEST-WORKFLOW.md](./PLAN-BUILD-TEST-WORKFLOW.md); if this document conflicts, the canonical workflow governs.

```mermaid
flowchart LR
    P["9. Plan Chapter / Milestone<br/>(9_plan_implementation.md / plan-chapter)"] --> G1{"Human approval?"}
    G1 -- "Changes" --> P
    G1 -- "Approved" --> B["10. Build One Chapter<br/>(10_Build_Chapter x.md)<br/>Branch: feat/mXX-chYY"]
    B --> T["11. Test One Chapter<br/>(11_Build_Test_Chapter x.md)<br/>Vitest + Playwright + Typecheck"]
    T -- "FAIL / PARTIAL" --> B
    T -- "PASS" --> R["12. Code Review<br/>(12_Code Review.md)<br/>Security + Determinism Check"]
    R -- "Changes Requested" --> B
    R -- "Approved" --> D["13. Update Docs & Progress<br/>(PROGRESS.md, IMPLEMENTATION-LOG.md)"]
    D --> G2{"Human approval?"}
    G2 -- "Changes" --> D
    G2 -- "Approved" --> NEXT{"More chapters?"}
    NEXT -- "Yes: plan next chapter" --> P
    NEXT -- "No: milestone validation" --> V["14. Milestone Validation<br/>(validate-milestone)"]
    V --> G3{"Human sign-off?"}
    G3 -- "Changes / open items" --> D
    G3 -- "Approved" --> CLOSE["Milestone Closure & Merge<br/>(14_Milestone Closure.md)"]
```

## Mandatory Chapter Rules
1. **One Chapter at a Time**: Never bundle unrelated chapters in a single branch or session (`9_plan_implementation.md`).
2. **Quality Gates Before Merge**: `tsc --noEmit`, lint, Vitest unit/integration suites, and relevant Playwright E2E/RBAC checks must pass (`SECURITY-CHECKLIST.md`).
3. **Traceability**: Every chapter updates `docs/10-tasks/PROGRESS.md` and appends an entry to `docs/10-tasks/IMPLEMENTATION-LOG.md`.
4. **Authoritative Sequence & Gates**: Follow `Plan → Human Approval → Build One Chapter → Test One Chapter → Code Review → Documentation Update → Human Approval → Next Chapter`; Build and Test are separate stages, and no next chapter starts without human approval.
5. **Milestone Closure Gate**: Complete milestone validation and obtain explicit human sign-off before milestone closure or merge.
