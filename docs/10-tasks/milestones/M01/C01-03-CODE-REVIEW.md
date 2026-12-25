# Code Review: `C01-03` — Database Schema Implementation (`M01`)

- **Milestone**: `M01` — Database Foundation
- **Review target**: Requested `C01-03 — Database Schema Implementation`; the implemented scope is `C01-03A — Identity, Classroom & Curriculum Schema` because `CHAPTER-MAP.md` refines `C01-03` into `C01-03A`/`C01-03B`/`C01-03C`.
- **Reviewer role**: Senior Software Architect / PostgreSQL Database Architect / Security Reviewer
- **Review date**: 2026-12-25
- **Repository baseline**: branch `main`, HEAD `3a73094`; worktree contains user test/build file changes plus report edits from the prior test-chapter run.
- **Final verdict**: **CHANGES REQUIRED**

## 1. Review Scope

Reviewed against approved sources:

- `AGENTS.md`, `docs/02-architecture/SDD.md`, `MODULE-MAP.md`, `PROJECT-STRUCTURE.md`, `ADR-002`, `ADR-003`
- `docs/03-data/ERD.md`, `DATABASE-DESIGN.md`, `DATA-DICTIONARY.md`, `DATABASE-CONSTRAINTS.md`, `INDEXING-STRATEGY.md`, `DATA-LIFECYCLE.md`
- M01 planning: `IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `TEST-PLAN.md`, `ACCEPTANCE-CRITERIA.md`, `RISKS-AND-BLOCKERS.md`
- `C01-03A-IMPLEMENTATION-REPORT.md`, `C01-03A-TEST-REPORT.md`, `test/test_C01-03.md`, `C01-01-C01-02-CODE-REVIEW.md`

Inspected implementation:

- `src/db/schema/enums.ts`, `identity.ts`, `classroom.ts`, `curriculum.ts`, `simulation.ts`, `index.ts`
- `test/schema.test.mjs`
- `package.json`, `tsconfig.json`, `drizzle.config.ts`, `src/db/index.ts`
- `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md`, `test/test_C01-03.md`

Out of scope for this review: `C01-03B`, `C01-03C`, `C01-04`, `C01-05` (not implemented).

## 2. Architecture Compliance

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Schema lives under approved `src/db/schema/` modular layout | PASS | Six modules match `PROJECT-STRUCTURE.md`; barrel `src/db/schema/index.ts` exports them. |
| Approved domain split (identity/classroom/curriculum/simulation) | PASS | `identity.ts`, `classroom.ts`, `curriculum.ts`, `simulation.ts`, `enums.ts`. |
| No unauthorized runtime/auth/API/UI/AI code | PASS | Only Drizzle schema + metadata tests added in `3a73094`. |
| No migration SQL generated or applied | PASS | `src/db/migrations/` contains only `meta/_journal.json`. |
| `pgvector`/assessment/progress tables deferred to later slices | PASS | Not exported; scope test enforces absence of later-slice exports. |
| Approved naming (`class_members`, not `class_enrollments`) | PASS (pending decision record) | Code follows ERD/data-dictionary/constraints naming. |
| Native PostgreSQL enums per `DATA-DICTIONARY.md` §1 | PASS (pending decision record) | Six `pgEnum` types match dictionary values; remaining five enums correctly deferred to `C01-03B/C`. |

**Architecture conclusion**: Schema organization and module boundaries match the approved architecture. The only architecture-governance concern is that `DEC-M01-01`/`DEC-M01-04` remain marked open in `RISKS-AND-BLOCKERS.md` while the implementation relies on their recommended options (see `FND-C01-03-01`).

## 3. Database Integrity Review

| Area | Finding |
| :--- | :--- |
| Primary keys | All 11 tables use `uuid` PK with `defaultRandom()` (`gen_random_uuid()` in generated DDL). Verified by `test/schema.test.mjs`. |
| Foreign keys | 16 FKs present. Approved actions verified: `sessions.user_id` CASCADE, `classes.teacher_id` RESTRICT, `class_codes.class_id` CASCADE, `class_members.class_id` CASCADE, `learning_materials.module_id` CASCADE; others NO ACTION per approved constraints. |
| Unique constraints | `users.email`, `sessions.token`, `subjects.code`, `class_codes.code`, `simulations.code`; composite uniques `class_members(class_id, student_id)` and `learning_objectives(subject_id, code)`. No unapproved unique constraints. |
| Check constraints | `class_codes_usage_check`: `used_count >= 0 AND (max_uses IS NULL OR used_count <= max_uses)` matches `DATABASE-CONSTRAINTS.md`. |
| Indexes | `idx_sessions_user_id`, `idx_sessions_expires_at`, `idx_class_codes_active_code` partial `WHERE is_active = true`, `idx_class_members_student`, `idx_class_members_class`, `idx_modules_subject_status` all present with approved columns. |
| Column types/nullability/defaults | Match `DATA-DICTIONARY.md` verbatim for all 11 tables; JSONB defaults emit `'{}'::jsonb`; timestamps use `timestamptz` defaults `now()`. `drizzle-kit export` SQL confirms. |
| Live enforcement | **NOT VERIFIED / BLOCKED** — no isolated Neon credentials (`BLK-M01-03`); no DB introspection or runtime constraint tests were executed. |

No schema-definition defects found against the approved data dictionary/constraints/indexing documents at Drizzle metadata or generated-DDL level.

## 4. Security Review

- No hardcoded credentials or secrets in schema/tests; `.env.example` remains placeholders-only and `.env` absent.
- No sensitive columns are added beyond approved definitions. `users.password_hash` is modeled as required per approved dictionary; this slice does not introduce query/API paths that could leak it.
- No `question_options.is_correct`, `student_answers`, or assessment runtime is introduced here; answer-key tables remain correctly deferred to `C01-03B`.
- Class/student boundaries are modeled as approved: `classes.teacher_id` ownership FK (RESTRICT), `class_members` active membership rows, `class_members.class_id` CASCADE. No cross-class data access path is added by this slice.
- Database design relies on server-side RBAC/joins for isolation; no database RLS exists in approved design. Not a defect, but downstream API guards remain mandatory.
- `class_members.student_id` is not DB-constrained to a `student`-role user; approved schema does not define such a check. Informational downstream RBAC dependency.

## 5. Code Quality Review

- Strict TypeScript passes (`pnpm typecheck`).
- Drizzle conventions are consistent: camelCase TS identifiers, snake_case DB columns, explicit table/constraint/index names, modular barrel exports.
- No duplicate definitions or dead exports in `src/db/schema/`.
- Explicit `.ts` import extensions align with `allowImportingTsExtensions` and Node native type-stripping tests.
- Minor test-coverage gap: `test/schema.test.mjs` asserts exact column names and selected defaults/nullability, but does not assert every column's SQL type/length or every default across all 11 tables (see `FND-C01-03-04`).
- `updated_at` columns are not automatically maintained by the schema (no trigger/modifier); approved dictionary only requires default `now()`. Informational application responsibility.

## 6. Documentation and Testing Review

- `C01-03A-IMPLEMENTATION-REPORT.md` and `C01-03A-TEST-REPORT.md` accurately state static validation PASS, live DB `BLOCKED`, no migrations generated/applied, and approval pending.
- `PROGRESS.md` records `C01-03A` as `PARTIAL — awaiting approval`; `C01-03B/C`, `C01-04`, `C01-05` not started.
- `test/test_C01-03.md` documents all 9 test cases; current path is referenced in both reports (previously `test/test_C01-03A.md`).
- Discrepancy: implementation report records the enum and `class_members` naming decisions, but `RISKS-AND-BLOCKERS.md` still lists `DEC-M01-01` and `DEC-M01-04` as unresolved/open with no human approval record. `CHAPTER-MAP.md` lists `DEC-M01-01` as a dependency gate for `C01-03A`.
- `pnpm db:check` (`drizzle-kit check`) validates migration journal consistency only; with an empty migration set it does not prove schema correctness. Schema correctness evidence is the metadata test suite and generated DDL inspection, not `db:check`.
- Current working tree includes user-owned changes (`test/test_C01-02.md` and `test/test_C01-03A.md` deleted; `test/test_C01-03.md`, `test/test_C01-04.md`, `build/build C01-03.md`, `build/build C01-04.md` untracked). These were preserved.

## 7. Findings

### `FND-C01-03-01` — HIGH — Required schema decision approvals are not recorded

- **Affected files**: `docs/10-tasks/milestones/M01/RISKS-AND-BLOCKERS.md:9,12`; `docs/10-tasks/milestones/M01/TASK-BREAKDOWN.md:16,18,53,56`; `src/db/schema/enums.ts`; `src/db/schema/classroom.ts:60-82`.
- **Description**: `DEC-M01-01` (PostgreSQL enum representation) and `DEC-M01-04` (`class_members` naming/auth alignment) are still listed as open decisions with no recorded human disposition. The implementation uses native `pgEnum` and `class_members` per the approved data dictionary and the stated recommendations, and the implementation report documents those choices, but the authoritative registers were not updated/approved.
- **Risk**: `T-C01-03A-01` explicitly requires resolving and recording `DEC-M01-01` before status fields are created; `C01-04` migration generation is gated on resolved schema decisions. Unapproved decisions could force rework of enum types/table names after downstream slices depend on them.
- **Recommended fix**: Record explicit human approval for option A (`pgEnum`) for `DEC-M01-01` and for `class_members` naming for `DEC-M01-04` (or direct otherwise). Update the decision register/status accordingly. No schema redesign is indicated if option A/`class_members` are confirmed.

### `FND-C01-03-02` — HIGH — Live database acceptance criterion remains unverified

- **Affected files**: `docs/10-tasks/milestones/M01/C01-03A-TEST-REPORT.md:17,80`; `docs/10-tasks/milestones/M01/RISKS-AND-BLOCKERS.md:22`.
- **Description**: `TC-C01-03A-06` and M01 acceptance criterion requiring FK/unique/check/index/class-isolation enforcement on an isolated test DB are `BLOCKED` by `BLK-M01-03`. Generated DDL and Drizzle metadata were reviewed, but actual PostgreSQL acceptance/behavior was not exercised.
- **Risk**: Subtle Drizzle-Kit generation/SQL issues (enum ordering, check expression, partial index predicate, constraint names, pgvector behavior for later slices) can differ from metadata until applied to a real PostgreSQL/Neon branch.
- **Recommended fix**: Provide isolated dev/test Neon credentials and run the blocked runtime constraint/index/isolation tests and schema introspection before treating `C01-03A` as fully accepted. Keep `BLOCKED` status honest until then.

### `FND-C01-03-03` — MEDIUM — Monolithic `C01-03` review target does not match approved chapter split

- **Affected files**: `docs/10-tasks/milestones/M01/CHAPTER-MAP.md:43-107`; `build/build C01-03.md`.
- **Description**: The review prompt targets monolithic `C01-03 — Database Schema Implementation`, but approved `CHAPTER-MAP.md` defines `C01-03A`, `C01-03B`, and `C01-03C`. Only `C01-03A` is implemented; `C01-03B` (assessment/AI/RAG) and `C01-03C` (progress/governance) are not started.
- **Risk**: Treating this review as approval of all of `C01-03` could allow migration work to start with an incomplete schema.
- **Recommended fix**: Treat this review as `C01-03A` scope only. Advance `C01-03B` and `C01-03C` under separate approved Build sessions before `C01-04`.

### `FND-C01-03-04` — LOW — Metadata tests do not assert all column types/lengths/defaults

- **Affected file**: `test/schema.test.mjs:90-258`.
- **Description**: Tests assert exact column names, PK type/default, and selected defaults/nullability. They do not assert every column's `getSQLType()` (e.g., `varchar(120)` vs `text`, `timestamp with time zone`, enum types, `jsonb`) or all default values across all 11 tables.
- **Risk**: A future accidental type/length/default drift could pass the current metadata suite while violating `DATA-DICTIONARY.md`.
- **Recommended fix**: Add table-driven assertions for each column's SQL type (including varchar lengths), nullability, and default. Keep the suite DB-free.

### `FND-C01-03-05` — LOW — Stale naming references in approved docs remain unresolved

- **Affected files**: `docs/02-architecture/MODULE-MAP.md:9-10`; `docs/02-architecture/DATA-FLOW.md:25`; `docs/10-tasks/milestones/M01/C01-03A-IMPLEMENTATION-REPORT.md:44`.
- **Description**: `MODULE-MAP.md` still names `class_enrollments`, `modules`, `materials`, `simulation_runs`, `tutor_conversations`, etc. `class_members` is implemented correctly per ERD/data dictionary, but the module-map mismatch documented in `DEC-M01-04` remains.
- **Risk**: Future module implementations may follow stale module-map names and target non-existent tables.
- **Recommended fix**: With authorization, reconcile `MODULE-MAP.md`/`DATA-FLOW.md` to approved schema names as part of closing `DEC-M01-04`. Do not silently edit approved docs during review.

### `FND-C01-03-06` — INFORMATIONAL — `pnpm db:check` is not schema-proof evidence

- **Affected files**: `docs/10-tasks/milestones/M01/C01-03A-TEST-REPORT.md:21,52-58`; `src/db/migrations/meta/_journal.json`.
- **Description**: `drizzle-kit check` succeeded with only an empty migration journal; it verifies migration metadata consistency, not that generated DDL matches all constraints/types.
- **Risk**: Over-reading this result could replace actual migration/introspection testing in `C01-04`.
- **Recommended fix**: In `C01-04`, rely on reviewed generated SQL + application on isolated branch + database introspection. Keep `db:check` as a supporting check.

### `FND-C01-03-07` — INFORMATIONAL — `updated_at` has no automatic updater

- **Affected files**: `src/db/schema/identity.ts:22`; `src/db/schema/curriculum.ts:75`.
- **Description**: `users.updated_at` and `learning_modules.updated_at` default to `now()` but have no trigger or ORM `$onUpdate`.
- **Risk**: Updates that omit `updated_at` will leave timestamps stale; approved dictionary does not specify auto-update behavior, so this is a downstream service responsibility.
- **Recommended fix**: Document/implement in later application service layer or approved migration if school requires automatic timestamps. Not a block for this schema slice.

## 8. Recommended Remediation

1. Obtain and record explicit human disposition of `DEC-M01-01` (native `pgEnum`) and `DEC-M01-04` (`class_members` naming; reconcile stale docs with authorization), updating `RISKS-AND-BLOCKERS.md` and `TASK-BREAKDOWN.md` gates. No source change required if the recommended options are confirmed.
2. Provide isolated dev/test Neon credentials and execute the `BLOCKED` live DB tests (`TC-C01-03A-06` / `T-M01-07`–`T-M01-10`) plus schema introspection. Update test report with evidence.
3. Keep `C01-03A` status `PARTIAL — awaiting approval` until both steps are done and a human approves the chapter.
4. Add type/length/default metadata assertions to `test/schema.test.mjs` (optional low-priority hardening before or during next schema work).
5. Do not start `C01-03B`, `C01-03C`, or `C01-04` until `C01-03A` is approved; do not treat this review as approval of monolithic `C01-03`.

## 9. Verification Performed

| Check | Command / Method | Result |
| :--- | :--- | :--- |
| Strict TypeScript | `node "C:/Program Files/nodejs/node_modules/corepack/dist/pnpm.js" typecheck` | **PASS** — exit 0 |
| Env + schema metadata tests | `node "C:/Program Files/nodejs/node_modules/corepack/dist/pnpm.js" test` | **PASS** — 13/13 (5 env + 8 schema) |
| Drizzle migration metadata check | `node "C:/Program Files/nodejs/node_modules/corepack/dist/pnpm.js" db:check` | **PASS** — `Everything's fine`; not a live DB/schema-generation proof |
| Generated DDL inspection | `drizzle-kit export --dialect postgresql --schema ./src/db/schema/index.ts` | Reviewed output; DDL matches approved columns, types, FKs, uniques, check, indexes |
| Live database enforcement | Isolated Neon branch required | **BLOCKED** — no isolated credentials (`BLK-M01-03`); not attempted |
| Migration generation/application | Out of scope for `C01-03A` | **NOT RUN** — belongs to `C01-04` |

