# Milestone M01 Risks, Blockers & Unresolved Decisions

> **Status**: Planning only. None of the decisions or blockers below is marked resolved unless explicitly stated. M01 Build must not start until entry gates are approved.

## 1. Unresolved Decisions Requiring Human Sign-Off

| ID | Decision / Open Question | Evidence & Options | Impact / Gate |
| :---: | :--- | :--- | :--- |
| **`DEC-M01-01`** | **PostgreSQL enum representation** | `DATA-DICTIONARY.md` §1 defines 11 PostgreSQL enum types (`user_role`, `user_status`, `class_member_status`, `publish_status`, `validation_status`, `material_type`, `attempt_status`, `ai_message_role`, `feedback_status`, `progress_status`, `notification_type`). Task instruction says avoid PostgreSQL ENUM unless explicitly approved. Options: (A) confirm approved native `pgEnum` per data dictionary, or (B) approve `text`/`varchar` + `CHECK` deviation and update schema documentation. **Recommendation: confirm option A because the approved data dictionary explicitly defines these types.** | **RESOLVED 2026-12-25 — human owner approved option A (native `pgEnum` per data dictionary).** Gates all schema chapters (`C01-03A/B/C`) and migration generation (`C01-04`). |
| **`DEC-M01-02`** | **Missing/incomplete table definitions** | `DATA-DICTIONARY.md`/`ERD.md` do not fully define `accounts`, `verifications`, `llm_provider_configs`, `ai_request_logs`, `learning_events`, `objective_progress`. Supporting tables (`student_notes`, `flashcard_decks`, `flashcards`, `user_xp`, `badges`, `user_badges`) are listed only in abbreviated form without complete types/defaults/nullability/constraints/indexes. Options: approve an authorized data-dictionary addendum with complete definitions, or explicitly exclude these tables from M01. Do not invent definitions. | Blocks `T-C01-03C-02`, auth completeness in `C01-03A`, and any migration/seed touching affected tables. |
| **`DEC-M01-03`** | **Roadmap/scope conflict** | Approved `MILESTONE-ROADMAP.md` defines `M01` as *Repository Bootstrap, Tooling & Core Utilities* and `M02` as *Database Schema, Drizzle ORM, pgvector & Seed Pipeline*. Requested scope is `M01 — Database Foundation`. Options: approve roadmap/task-ID reconciliation (including whether M02 renumbering/dependencies change) or map this plan to the existing milestone sequence before Build. | Blocks all M01 Build entry; affects task IDs, trackers, and future milestone sequencing. |
| **`DEC-M01-04`** | **Classroom/auth naming & schema alignment** | `MODULE-MAP.md` calls the classroom membership table `class_enrollments`, while approved `ERD.md`, `DATA-DICTIONARY.md`, and `DATABASE-DESIGN.md` use `class_members`. Better Auth ownership lists `accounts`/`verifications`, but those tables lack full definitions. Options: use approved `class_members` and update stale module map via authorized docs change; approve Better Auth-compatible definitions before implementing auth-related tables. **Recommendation: use approved ERD/data-dictionary name `class_members`.** | **RESOLVED 2026-12-25 — human owner approved `class_members` naming; `accounts`/`verifications` remain excluded under `DEC-M01-02`; stale `MODULE-MAP.md`/`DATA-FLOW.md` wording left unchanged (not edited).** Blocks `T-C01-03A-02`/`03`; unresolved auth tables remain excluded. |
| **`DEC-M01-05`** | **Package manager/tooling bootstrap** | No `package.json`, lockfile, `tsconfig.json`, `src/`, or Drizzle config exists. Roadmap/test plan reference `pnpm`; task says inspect existing package manager config (none found). Options: approve minimal `pnpm` TypeScript/Drizzle bootstrap or another approved package manager/tooling baseline. **Recommendation: `pnpm` per roadmap/test-plan convention.** | Blocks `T-C01-02-01` and all subsequent Build tasks. |
| **`DEC-M01-06`** | **Missing required seed document path** | Required path `docs/03-data/SEED-STRATEGY.md` is missing; actual file is `docs/03-data/SEED-DATA-STRATEGY.md`. Options: restore/alias required path through authorized docs action or approve use of actual file as source. Planning uses actual file. | Blocks formal seed source confirmation in `C01-05`; not a reason to invent seed data. |

## 2. Blockers

| ID | Blocker | Severity | Impact | Required Action / Mitigation |
| :---: | :--- | :---: | :--- | :--- |
| **`BLK-M01-01`** | **M00 closure gate withheld** | High | All M01 Build tasks. `PROGRESS.md`/`MILESTONE-CLOSURE.md` record M00 `PARTIAL`; `RM00-01` awaits human approval; `RM00-02`–`RM00-07` not started. | Complete remediation/re-validation and human approval, or record an explicit human waiver before M01 Build. |
| **`BLK-M01-02`** | **Missing `docs/03-data/SEED-STRATEGY.md`** | Medium | Seed source path ambiguity. | Restore required path or approve `SEED-DATA-STRATEGY.md` as authoritative; keep discrepancy visible. |
| **`BLK-M01-03`** | **Isolated Neon test database/credentials unavailable** | High | Connectivity (`C01-02`), migration application (`C01-04`), seed tests (`C01-05`). No production resources may be created in planning. | Provide approved isolated dev/test branch and credentials via secure environment; verify `pgvector` capability. Mark tests `BLOCKED` if unavailable. |
| **`BLK-01`** | **School CP/ATP/PUIL/IEC/PLN validation deferred** | High (content/later milestones) | Final seed/content lock and launch; not M01 schema foundation if markers preserved. | Preserve `[REQUIRING SCHOOL VALIDATION]` markers; require school/teacher validation before final seed lock and `M15` launch. |

