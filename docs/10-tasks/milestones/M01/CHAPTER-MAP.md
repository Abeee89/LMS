# Milestone M01 Chapter Map

> **Status**: Planning only — `M01` Build Mode NOT STARTED. No chapter may begin until the entry gates in [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) are approved.

`C01-03` is refined into `C01-03A`, `C01-03B`, and `C01-03C` so each schema slice is independently reviewable. Initial candidate `C01-04` (Migration and Seed Workflow) is refined into `C01-04` (Migration Workflow & Recovery) and `C01-05` (Development Seed Pipeline).

---

## Chapter `C01-01`: Neon PostgreSQL Foundation

- **Objective**: Establish the secure, environment-based Neon PostgreSQL connection contract and connectivity validation strategy before ORM/schema implementation.
- **Scope**: Define `DATABASE_URL` (pooled, `sslmode=require`) and `DIRECT_DATABASE_URL` (direct for migrations); create DB env validation; document development/staging/production branch usage; define connectivity smoke-test procedure and failure diagnostics; ensure secrets stay server-side.
- **Out of Scope**: Creating database tables, migrations, seed data, Drizzle client, package installation, production Neon resources, auth/LLM environment variables, or production credentials.
- **Dependencies**: Approved M01 plan; resolved M00 gate or explicit waiver; human authorization for Neon development/test branch access; no schema decisions required.
- **Tasks**: `T-C01-01-01`, `T-C01-01-02`, `T-C01-01-03`.
- **Expected Files**: `[NEW]` `.env.example`; `[NEW]` `src/lib/env.ts` (database env subset); `[NEW]` `test/test_C01-01.md`; `[NEW]` `docs/10-tasks/milestones/M01/C01-01-TEST-REPORT.md`; `[MODIFY]` `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md` after chapter approval.
- **Technical Requirements**: Zod-based fail-fast validation; no hardcoded credentials; `.env` ignored; only server-side database variables validated; `.env.example` placeholders; connection strategy references Neon branches and PITR; no production provisioning or destructive action.
- **Required Tests**: `T-C01-01-01` environment validation (missing/invalid values), `T-C01-01-02` secret exposure guard, `T-C01-01-03` connection strategy/placeholder review. Actual database connectivity is verified in `C01-02` after driver setup.
- **Documentation Updates**: Create chapter test report; update progress/implementation log after approval; update environment documentation only with authorization.
- **Acceptance Criteria**: DB env schema rejects missing/malformed URLs and accepts approved placeholders; no secret is committed or client-exposed; connection/branch/recovery strategy is documented and approved.
- **Definition of Done**: Tasks complete, tests executed and reported, no code beyond env validation/config scaffolding, and human approval recorded.
- **Risks & Blockers**: Missing Neon dev/test credentials (`BLK-M01-03`); secret leakage; confusing pooled vs direct URLs; M00 gate.

---

## Chapter `C01-02`: Drizzle ORM & Tooling Setup