No source code, tests, migrations, or approved documents were modified during this review. Only this review report was created.

## 10. Final Verdict & Next Gate

**Verdict**: **CHANGES REQUIRED** — no schema definition defects were found against the approved data dictionary/constraints/indexing documents, but the chapter cannot be accepted yet because required decision approvals (`DEC-M01-01`, `DEC-M01-04`) are not recorded and the live database constraint/index/isolation criterion is `BLOCKED`.

**May `C01-03` proceed to `C01-04`?** **No.** `C01-03B` and `C01-03C` are not implemented, `BLK-M01-03` remains open, and `C01-03A` human approval is pending. First close the findings above, obtain approval for `C01-03A`, then execute `C01-03B` and `C01-03C` as separate approved chapters. `C01-04` starts only after all three schema slices are approved and a test database is available.

## 11. Post-Review Human Disposition (2026-12-25)

Human owner decision recorded after this review; the original verdict and findings above are preserved unchanged.

| Item | Disposition | Authoritative record |
| :--- | :--- | :--- |
| `FND-C01-03-01` (HIGH) — `DEC-M01-01`/`DEC-M01-04` approvals not recorded | **RESOLVED** — human approved option A (`pgEnum`) and `class_members` naming | `RISKS-AND-BLOCKERS.md` §5; `DEPENDENCY-MAP.md` §3 |
| `FND-C01-03-02` (HIGH) — live DB enforcement unverified | **OPEN** — `BLOCKED` by `BLK-M01-03` (no isolated Neon credentials); no waiver | `RISKS-AND-BLOCKERS.md` §5; `C01-03A-TEST-REPORT.md` `TC-C01-03A-06` |
| `FND-C01-03-03` (MEDIUM) — monolithic review scope | **ACCEPTED** — review treated as `C01-03A` scope only; `C01-03B`/`C01-03C` not started | `RISKS-AND-BLOCKERS.md` §5 |
| `FND-C01-03-04` (LOW) — incomplete type/default assertions | **OPEN** — deferred | — |
| `FND-C01-03-05` (LOW) — stale `MODULE-MAP.md`/`DATA-FLOW.md` names | **OPEN** — approved docs not edited | `RISKS-AND-BLOCKERS.md` §5 |
| `FND-C01-03-06`, `FND-C01-03-07` (INFO) | **ACKNOWLEDGED** | — |

**Updated verdict**: **APPROVED WITH KNOWN BLOCKER** — `C01-03A` human-approved as-is (2026-12-25). One HIGH finding (`FND-C01-03-02`, live DB verification) remains open and is controlled by `BLK-M01-03`. **`C01-04` is still not authorized**: `C01-03B` and `C01-03C` are not implemented/approved, `BLK-M01-03` is open, and `DEC-M01-02`–`DEC-M01-05` remain open.