## 3. Risks

| ID | Risk | Severity | Mitigation |
| :---: | :--- | :---: | :--- |
| `RSK-M01-01` | Inventing schema definitions for missing tables or columns | High | Enforce source-of-truth rule; block `DEC-M01-02`; stop affected tasks; require approved addendum. |
| `RSK-M01-02` | Secret/credential leakage in `.env`, logs, seed, or tests | High | `.env` ignored; placeholders only; server-side env validation; secret checks; never print connection strings/passwords. |
| `RSK-M01-03` | Production migration or seed executed accidentally | High | Dev/test-only guards; no `drizzle-kit push` to staging/production; isolated branch only; human execution gate. |
| `RSK-M01-04` | Drizzle Kit does not fully generate `pgvector` extension/HNSW/partial unique SQL | Medium | Review generated SQL; add approved custom SQL in migration; verify on isolated branch; record evidence in `C01-04`. |
| `RSK-M01-05` | Migration rollback/recovery limitations | Medium | Document forward-fix and Neon branch/PITR recovery; validate on disposable branch or record `BLOCKED`; no production destructive tests. |
| `RSK-M01-06` | Schema drift vs approved ERD/data dictionary/constraints | Medium | Compare introspection/tests against approved docs; require review; do not merge unapproved deviations. |
| `RSK-M01-07` | Answer-key exposure or class data leakage in future application paths | High (downstream) | Keep `is_correct` only in `question_options`; verify separation and class-scoped joins in M01; enforce API/RBAC protections in later milestones. |
| `RSK-M01-08` | Seed non-idempotency or unintended production data mutation | Medium | Stable natural keys/upserts; run twice on isolated test DB; dev/test guard; verify markers/constraints. |
| `RSK-M01-09` | `pgvector`/Neon branch feature mismatch or embedding dimension drift | Medium | Confirm `vector(1536)` and `pgvector` support on test branch; verify HNSW index; pin approved embedding configuration in later RAG work. |
| `RSK-M01-10` | Roadmap/workflow documentation conflict causes wrong task IDs or gate order | High | Resolve `DEC-M01-03` and `BLK-M01-01` before Build; update trackers only through approved workflow. |
| `RSK-M01-11` | Stale module-map names or auth schema mismatch causes wrong table implementation | Medium | Resolve `DEC-M01-04`; use approved ERD/data dictionary; document authorized doc reconciliation. |
| `RSK-M01-12` | Scope creep into auth/UI/AI/scoring/application runtime | Medium | Enforce chapter out-of-scope lists; one chapter per Build session; stop on unrelated implementation. |

## 4. Approval Gate Summary

Before any M01 Build session, the human owner must explicitly record:

1. Disposition of `BLK-M01-01` (M00 gate closure or waiver).
2. Approval of `DEC-M01-01` through `DEC-M01-06` (or documented exclusions).
3. Confirmation of isolated dev/test Neon access and `pgvector` support (`BLK-M01-03`).
4. Approval to start **one** named chapter only, following [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) and [CHAPTER-MAP.md](./CHAPTER-MAP.md).

## 5. Human Decision & Approval Record

| Date | Record | Disposition |
| :--- | :--- | :--- |
| 2026-12-25 | `DEC-M01-01` — PostgreSQL enum representation | **Approved option A**: native PostgreSQL `pgEnum` types per `DATA-DICTIONARY.md` §1. Existing `src/db/schema/enums.ts` accepted as-is. |
| 2026-12-25 | `DEC-M01-04` — classroom/auth naming | **Approved**: use `class_members` per ERD/data dictionary/constraints. Better Auth `accounts`/`verifications` remain excluded under `DEC-M01-02`. Stale `MODULE-MAP.md`/`DATA-FLOW.md` names were not edited. |
| 2026-12-25 | `C01-03A` chapter approval | **Human-approved as-is** (`ENUM` + `class_members`), with live database enforcement still `BLOCKED` by `BLK-M01-03` and recorded as a known limitation, not a waiver of the requirement. |
| 2026-12-25 | `FND-C01-03-01` (HIGH, code review) | **Accepted/waived by human owner** via the two decisions above. |
| 2026-12-25 | `FND-C01-03-02` (HIGH, code review) | **OPEN** — live DB verification still `BLOCKED` (`BLK-M01-03`). |

> Approval of `C01-03A` does not resolve `BLK-M01-03`, does not approve `C01-03B`/`C01-03C`, and does not authorize `C01-04`.