- **Objective**: Configure the minimal TypeScript, Drizzle ORM, Drizzle Kit, and Neon-compatible client foundation in `src/db/` with migration command conventions.
- **Scope**: Minimal `package.json`/lockfile with approved dependencies; strict `tsconfig.json`; `drizzle.config.ts`; `src/db/index.ts` client using Neon serverless driver; `src/db/schema/index.ts` barrel; scripts for typecheck, Drizzle generate/migrate/check; connectivity smoke test against an isolated dev/test database; migration safety conventions (no `drizzle-kit push` to staging/production).
- **Out of Scope**: Creating domain tables, generating migration SQL, seeding data, Next.js app/UI/auth, AI modules, production migrations, or dependency additions outside approved database tooling.
- **Dependencies**: `C01-01`; `DEC-M01-05` package manager/tooling confirmation; roadmap reconciliation `DEC-M01-03`; M00 gate.
- **Tasks**: `T-C01-02-01`, `T-C01-02-02`, `T-C01-02-03`, `T-C01-02-04`.
- **Expected Files**: `[NEW]` `package.json`, `pnpm-lock.yaml` (after install), `tsconfig.json`, `drizzle.config.ts`, `src/db/index.ts`, `src/db/schema/index.ts`, `test/test_C01-02.md`, `docs/10-tasks/milestones/M01/C01-02-TEST-REPORT.md`; `[MODIFY]` progress/log after approval.
- **Technical Requirements**: Strict TypeScript; approved Drizzle/Neon driver stack; `DATABASE_URL` for runtime and `DIRECT_DATABASE_URL` for migrations; config reads validated env; no hardcoded credentials; schema directory under `src/db/schema/`; migration output under `src/db/migrations/`; scripts fail clearly on missing env.
- **Required Tests**: `T-C01-02-01` strict typecheck; `T-C01-02-02` Drizzle config resolution validation; `T-C01-02-03` missing/invalid env failure; `T-C01-02-04` connectivity smoke on isolated dev/test database only; `T-C01-02-05` schema barrel/config path check.
- **Documentation Updates**: Chapter test report; progress/implementation log after approval; update setup/migration docs only if authorized.
- **Acceptance Criteria**: Typecheck passes; Drizzle config resolves schema/migrations/env correctly; connectivity smoke succeeds against approved non-production database or is recorded `BLOCKED` with evidence; no migration or schema tables exist yet.
- **Definition of Done**: Minimal tooling config committed, tests executed/reported, no production access, human approval recorded.
- **Risks & Blockers**: No package manager config currently exists (`DEC-M01-05`); dependency version compatibility; `BLK-M01-03` database availability; roadmap scope conflict.

---

## Chapter `C01-03A`: Identity, Classroom & Curriculum Schema

- **Objective**: Implement approved Drizzle schema for identity, classroom, curriculum, and simulation domains using only approved ERD/data dictionary definitions.
- **Scope**: `users`, `sessions`, `classes`, `class_codes`, `class_members`, `subjects`, `learning_objectives`, `learning_modules`, `learning_materials`, `simulations`, `simulation_attempts`; approved enums/status fields subject to `DEC-M01-01`; PK/FK/unique/check/index definitions from `DATABASE-CONSTRAINTS.md` and `INDEXING-STRATEGY.md`; schema exports.
- **Out of Scope**: Better Auth adapter/API implementation; `accounts`/`verifications` until approved under `DEC-M01-02`/`DEC-M01-04`; assessment, AI/RAG, progress, study, gamification, governance tables; UI/API/auth runtime.
- **Dependencies**: `C01-02`; `DEC-M01-01` enum representation; `DEC-M01-02`/`DEC-M01-04` auth/table naming resolution; `DEC-M01-03` roadmap reconciliation.
- **Tasks**: `T-C01-03A-01`, `T-C01-03A-02`, `T-C01-03A-03`, `T-C01-03A-04`, `T-C01-03A-05`.
- **Expected Files**: `[NEW]` `src/db/schema/identity.ts`, `classroom.ts`, `curriculum.ts`, `simulation.ts`, and `enums.ts` only if approved; `[MODIFY]` `src/db/schema/index.ts`; `[NEW]` `test/test_C01-03A.md`, `C01-03A-TEST-REPORT.md`; progress/log after approval.
- **Technical Requirements**: Match approved table/column names and nullability; use `uuid` PKs with approved defaults; enforce FK cascade/restrict rules (`classes.teacher_id RESTRICT`, sessions/class_codes/class_members/learning_materials CASCADE, etc.); enforce unique constraints (users.email, sessions.token, subjects.code, class_codes.code, class_members(class_id, student_id), learning_objectives(subject_id, code), simulations.code); enforce checks (`class_codes.used_count`/`max_uses`); create approved indexes; use `class_members` (not `class_enrollments`) unless an authorized correction is approved; do not invent auth columns/tables.
- **Required Tests**: `T-C01-03A-01` schema/type validation; `T-C01-03A-02` FK cascade/restrict behavior; `T-C01-03A-03` unique/check constraints; `T-C01-03A-04` approved index existence; `T-C01-03A-05` class-scoping join/isolation schema check.
- **Documentation Updates**: Chapter test report; progress/log after approval; record any approved naming/enum resolution.
- **Acceptance Criteria**: Schema matches approved ERD/data dictionary for implemented tables; constraints/indexes enforced on isolated test DB; blocked auth tables are not invented; schema exports cleanly and typechecks.
- **Definition of Done**: Tasks complete, tests executed/reported, unresolved gaps documented, no app/auth implementation, human approval recorded.
- **Risks & Blockers**: `DEC-M01-01` enum conflict; `accounts`/`verifications` missing definitions; `class_enrollments` vs `class_members` naming mismatch; no database runtime.

