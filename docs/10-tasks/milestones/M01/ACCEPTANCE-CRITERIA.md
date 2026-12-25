# Milestone M01 Acceptance Criteria & Definition of Done

> **Status**: Planning only. All criteria below are pending; no M01 chapter has been implemented or verified. `M01` remains **Not Started**.

## 1. Per-Chapter Acceptance Criteria

| Chapter | Measurable Acceptance Criteria |
| :---: | :--- |
| **`C01-01`** | 1. `DATABASE_URL` and `DIRECT_DATABASE_URL` validation fails fast on missing/malformed values and never logs secrets.<br/>2. `.env.example` contains placeholders only; `.env` remains ignored.<br/>3. Neon branch/connection/recovery strategy and connectivity test procedure are documented and approved. |
| **`C01-02`** | 1. Minimal TypeScript/Drizzle/Neon tooling is configured and strict typecheck passes.<br/>2. `drizzle.config.ts` resolves approved schema/migration paths and env variables.<br/>3. Connectivity smoke succeeds on isolated dev/test database or is recorded `BLOCKED` with evidence; no schema tables or migrations exist yet. |
| **`C01-03A`** | 1. Approved identity/classroom/curriculum/simulation tables match ERD/data dictionary/constraints.<br/>2. Approved FK/unique/check/index rules are enforced and verified on isolated test DB.<br/>3. `accounts`/`verifications` are not invented; enum and `class_members` naming decisions are recorded. |
| **`C01-03B`** | 1. Approved assessment/AI/RAG tables and constraints match source documents.<br/>2. Partial unique correct-option index, FK restrict/cascade, unique/check constraints, `vector(1536)`, HNSW, and composite RAG index are verified or documented for migration.<br/>3. Answer-key storage exists only in `question_options`; no AI/scoring runtime code is introduced. |
| **`C01-03C`** | 1. Fully defined `learning_progress`, `notifications`, and `audit_logs` tables match approved definitions and constraints.<br/>2. Conditional study/gamification tables are implemented only from approved `DEC-M01-02` definitions or explicitly not created/blocked.<br/>3. Undefined analytics/telemetry tables are not invented. |
| **`C01-04`** | 1. Reviewed baseline migration exists under `src/db/migrations/` and contains approved extension/HNSW/constraint/index SQL.<br/>2. Migration applies cleanly on isolated dev/test branch and schema introspection matches approved schema.<br/>3. Recovery procedure is validated or explicitly `BLOCKED`; no production migration or `drizzle-kit push` occurs. |
| **`C01-05`** | 1. Seed applies cleanly on isolated dev/test DB and is idempotent across repeated runs.<br/>2. Seeded data matches approved `SEED-DATA-STRATEGY.md`; markers `[REQUIRING SCHOOL VALIDATION]` remain preserved.<br/>3. No production passwords/secrets are hardcoded or logged; environment guard prevents unintended production seed. |

## 2. Milestone M01 Definition of Done

- [ ] `M00` gate is closed or explicitly waived by the human owner; roadmap/task-ID conflict `DEC-M01-03` is resolved.
- [ ] All unresolved schema decisions (`DEC-M01-01`, `DEC-M01-02`, `DEC-M01-04`, `DEC-M01-05`) are resolved or explicitly scoped out with approval.
- [ ] All chapters `C01-01`, `C01-02`, `C01-03A`, `C01-03B`, `C01-03C`, `C01-04`, and `C01-05` are implemented one per Build session and approved in order.
- [ ] All planned M01 tests in [TEST-PLAN.md](./TEST-PLAN.md) have recorded results with evidence; no required test is `FAIL`, `NOT RUN`, or unresolved `BLOCKED` without an explicit approved waiver.
- [ ] Database schema matches approved ERD, data dictionary, constraints, and indexing strategy; no invented schema decisions.
- [ ] Migrations are reviewed, version-controlled, and applied only on isolated dev/test branch; recovery strategy is documented/validated or approved as blocked.
- [ ] Seed is deterministic/idempotent, uses approved data, protects secrets, and preserves school-validation markers.
- [ ] No production database resource, migration, seed, or deployment was executed.
- [ ] Documentation/test reports/progress updates are complete and approved; `M02` has not started.

## 3. Required Evidence at Closure

- Per-chapter implementation report and test report with exact commands/environment/results.
- Code review record with findings disposition (no unresolved P0/P1).
- Migration SQL and isolated-branch application evidence.
- Seed idempotency evidence and marker-preservation check.
- Human approval record for each chapter and milestone closure.
- Updated `PROGRESS.md`, `IMPLEMENTATION-LOG.md`, and applicable documentation per approved workflow.

## 4. Explicit Non-Acceptance

Planning documents alone do not satisfy M01 acceptance. Any unexecuted test, unresolved schema gap, invented table/column, production migration, secret leak, or premature chapter/milestone closure blocks acceptance.
