# Milestone M01 Task Breakdown

> **Status**: Planning only — no tasks executed. Task IDs follow `T-C01-<chapter>-<sequence>`. Each Build session executes one chapter only after approval.

## 1. Granular Task List

| Task ID | Chapter | Task Description | Depends On | Human Approval? | Target Files |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `T-C01-01-01` | `C01-01` | Define database environment schema (`DATABASE_URL`, `DIRECT_DATABASE_URL`) with fail-fast validation and `.env.example` placeholders. | Approved M01 plan; M00 gate | **Yes** (Build entry) | `.env.example`, `src/lib/env.ts` |
| `T-C01-01-02` | `C01-01` | Document Neon branch/connection strategy, pooled vs direct usage, secret handling, and no-production-resource boundary. | `T-C01-01-01` | No (review) | `docs/10-tasks/milestones/M01/C01-01-TEST-REPORT.md`, related notes |
| `T-C01-01-03` | `C01-01` | Define connectivity smoke-test procedure and failure diagnostics for execution after `C01-02` client setup. | `T-C01-01-01` | No | `test/test_C01-01.md` |
| `T-C01-02-01` | `C01-02` | Create minimal strict TypeScript/package tooling baseline and install approved Drizzle/Neon dependencies only. | `C01-01`; `DEC-M01-05`; `DEC-M01-03` | **Yes** (dependency install gate) | `package.json`, `pnpm-lock.yaml`, `tsconfig.json` |
| `T-C01-02-02` | `C01-02` | Create `drizzle.config.ts` and `src/db/index.ts` Neon/Drizzle client using validated env; no schema tables. | `T-C01-02-01` | No | `drizzle.config.ts`, `src/db/index.ts` |
| `T-C01-02-03` | `C01-02` | Define schema directory/barrel, migration command scripts, and safety convention (no `drizzle-kit push` to staging/production). | `T-C01-02-01` | No | `src/db/schema/index.ts`, `package.json`, notes |
| `T-C01-02-04` | `C01-02` | Add/execute planned typecheck, config-resolution, missing-env, and isolated connectivity checks. | `T-C01-02-02`, `T-C01-02-03` | **Yes** (test DB access) | `test/test_C01-02.md`, `C01-02-TEST-REPORT.md` |
| `T-C01-03A-01` | `C01-03A` | Resolve `DEC-M01-01` enum representation and record approved decision before creating status fields. | `C01-02`; human decision | **Yes** (schema decision) | Decision record in M01 docs/trackers |
| `T-C01-03A-02` | `C01-03A` | Implement approved identity/session schema for `users` and `sessions`; do not invent `accounts`/`verifications`. | `T-C01-03A-01`; `DEC-M01-04` | **Yes** (auth schema gap gate) | `src/db/schema/identity.ts` |
| `T-C01-03A-03` | `C01-03A` | Implement approved classroom schema (`classes`, `class_codes`, `class_members`) using approved naming and constraints. | `T-C01-03A-01`; `DEC-M01-04` | **Yes** (naming resolution) | `src/db/schema/classroom.ts` |
| `T-C01-03A-04` | `C01-03A` | Implement approved curriculum/simulation schema (`subjects`, `learning_objectives`, `learning_modules`, `learning_materials`, `simulations`, `simulation_attempts`). | `T-C01-03A-01` | No | `src/db/schema/curriculum.ts`, `simulation.ts` |
| `T-C01-03A-05` | `C01-03A` | Add schema exports and verify FK/unique/check/index/class-isolation tests on isolated test DB. | `T-C01-03A-02`..`04` | **Yes** (test DB access) | `src/db/schema/index.ts`, `test/test_C01-03A.md`, `C01-03A-TEST-REPORT.md` |
| `T-C01-03B-01` | `C01-03B` | Implement approved assessment schema (`assessments`, `questions`, `question_options`, `question_indicators`). | `C01-03A`; `T-C01-03A-01` | No | `src/db/schema/assessment.ts` |
| `T-C01-03B-02` | `C01-03B` | Implement approved attempts/answers/results schema with approved FKs, unique constraints, and checks. | `T-C01-03B-01` | No | `src/db/schema/assessment.ts` |
| `T-C01-03B-03` | `C01-03B` | Implement approved AI feedback/conversation/message and learning recommendation schema; exclude undefined telemetry/provider tables. | `C01-03A`; `DEC-M01-02` awareness | **Yes** if adding any undefined table (not allowed) | `src/db/schema/ai.ts` |
| `T-C01-03B-04` | `C01-03B` | Implement approved RAG schema (`knowledge_documents`, `knowledge_chunks` with `vector(1536)` and approved index metadata). | `C01-03B-03` | No | `src/db/schema/rag.ts` |
| `T-C01-03B-05` | `C01-03B` | Verify partial unique correct-option index, FK/check/unique constraints, pgvector/HNSW requirements, and answer-key column placement. | `T-C01-03B-01`..`04` | **Yes** (test DB access) | `src/db/schema/index.ts`, `test/test_C01-03B.md`, `C01-03B-TEST-REPORT.md` |
| `T-C01-03C-01` | `C01-03C` | Implement fully defined `learning_progress`, `notifications`, and `audit_logs` schema per approved data dictionary/constraints. | `C01-03A`, `C01-03B`; `T-C01-03A-01` | No | `src/db/schema/progress.ts`, `governance.ts` |
| `T-C01-03C-02` | `C01-03C` | Conditional: implement study/gamification tables only after `DEC-M01-02` approves complete definitions. | `DEC-M01-02` approval | **Yes** (gap resolution) | `src/db/schema/study-tools.ts`, `gamification.ts` |
| `T-C01-03C-03` | `C01-03C` | Verify approved unique/check/FK/index constraints on isolated test DB; confirm undefined tables are absent. | `T-C01-03C-01`, conditional `T-C01-03C-02` | **Yes** (test DB access) | `src/db/schema/index.ts`, `test/test_C01-03C.md`, `C01-03C-TEST-REPORT.md` |
| `T-C01-03C-04` | `C01-03C` | Document schema gaps and stop affected work if `DEC-M01-02` is unresolved; do not invent definitions. | `T-C01-03C-01` | **Yes** (blocker disposition) | M01 gap register/progress log |
| `T-C01-04-01` | `C01-04` | Generate baseline migration SQL from approved schema using Drizzle Kit. | All schema chapters; resolved decisions | **Yes** (migration generation gate) | `src/db/migrations/` |
| `T-C01-04-02` | `C01-04` | Review migration SQL for `vector` extension, HNSW index, FKs, unique/check constraints, and non-destructive behavior. | `T-C01-04-01` | **Yes** (SQL review) | `C01-04-MIGRATION-NOTES.md` |
| `T-C01-04-03` | `C01-04` | Apply migration only to isolated dev/test Neon branch and verify schema introspection/constraints/indexes. | `T-C01-04-02`; `BLK-M01-03` | **Yes** (DB execution gate) | `test/test_C01-04.md`, `C01-04-TEST-REPORT.md` |
| `T-C01-04-04` | `C01-04` | Validate/document recovery via forward-fix or disposable branch/PITR restore; mark `BLOCKED` if unavailable. | `T-C01-04-03` | **Yes** (recovery test gate) | `C01-04-MIGRATION-NOTES.md`, test report |
| `T-C01-05-01` | `C01-05` | Map approved seed datasets from `SEED-DATA-STRATEGY.md` and referenced curriculum/simulation sources; preserve markers. | `C01-04`; `DEC-M01-02` if conditional tables | No | Seed notes/helpers |
| `T-C01-05-02` | `C01-05` | Implement idempotent `src/db/seed.ts` with development/test guard and `SEED_ADMIN_*` env handling; no production secrets. | `T-C01-05-01`; `C01-04` | **Yes** (seed execution gate) | `src/db/seed.ts` |
| `T-C01-05-03` | `C01-05` | Verify clean-run, second-run idempotency, natural-key upsert, FK integrity, marker preservation, and secret/env guards on isolated test DB. | `T-C01-05-02` | **Yes** (test DB access) | `test/test_C01-05.md`, `C01-05-TEST-REPORT.md` |
| `T-C01-05-04` | `C01-05` | Update seed runbook/notes and progress/log after approval; keep `BLK-01` visible. | `T-C01-05-03` | **Yes** (chapter approval) | M01 seed notes, `PROGRESS.md`, `IMPLEMENTATION-LOG.md` |