---

## Chapter `C01-03B`: Assessment & AI/RAG Schema

- **Objective**: Implement approved Drizzle schema for assessment, AI feedback/conversation, and RAG knowledge retrieval domains.
- **Scope**: `assessments`, `questions`, `question_options`, `question_indicators`, `assessment_attempts`, `student_answers`, `assessment_results`, `ai_feedback`, `ai_conversations`, `ai_messages`, `knowledge_documents`, `knowledge_chunks`, `learning_recommendations`; partial unique index enforcing one correct option per question; `pgvector` `vector(1536)` and HNSW index definition for `knowledge_chunks.embedding`; approved constraints/indexes.
- **Out of Scope**: Scoring engine, assessment APIs, AI gateway, RAG ingestion/retrieval runtime, AI Tutor, `llm_provider_configs`/`ai_request_logs` until approved (`DEC-M01-02`), UI, and migration SQL generation (handled in `C01-04`).
- **Dependencies**: `C01-02`, `C01-03A`; `DEC-M01-01` enum representation; approved `vector(1536)` decision; `DEC-M01-03`.
- **Tasks**: `T-C01-03B-01`, `T-C01-03B-02`, `T-C01-03B-03`, `T-C01-03B-04`, `T-C01-03B-05`.
- **Expected Files**: `[NEW]` `src/db/schema/assessment.ts`, `ai.ts`, `rag.ts`; `[MODIFY]` `src/db/schema/index.ts`; `[NEW]` `test/test_C01-03B.md`, `C01-03B-TEST-REPORT.md`; progress/log after approval.
- **Technical Requirements**: Enforce `question_options` partial unique index `WHERE is_correct = true`; keep `is_correct` only in `question_options` and separated from `student_answers`; enforce unique `assessment_attempts(assessment_id, student_id, attempt_number)`, `student_answers(attempt_id, question_id)`, `assessment_results.attempt_id`; FK rules including `assessment_attempts.assessment_id RESTRICT`, `student_answers.question_id RESTRICT`, `student_answers.attempt_id CASCADE`, `assessment_results.attempt_id CASCADE`, `ai_feedback.attempt_id CASCADE`, `ai_messages.conversation_id CASCADE`, `knowledge_chunks.document_id CASCADE`; check bounds for passing score/points/result scores; `vector(1536)` with HNSW `vector_cosine_ops`, `m=16`, `ef_construction=64`; composite `idx_knowledge_chunks_doc(document_id, chunk_index)`.
- **Required Tests**: `T-C01-03B-01` schema/type validation; `T-C01-03B-02` FK restrict/cascade and unique constraints; `T-C01-03B-03` partial unique correct-option constraint; `T-C01-03B-04` check constraints; `T-C01-03B-05` pgvector column/HNSW/composite index validation; `T-C01-03B-06` answer-key column placement check.
- **Documentation Updates**: Chapter test report; progress/log after approval; record pgvector/HNSW migration note for `C01-04`.
- **Acceptance Criteria**: Schema matches approved definitions; constraints/indexes enforced or explicitly verified via migration in `C01-04`; no scoring/AI runtime code; missing AI telemetry tables not invented.
- **Definition of Done**: Tasks complete, tests executed/reported, HNSW/extension SQL requirements documented for migration chapter, human approval recorded.
- **Risks & Blockers**: `pgvector` availability/extension and HNSW SQL may require custom migration; `DEC-M01-01`; undefined `llm_provider_configs`/`ai_request_logs`; answer-key leakage risk if later APIs expose raw rows.

