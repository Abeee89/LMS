# Milestone M01 Test & Verification Plan

> [!IMPORTANT]
> **Execution Status**: **NOT RUN — planning only**. Every test below is planned. No test, migration, seed, or connectivity check was executed while creating this plan. Build Mode must record actual outcomes as `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, or `DEFERRED` with evidence.

## 1. Test Environment Rules

- Use only an isolated Neon development/test branch or local PostgreSQL with `pgvector` where approved.
- Never run M01 tests against production or staging data.
- Never commit secrets or print connection strings; `.env` remains ignored.
- Tests that require Neon availability, `pgvector`, branch restore, or credentials must be marked `BLOCKED` if the environment is unavailable — never silently skipped or reported as passed.
- Database mutation tests use disposable test data or an isolated branch; no production migrations/seeds.

## 2. Required Test Matrix

| Test ID | Chapter | Category | Procedure / Expected Evidence | Pass Criterion | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| `T-M01-01` | `C01-01` | Environment variable validation | Run env validator with missing, malformed, and valid `DATABASE_URL` / `DIRECT_DATABASE_URL` placeholders; verify fail-fast behavior and no secret logging. | Missing/invalid values fail with safe message; valid approved placeholders accepted; no client exposure. | **NOT RUN** |
| `T-M01-02` | `C01-01` | Secret exposure guard | Inspect env validation, `.env.example`, logs, and git diff for credentials. | No real secrets, no hardcoded passwords, `.env` ignored; server-only access. | **NOT RUN** |
| `T-M01-03` | `C01-02` | Strict TypeScript check | Run approved typecheck command (`tsc --noEmit` or configured script) on tooling/config. | Zero TypeScript errors. | **NOT RUN** |
| `T-M01-04` | `C01-02` | Drizzle configuration validation | Validate `drizzle.config.ts` resolves schema/migrations paths and env variables correctly; verify no `drizzle-kit push` production script. | Config resolves correctly; migration output path under `src/db/migrations/`; safety convention present. | **NOT RUN** |
| `T-M01-05` | `C01-02` | Database connectivity | Run approved connectivity smoke test against isolated dev/test database using validated env. | Connection succeeds using approved driver; failures produce safe diagnostics. | **NOT RUN** |
| `T-M01-06` | `C01-03A` | Schema validation | Validate schema modules and exported schema against approved ERD/data dictionary for identity/classroom/curriculum/simulation tables; typecheck. | Tables/columns/types match approved definitions; no invented auth tables; schema exports cleanly. | **NOT RUN** |
| `T-M01-07` | `C01-03A` | Foreign key constraints | On isolated test DB, attempt valid/invalid inserts for approved FK rules (`sessions`, `classes.teacher_id`, `class_codes`, `class_members`, `learning_materials`, curriculum/simulation relations). | `RESTRICT`/`CASCADE`/`SET NULL` behavior matches `DATABASE-CONSTRAINTS.md`; invalid references fail. | **NOT RUN** |
| `T-M01-08` | `C01-03A` | Unique & check constraints | Test approved unique keys (`users.email`, `sessions.token`, `subjects.code`, `class_codes.code`, `class_members(class_id, student_id)`, `learning_objectives(subject_id, code)`, `simulations.code`) and checks (`used_count`, `max_uses`). | Duplicate/invalid rows rejected; valid rows accepted. | **NOT RUN** |
| `T-M01-09` | `C01-03A` | Index validation | Introspect approved indexes for identity/classroom/curriculum/simulation tables per `INDEXING-STRATEGY.md`. | Approved indexes exist with expected columns/uniqueness; no unapproved destructive changes. | **NOT RUN** |
| `T-M01-10` | `C01-03A` | Class data isolation (schema-level) | Using seeded/isolated test records, verify joins through `classes.teacher_id` and `class_members` scope a class and its students correctly; confirm schema supports isolation. | Query patterns return only class-owned records; no cross-class membership leak in tested query. Full RBAC remains later milestone scope. | **NOT RUN** |
| `T-M01-11` | `C01-03B` | Schema validation | Validate assessment/AI/RAG schema modules against approved ERD/data dictionary; typecheck. | Tables/columns/types match approved definitions; undefined telemetry/provider tables absent. | **NOT RUN** |
| `T-M01-12` | `C01-03B` | Foreign key constraints | Test approved FK restrict/cascade rules for assessments, attempts, answers, results, AI feedback/messages, and RAG chunks/documents. | `RESTRICT`/`CASCADE` behavior matches approved constraints. | **NOT RUN** |
| `T-M01-13` | `C01-03B` | Unique & check constraints | Test attempt/answer/result unique keys and score/points/passing-score checks; verify only one correct option per question via partial unique index `WHERE is_correct = true`. | Duplicate answers/attempts and invalid scores/points rejected; second correct option rejected. | **NOT RUN** |
| `T-M01-14` | `C01-03B` | pgvector & index validation | Verify `knowledge_chunks.embedding` is `vector(1536)`; verify HNSW index `vector_cosine_ops` (`m=16`, `ef_construction=64`) and composite `idx_knowledge_chunks_doc(document_id, chunk_index)` after migration. | Extension, column type, HNSW, and composite index match approved specification. | **NOT RUN** |
| `T-M01-15` | `C01-03B` | Answer-key storage protection | Inspect schema and generated SQL to confirm `is_correct` exists only in `question_options` and `student_answers` has no answer-key field; verify no raw answer-key exposure path is introduced in M01. | No duplicated answer key; schema separation confirmed; full API protection remains later milestone requirement. | **NOT RUN** |
| `T-M01-16` | `C01-03C` | Schema validation & gap gate | Validate approved progress/notifications/audit schema; verify conditional study/gamification tables exist only if `DEC-M01-02` approved; confirm undefined tables are absent. | Implemented tables match approved definitions; undefined tables not invented; gap disposition recorded. | **NOT RUN** |
| `T-M01-17` | `C01-03C` | Constraints & indexes | Test `learning_progress` unique tuple/mastery check, `audit_logs.actor_id SET NULL`, notification/audit constraints and approved indexes. | Constraints/indexes enforce approved behavior. | **NOT RUN** |
| `T-M01-18` | `C01-04` | Migration generation validation | Generate migrations from approved schema in a clean working state and inspect generated SQL/metadata; verify deterministic output and review checklist. | Baseline migration generated without unapproved destructive SQL; paths/config valid. | **NOT RUN** |
| `T-M01-19` | `C01-04` | Migration application & schema integrity | Apply reviewed migration to isolated dev/test branch; introspect tables, FKs, unique/check constraints, indexes, extension, HNSW; compare to schema. | Migration applies cleanly; database matches approved schema and constraints. | **NOT RUN** |
| `T-M01-20` | `C01-04` | Migration recovery / rollback strategy | On a disposable dev/test branch or approved PITR/branch restore procedure, test documented forward-fix and/or restore recovery path; never run destructive production actions. | Recovery path validated and documented, or explicitly marked `BLOCKED` with reason if environment capability unavailable. | **NOT RUN** |
| `T-M01-21` | `C01-05` | Seed clean-run & idempotency | Run seed on clean isolated test DB, record counts/keys, run second time, compare row counts and stable values. | First run succeeds; second run succeeds with no duplicate rows/unintended mutations. | **NOT RUN** |
| `T-M01-22` | `C01-05` | Seed data integrity & isolation | Verify seeded subject `EL-X-E`, draft `LO-01`–`LO-06`, `SIM-01`–`SIM-05`, sample accounts/class/class code, and relationships/FKs; verify class membership isolation joins. | Seed data matches approved strategy; FKs valid; markers preserved; class-scoped sample data behaves as expected. | **NOT RUN** |
| `T-M01-23` | `C01-05` | Seed secret & environment guards | Verify `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` handling, dev/test-only guard, no hardcoded production passwords, no secrets in logs. | Production run refused unless explicitly approved; secrets not committed/logged; placeholders only in examples. | **NOT RUN** |
| `T-M01-24` | `C01-05` | School-validation marker preservation | Verify seeded draft curriculum content retains `[REQUIRING SCHOOL VALIDATION]` markers and is not marked validated. | Markers visible and content remains draft; `BLK-01` remains open. | **NOT RUN** |

## 3. Mandatory Test Categories Coverage

| Required Category | Test IDs |
| :--- | :--- |
| Database connectivity | `T-M01-05` |
| Environment variable validation | `T-M01-01`, `T-M01-02`, `T-M01-23` |
| Drizzle configuration validation | `T-M01-04` |
| Schema validation | `T-M01-06`, `T-M01-11`, `T-M01-16` |
| Type checking | `T-M01-03` |
| Migration generation validation | `T-M01-18` |
| Foreign key constraints | `T-M01-07`, `T-M01-12` |
| Unique constraints | `T-M01-08`, `T-M01-13`, `T-M01-17` |
| Check constraints | `T-M01-08`, `T-M01-13`, `T-M01-17` |
| Index validation | `T-M01-09`, `T-M01-14`, `T-M01-17`, `T-M01-19` |
| Seed behavior | `T-M01-21`, `T-M01-22`, `T-M01-23` |
| Data integrity | `T-M01-06`–`09`, `T-M01-11`–`14`, `T-M01-16`–`19`, `T-M01-21`–`22` |
| Class data isolation | `T-M01-10`, `T-M01-22` |
| Migration rollback/recovery | `T-M01-20` |
| Assessment answer-key protection | `T-M01-15` |

## 4. Reporting & Defect Rules

- Each chapter produces a test report with exact command, environment, result, and evidence path.
- P0 blockers (answer-key leak, cross-class data exposure, destructive production migration, secret leak) halt the chapter immediately.
- Do not mark a chapter or milestone complete while a required test is `FAIL`, `BLOCKED`, or `NOT RUN` unless the human owner explicitly records a deferral/waiver.
- Full application RBAC and API answer-key protection are verified in later milestones; M01 verifies schema-level foundations only.
