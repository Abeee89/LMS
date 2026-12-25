# Chapter Implementation Report: `C01-03A` — Identity, Classroom & Curriculum Schema

- **Milestone**: `M01` — Database Foundation
- **Chapter**: `C01-03A`
- **Date**: 2026-12-25
- **Status**: **Approved — human approval recorded 2026-12-25; live database enforcement `BLOCKED` (`BLK-M01-03`)**

## 1. Summary

Implemented the approved C01-03A Drizzle schema slice for identity, classroom, curriculum, and simulation domains under `src/db/schema/`. The slice contains 11 tables and 6 PostgreSQL enums, with approved primary keys, defaults, nullability, foreign keys, unique constraints, check constraint, indexes, and schema exports. No migration SQL was generated or executed; no `C01-03B`/`C01-03C` tables, `accounts`/`verifications`, auth runtime, seed data, or application features were added.

## 2. Tasks Completed

- `T-C01-03A-01` — Applied approved enum representation: native PostgreSQL `pgEnum` types for the six C01-03A enums from `DATA-DICTIONARY.md` §1; recorded decision in this report.
- `T-C01-03A-02` — Implemented `users` and `sessions` in `src/db/schema/identity.ts`; did not create `accounts` or `verifications`.
- `T-C01-03A-03` — Implemented `classes`, `class_codes`, and `class_members` in `src/db/schema/classroom.ts` using approved `class_members` naming and constraints.
- `T-C01-03A-04` — Implemented `subjects`, `learning_objectives`, `learning_modules`, `learning_materials`, `simulations`, and `simulation_attempts` in `src/db/schema/curriculum.ts` and `src/db/schema/simulation.ts`.
- `T-C01-03A-05` — Exported schema modules from `src/db/schema/index.ts`; added and executed schema metadata tests. Live database FK/unique/check/index/class-isolation tests remain `BLOCKED` without isolated Neon credentials (`BLK-M01-03`).

## 3. Files Created

- `src/db/schema/enums.ts` — approved C01-03A PostgreSQL enums.
- `src/db/schema/identity.ts` — `users` and `sessions` tables.
- `src/db/schema/classroom.ts` — `classes`, `class_codes`, and `class_members` tables.
- `src/db/schema/curriculum.ts` — `subjects`, `learning_objectives`, `learning_modules`, and `learning_materials` tables.
- `src/db/schema/simulation.ts` — `simulations` and `simulation_attempts` tables.
- `test/schema.test.mjs` — Drizzle schema metadata regression tests (no database connection).
- `test/test_C01-03.md` — C01-03A test plan (current path; formerly `test/test_C01-03A.md`).
- `docs/10-tasks/milestones/M01/C01-03A-IMPLEMENTATION-REPORT.md` — this report.
- `docs/10-tasks/milestones/M01/C01-03A-TEST-REPORT.md` — C01-03A test report.

## 4. Files Modified

- `src/db/schema/index.ts` — exports the C01-03A schema modules.
- `package.json` — `test` script now runs both `test/env.test.mjs` and `test/schema.test.mjs`.
- `tsconfig.json` — enabled `allowImportingTsExtensions` so Node's native TypeScript test runner can load schema modules with explicit `.ts` imports; `noEmit` remains enabled and `pnpm typecheck` passes.
- `docs/10-tasks/PROGRESS.md` — updated M01/C01-03A status and approval/blocker notes.
- `docs/10-tasks/IMPLEMENTATION-LOG.md` — appended C01-03A Build/test entry.

## 5. Implementation Details

- **Tables implemented**: `users`, `sessions`, `classes`, `class_codes`, `class_members`, `subjects`, `learning_objectives`, `learning_modules`, `learning_materials`, `simulations`, `simulation_attempts`.
- **Enum decision (`DEC-M01-01`)**: Native PostgreSQL enums via `pgEnum` for `user_role`, `user_status`, `class_member_status`, `publish_status`, `validation_status`, and `material_type`, matching `docs/03-data/DATA-DICTIONARY.md` §1 and the recommended option in `RISKS-AND-BLOCKERS.md`.
- **Naming decision (`DEC-M01-04`)**: Used approved `class_members` table naming from the ERD/data dictionary/constraints. Did not create `accounts` or `verifications`; their definitions remain unresolved under `DEC-M01-02`.
- **Approved constraints/indexes**:
  - Unique: `users.email`, `sessions.token`, `subjects.code`, `class_codes.code`, `class_members(class_id, student_id)`, `learning_objectives(subject_id, code)`, `simulations.code`.
  - FK actions: `sessions.user_id → users.id CASCADE`; `classes.teacher_id → users.id RESTRICT`; `class_codes.class_id → classes.id CASCADE`; `class_members.class_id → classes.id CASCADE`; `learning_materials.module_id → learning_modules.id CASCADE`; all other approved FKs use default `NO ACTION`.
  - Check: `class_codes` `used_count >= 0 AND (max_uses IS NULL OR used_count <= max_uses)`.
  - Indexes: `idx_sessions_user_id`, `idx_sessions_expires_at`, `idx_class_codes_active_code (code) WHERE is_active = true`, `idx_class_members_student`, `idx_class_members_class`, `idx_modules_subject_status`.