---

## Chapter `C01-03C`: Progress, Study Tools, Gamification & Governance Schema

- **Objective**: Implement approved progress/governance tables and complete study/gamification schema only after all missing definitions are approved.
- **Scope**: Fully defined `learning_progress`, `notifications`, `audit_logs`; conditional `student_notes`, `flashcard_decks`, `flashcards`, `user_xp`, `badges`, `user_badges` only when complete types/defaults/constraints are approved; document unresolved `learning_events`/`objective_progress` and other missing tables.
- **Out of Scope**: Analytics services/events pipeline, study-tool UI/API, gamification logic, notification delivery, undefined tables, and invented columns/constraints.
- **Dependencies**: `C01-02`, `C01-03A`, `C01-03B`; `DEC-M01-01`; **`DEC-M01-02` must be approved before conditional study/gamification or missing-table work**; `DEC-M01-03`.
- **Tasks**: `T-C01-03C-01`, `T-C01-03C-02`, `T-C01-03C-03`, `T-C01-03C-04`.
- **Expected Files**: `[NEW]` `src/db/schema/progress.ts`, `study-tools.ts`, `gamification.ts`, `governance.ts` (conditional files only when definitions approved); `[MODIFY]` `src/db/schema/index.ts`; `[NEW]` `test/test_C01-03C.md`, `C01-03C-TEST-REPORT.md`; progress/log after approval.
- **Technical Requirements**: `learning_progress` unique `(student_id, module_id, learning_objective_id)` and mastery score check `0..100`; `notifications` approved fields/status; `audit_logs.actor_id` FK `SET NULL` and approved indexes; study/gamification tables only with approved definitions; preserve server-side isolation and no sensitive data duplication; do not create `learning_events`/`objective_progress` until approved.
- **Required Tests**: `T-C01-03C-01` schema/type validation; `T-C01-03C-02` unique/check/FK constraints; `T-C01-03C-03` approved index validation; `T-C01-03C-04` gap gate verification (undefined tables absent and documented).
- **Documentation Updates**: Chapter test report; progress/log after approval; update schema-gap register if human resolves `DEC-M01-02`.
- **Acceptance Criteria**: Fully defined tables match approved data dictionary; conditional tables either implemented from approved definitions or explicitly blocked/not created; no invented schema; tests pass on isolated test DB.
- **Definition of Done**: Tasks complete or explicitly blocked by recorded decision, tests reported, no unapproved schema, human approval recorded.
- **Risks & Blockers**: Incomplete supporting table definitions; missing analytics/AI telemetry/auth tables; `DEC-M01-02` unresolved would block conditional work.

---

## Chapter `C01-04`: Migration Workflow & Recovery