## 2. Minimum Context Pack per Chapter (Token Efficiency)

| Chapter | Minimum Files to Read |
| :---: | :--- |
| `C01-01` | `AGENTS.md`, `docs/10-tasks/milestones/M01/IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `RISKS-AND-BLOCKERS.md`, `docs/12-deployment/ENVIRONMENT-VARIABLES.md`, `docs/03-data/DATABASE-DESIGN.md` |
| `C01-02` | `AGENTS.md`, `C01-01` outputs, `docs/02-architecture/TECH-STACK.md`, `PROJECT-STRUCTURE.md`, `docs/12-deployment/DATABASE-MIGRATION.md`, `docs/11-quality/TEST-PLAN.md` |
| `C01-03A` | `AGENTS.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `docs/03-data/ERD.md`, `DATA-DICTIONARY.md` (identity/classroom/curriculum/simulation sections), `DATABASE-CONSTRAINTS.md`, `INDEXING-STRATEGY.md`, `docs/02-architecture/adr/ADR-003` |
| `C01-03B` | `AGENTS.md`, `CHAPTER-MAP.md`, `docs/03-data/ERD.md`, `DATA-DICTIONARY.md` (assessment/AI/RAG sections), `DATABASE-CONSTRAINTS.md`, `INDEXING-STRATEGY.md`, `docs/06-ai/RAG-ARCHITECTURE.md` |
| `C01-03C` | `AGENTS.md`, `CHAPTER-MAP.md`, `docs/03-data/DATA-DICTIONARY.md` (progress/study/gamification/governance sections), `DATABASE-CONSTRAINTS.md`, `INDEXING-STRATEGY.md`, `DEC-M01-02` resolution |
| `C01-04` | `AGENTS.md`, approved schema files, `docs/12-deployment/DATABASE-MIGRATION.md`, `docs/03-data/INDEXING-STRATEGY.md`, `DATABASE-CONSTRAINTS.md`, `RISKS-AND-BLOCKERS.md` |
| `C01-05` | `AGENTS.md`, `CHAPTER-MAP.md`, `docs/03-data/SEED-DATA-STRATEGY.md`, `docs/03-data/DATA-DICTIONARY.md` (seed-relevant tables), `DATABASE-CONSTRAINTS.md`, `BLK-01` record |

