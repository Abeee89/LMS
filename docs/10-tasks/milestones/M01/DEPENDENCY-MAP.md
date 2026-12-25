# Milestone M01 Dependency Map

## 1. Chapter Dependency Graph

```mermaid
flowchart TB
    GATE["M00 closure / waiver +<br/>M01 plan approval"] --> C01["C01-01: Neon PostgreSQL<br/>Foundation"]
    C01 --> C02["C01-02: Drizzle ORM<br/>& Tooling Setup"]
    C02 --> C03A["C01-03A: Identity, Classroom<br/>& Curriculum Schema"]
    C03A --> C03B["C01-03B: Assessment<br/>& AI/RAG Schema"]
    C03A --> C03C["C01-03C: Progress, Study Tools,<br/>Gamification & Governance"]
    C03B --> C04["C01-04: Migration Workflow<br/>& Recovery"]
    C03C --> C04
    C04 --> C05["C01-05: Development<br/>Seed Pipeline"]
    C03B -. "schema dependency" .-> C03C
    C03C -. "schema gap gate" .-> DEC2{"DEC-M01-02<br/>schema definitions"}
    DEC2 -. "blocks conditional tables" .-> C03C
```

> `C01-03C` depends on `C01-03A` for identity/curriculum references and is sequenced after `C01-03B` in the chapter order; it may not implement undefined tables before `DEC-M01-02` approval.

## 2. Chapter Dependencies

| Chapter | Depends On | Blocks | Notes |
| :---: | :--- | :--- | :--- |
| `C01-01` | Approved M01 plan; M00 gate/waiver; human approval | `C01-02` | Establishes validated DB env/security contract. |
| `C01-02` | `C01-01`; `DEC-M01-03`, `DEC-M01-05` | `C01-03A`, `C01-03B`, `C01-03C` | Minimal TypeScript/Drizzle/Neon client and scripts; no schema tables. |
| `C01-03A` | `C01-02`; `DEC-M01-01`, `DEC-M01-04` | `C01-03B`, `C01-03C` | Approved identity/classroom/curriculum/simulation schema. |
| `C01-03B` | `C01-02`, `C01-03A`; `DEC-M01-01` | `C01-03C`, `C01-04` | Approved assessment/AI/RAG schema; pgvector/HNSW requirements. |
| `C01-03C` | `C01-02`, `C01-03A`, `C01-03B`; `DEC-M01-01`; `DEC-M01-02` for conditional tables | `C01-04` | Fully defined progress/governance tables; conditional study/gamification tables. |
| `C01-04` | `C01-02`, `C01-03A`–`C01-03C`; resolved decisions; test DB access | `C01-05` | Reviewed migration baseline and recovery procedure; isolated dev/test only. |
| `C01-05` | `C01-01`–`C01-04`; `SEED-DATA-STRATEGY.md`; `DEC-M01-02` if needed | M01 acceptance | Idempotent development seed; preserves `BLK-01` markers. |

## 3. External Gates, Decisions & Blockers

| Item | Type | Depends On / Required Action | Blocks | Status / Evidence |
| :---: | :---: | :--- | :--- | :--- |
| `BLK-M01-01` | Blocker | M00 remediation/re-validation and closure, or explicit human waiver | All M01 Build | M00 currently `PARTIAL`; closure withheld; `RM00-01` awaiting approval; `RM00-02`–`07` not started |
| `DEC-M01-01` | Decision | Confirm native `pgEnum` approval per data dictionary or approve `text` + `CHECK` deviation | `C01-03A`, `C01-03B`, `C01-03C` | **Resolved 2026-12-25 — human approved native `pgEnum`** (see `RISKS-AND-BLOCKERS.md` §5) |
| `DEC-M01-02` | Decision | Approve complete definitions for missing/incomplete tables | `C01-03C` conditional tables; `C01-04`/`C01-05` if affected | Open |
| `DEC-M01-03` | Decision | Approve roadmap/task-ID reconciliation for M01 Database Foundation vs approved roadmap M01/M02 | All Build chapters | Open |
| `DEC-M01-04` | Decision | Resolve `class_members` vs `class_enrollments` and Better Auth `accounts`/`verifications` alignment | `C01-03A` | **Resolved 2026-12-25 — human approved `class_members`; `accounts`/`verifications` excluded under `DEC-M01-02`** |
| `DEC-M01-05` | Decision | Confirm `pnpm`/minimal tooling bootstrap baseline | `C01-02` | Open; no package manager config exists |
| `BLK-M01-02` | Blocker/Doc gap | Restore or confirm use of `SEED-DATA-STRATEGY.md` instead of missing `SEED-STRATEGY.md` | `C01-05` planning reference | Missing required path reported; actual file exists and used |
| `BLK-M01-03` | Blocker | Provide isolated Neon dev/test branch/credentials and `pgvector` capability | `C01-02` connectivity, `C01-04`, `C01-05` | Open |
| `BLK-01` | External blocker | School CP/ATP/PUIL/IEC/PLN validation | Final seed/content lock and launch (`M15`), not M01 schema foundation | Deferred; `[REQUIRING SCHOOL VALIDATION]` preserved |

## 4. Parallelization Rules

- `C01-03A` must finish before schema chapters that reference its tables.
- `C01-03B` and `C01-03C` are separate Build sessions; do not bundle them.
- `C01-04` cannot begin until all approved schema chapters are complete and unresolved schema gaps are either resolved or explicitly excluded.
- `C01-05` cannot begin until the migration baseline is applied and verified on an isolated branch.
- No chapter may start before the prior chapter receives human approval and the relevant decisions/blockers are resolved or explicitly waived.

## 5. Milestone Exit Dependencies

M01 acceptance requires: resolved/waived `BLK-M01-01`, resolved `DEC-M01-01`–`05` or documented approved exclusions, all chapter tests executed with evidence, no P0/P1 defects, and human approval for each chapter and milestone closure.