- **Objective**: Generate and validate version-controlled Drizzle migrations for the approved schema and establish safe application/recovery procedures for isolated environments.
- **Scope**: Generate baseline SQL under `src/db/migrations/`; review SQL for extension creation, HNSW index, FKs, unique/check constraints, and data safety; apply on an isolated Neon dev/test branch; document forward-fix and Neon branch/PITR recovery; record migration evidence.
- **Out of Scope**: Production migrations, production database provisioning, seeding, schema changes, or `drizzle-kit push` to staging/production.
- **Dependencies**: `C01-02`, `C01-03A`, `C01-03B`, `C01-03C` (all approved schema slices); resolved schema decisions; `BLK-M01-03` test database availability; `DEC-M01-03`.
- **Tasks**: `T-C01-04-01`, `T-C01-04-02`, `T-C01-04-03`, `T-C01-04-04`.
- **Expected Files**: `[NEW]` `src/db/migrations/` generated SQL + Drizzle metadata; `[NEW]` `docs/10-tasks/milestones/M01/C01-04-MIGRATION-NOTES.md`, `test/test_C01-04.md`, `C01-04-TEST-REPORT.md`; progress/log after approval.
- **Technical Requirements**: Review SQL includes `CREATE EXTENSION IF NOT EXISTS vector` and HNSW index with approved parameters; no unapproved destructive statements; migration applied only to isolated non-production branch; no production credentials; rollback is forward-fix or branch/PITR restore, documented with owner approval; no `drizzle-kit push` for staging/production.
- **Required Tests**: `T-C01-04-01` migration generation validation; `T-C01-04-02` SQL review for extension/HNSW/FK/unique/check/index; `T-C01-04-03` apply migration on isolated dev/test branch; `T-C01-04-04` recovery/rollback procedure validation (conditional on available disposable branch/PITR; otherwise `BLOCKED`).
- **Documentation Updates**: Migration notes; test report; progress/log after approval; update deployment docs only if authorized.
- **Acceptance Criteria**: Generated migration is reviewed and applies cleanly on isolated branch; schema introspection matches approved schema; extension/HNSW/constraints/indexes verified; recovery procedure documented/validated or explicitly `BLOCKED`.
- **Definition of Done**: Migration artifacts committed, tests executed/reported, no production action, human approval recorded.
- **Risks & Blockers**: Drizzle may not auto-generate extension/HNSW/partial index SQL; Neon availability; rollback limitations; migration drift; accidental production execution.

---

## Chapter `C01-05`: Development Seed Pipeline

- **Objective**: Implement a deterministic, idempotent development seed pipeline from the approved seed strategy without production secrets or premature school-content lock.
- **Scope**: `src/db/seed.ts` and helpers; seed core subject `EL-X-E`; draft `LO-01`–`LO-06` with `REQUIRING_SCHOOL_VALIDATION` markers; `SIM-01`–`SIM-05` presets; starter modules/MCQs per approved strategy; dev/test sample accounts/class/class code and badges; idempotent `ON CONFLICT` upsert behavior; env validation for `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD`; development/test-only guard.
- **Out of Scope**: Production seeding, final school-validated curriculum content (`BLK-01`), auth implementation, application services/UI, or creating production credentials.
- **Dependencies**: `C01-01`, `C01-02`, `C01-03A`, `C01-03B`, `C01-03C`, `C01-04`; `SEED-DATA-STRATEGY.md`; `BLK-01` marker preservation; `DEC-M01-02` if seed touches conditional tables; `DEC-M01-03`.
- **Tasks**: `T-C01-05-01`, `T-C01-05-02`, `T-C01-05-03`, `T-C01-05-04`.
- **Expected Files**: `[NEW]` `src/db/seed.ts`; optional helpers under `src/db/seed/` only if approved; `[NEW]` `test/test_C01-05.md`, `C01-05-TEST-REPORT.md`; progress/log after approval.
- **Technical Requirements**: Use approved seed dataset references; no hardcoded production passwords; seed only dev/test/pilot environments; idempotent re-runs; stable natural keys; preserve `[REQUIRING SCHOOL VALIDATION]` markers; no secret logging; do not invent curriculum/standards content.
- **Required Tests**: `T-C01-05-01` seed run on clean isolated test DB; `T-C01-05-02` second run idempotency/row stability; `T-C01-05-03` natural-key upsert and FK integrity; `T-C01-05-04` marker/secret/environment guard checks.
- **Documentation Updates**: Seed runbook/notes; test report; progress/log after approval; keep `BLK-01` visible.
- **Acceptance Criteria**: Seed applies cleanly and idempotently on isolated dev/test DB; data matches approved seed strategy; no production secrets or hardcoded credentials; markers preserved; blocked content not falsely marked validated.
- **Definition of Done**: Tasks complete, tests executed/reported, no production execution, human approval recorded.
- **Risks & Blockers**: `BLK-01` unvalidated school content; missing/incomplete seed tables (`DEC-M01-02`); seed credential leakage; accidental production run; seed drift.