## 3. Decision & Blocker Gates Before Specific Tasks

- `DEC-M01-01` — **RESOLVED 2026-12-25**: human approved native `pgEnum` per data dictionary (see `RISKS-AND-BLOCKERS.md` §5).
- `DEC-M01-02` must be resolved before `T-C01-03C-02` and any use of undefined tables (`accounts`, `verifications`, `llm_provider_configs`, `ai_request_logs`, `learning_events`, `objective_progress`).
- `DEC-M01-03` must be resolved before `C01-02`/Build starts because the roadmap currently assigns database work to `M02`.
- `DEC-M01-04` — **RESOLVED 2026-12-25**: human approved `class_members` naming; `accounts`/`verifications` remain excluded under `DEC-M01-02` (see `RISKS-AND-BLOCKERS.md` §5).
- `DEC-M01-05` must be resolved before `T-C01-02-01` dependency installation.
- `BLK-M01-01` (M00 gate) must be resolved or explicitly waived before any Build task.
- `BLK-M01-02` is recorded; use `SEED-DATA-STRATEGY.md` unless the missing required path is restored.
- `BLK-01` remains deferred for school validation; preserve `[REQUIRING SCHOOL VALIDATION]` markers.

## 4. Execution Rules

- Execute one chapter per Build session; do not bundle chapters.
- Do not run migrations or seeds against production.
- Record actual test outcomes as `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, or `DEFERRED`; never claim an unexecuted test passed.
- Stop affected work on unresolved ambiguity and request human approval.