- **Scope boundaries**: No `C01-03B`/`C01-03C` tables, no migration SQL, no seed data, no auth runtime/UI/API code, and no production database resources.
- **Verification**: `test/schema.test.mjs` uses Drizzle `getTableConfig` and `PgDialect` to validate schema metadata without connecting to PostgreSQL. Live database enforcement tests remain blocked by `BLK-M01-03`.

## 6. Tests Executed

| Check | Command / Method | Result |
| :--- | :--- | :---: |
| TypeScript strict check | `pnpm typecheck` (`tsc --noEmit`) | **PASS** |
| Env + schema regression tests | `pnpm test` (`node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs`) | **PASS** — 13/13 (5 env + 8 schema) |
| Drizzle schema consistency check | `pnpm db:check` (`drizzle-kit check`) | **PASS** — `Everything's fine` |
| Live DB FK/unique/check/index/class-isolation tests | Isolated Neon branch execution | **BLOCKED** — no isolated credentials (`BLK-M01-03`) |
| Migration generation/application | `pnpm db:generate` / `pnpm db:migrate` | **NOT RUN** — belongs to `C01-04`; no migration executed |
| Linting | Configured lint script | **NOT RUN** — no lint script/configuration exists |

## 7. Known Issues

- `BLK-M01-03`: Live database constraint/index/class-isolation verification remains **BLOCKED**; no isolated Neon dev/test credentials are available. No connection was fabricated.
- `BLK-M01-01`: M00 remains `PARTIAL` with closure withheld per existing records; no separate waiver text is recorded here.
- `DEC-M01-02`: Undefined `accounts`/`verifications` and later-slice tables remain excluded; no definitions were invented.
- `DEC-M01-03` and `DEC-M01-05` remain open in existing planning records; implementation follows the authorized M01 plan and existing `pnpm` baseline.
- No lint configuration exists; `TC-C01-03A-09` is `NOT RUN`.

## 8. Documentation Updated

- `docs/10-tasks/PROGRESS.md` — M01/C01-01/C01-02 approval state and C01-03A implementation/test/blocker status.
- `docs/10-tasks/IMPLEMENTATION-LOG.md` — appended C01-03A Build/test entry.
- `test/test_C01-03.md` — C01-03A test plan and execution statuses (current path).
- `docs/10-tasks/milestones/M01/C01-03A-TEST-REPORT.md` — executed test evidence and acceptance status.
- `docs/10-tasks/milestones/M01/C01-03A-IMPLEMENTATION-REPORT.md` — this report.

## 9. Deviations from Approved Planning

- Added `allowImportingTsExtensions` to `tsconfig.json` and updated `package.json`'s `test` script to include `test/schema.test.mjs`. This is test/tooling plumbing required to run schema metadata tests with Node's native TypeScript runner; `noEmit` remains enabled and `pnpm typecheck`/`pnpm db:check` pass.
- The check constraint name `class_codes_usage_check` is descriptive; the approved constraint expression matches `DATABASE-CONSTRAINTS.md`.
- No schema table/column/enum/constraint/index deviations from approved `docs/03-data/` definitions were introduced. No migration was generated or executed.

## 10. Acceptance Criteria Status

- [x] Approved identity/classroom/curriculum/simulation tables match ERD/data dictionary/constraints — **PASS** (static schema metadata; live introspection `BLOCKED`).
- [ ] Approved FK/unique/check/index rules are enforced and verified on isolated test DB — **PARTIAL / BLOCKED**: metadata verified; live DB enforcement blocked by `BLK-M01-03`.
- [x] `accounts`/`verifications` are not invented; enum and `class_members` naming decisions are recorded — **PASS** (see §5).
- [x] Schema exports cleanly and typechecks — **PASS**.
- [x] Human approval of C01-03A — **APPROVED 2026-12-25** (approved as-is: native `pgEnum` per `DEC-M01-01`, `class_members` per `DEC-M01-04`).

## 11. Remaining Tasks / Next Gate

Human approval of `C01-03A` recorded 2026-12-25. Still open: isolated Neon dev/test credentials to unblock live database constraint/index/class-isolation verification (`BLK-M01-03`). `C01-03B`, `C01-03C`, `C01-04`, and `C01-05` remain not approved and not started.
