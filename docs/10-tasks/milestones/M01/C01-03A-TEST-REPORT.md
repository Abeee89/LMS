# Chapter C01-03A Test & Validation Report

- **Milestone**: `M01` — Database Foundation
- **Chapter**: `C01-03A` — Identity, Classroom & Curriculum Schema
- **Test Date**: 2026-12-25
- **Final Status**: **`PARTIAL`** — schema/type/metadata validation passed; live database constraint enforcement is `BLOCKED` without isolated Neon credentials; no migration was generated or executed; human approval recorded 2026-12-25.
- **Test Plan**: `test/test_C01-03.md` (current C01-03A test plan; content identical to the former `test/test_C01-03A.md`)

## 1. Test Execution Summary

| Test ID | Objective | Expected Result | Actual Result | Status | Evidence |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `TC-C01-03A-01` | Schema/type validation | `pnpm typecheck` reports zero errors; 11 tables and approved columns/defaults/nullability match `DATA-DICTIONARY.md`. | `tsc --noEmit` exited 0; `test/schema.test.mjs` verified all 11 tables, column lists, defaults, and nullability. | **PASS** | `pnpm typecheck`; `pnpm test` |
| `TC-C01-03A-02` | FK cascade/restrict metadata | Approved FK targets and delete actions match `DATABASE-CONSTRAINTS.md`. | Metadata test verified all 16 C01-03A foreign keys, including `sessions.user_id` CASCADE, `classes.teacher_id` RESTRICT, `class_codes.class_id` CASCADE, `class_members.class_id` CASCADE, and `learning_materials.module_id` CASCADE. | **PASS** | `pnpm test` |
| `TC-C01-03A-03` | Unique/check constraints metadata | Approved unique constraints and `class_codes` usage check exist. | Metadata test verified single-column uniques, composite uniques, and compiled check SQL containing `used_count >= 0`, `max_uses IS NULL`, and `used_count <= max_uses`. | **PASS** | `pnpm test` |
| `TC-C01-03A-04` | Approved index existence | Approved C01-03A indexes and partial active-code index exist. | Metadata test verified `idx_sessions_user_id`, `idx_sessions_expires_at`, `idx_class_codes_active_code` with `is_active = true`, `idx_class_members_student`, `idx_class_members_class`, and `idx_modules_subject_status`. | **PASS** | `pnpm test` |
| `TC-C01-03A-05` | Class-scoping join/isolation schema check | Class ownership/membership columns and FKs support class-scoped joins. | Metadata test verified `classes.teacher_id` RESTRICT FK and `class_members.class_id` CASCADE FK plus required ownership/membership columns. Live class-isolation query verification was not possible without a database. | **PASS** (schema metadata) | `pnpm test` |
| `TC-C01-03A-06` | Runtime database constraint enforcement | Apply schema on an isolated dev/test Neon branch and exercise FK/unique/check/index/class-isolation behavior. | No isolated Neon credentials are available (`BLK-M01-03`); migration generation/application is also out of scope for C01-03A. No live database test was attempted. | **BLOCKED** | No real `DATABASE_URL` / `DIRECT_DATABASE_URL`; `BLK-M01-03` |
| `TC-C01-03A-07` | Scope, secret, and migration guard | No `accounts`/`verifications` or later-slice tables; no new migration SQL; no `.env` secrets. | Schema exports exactly the 11 C01-03A tables and 6 enums; `src/db/migrations` still contains only `meta/_journal.json`; `.env` is absent and `.env.example` contains placeholders only. | **PASS** | `pnpm test`; directory/static checks |
| `TC-C01-03A-08` | Migration generation/application | Migration generation/application is out of scope for C01-03A. | Not run intentionally; belongs to `C01-04`. No migration SQL generated or executed. | **NOT RUN** | Scope boundary |
| `TC-C01-03A-09` | Linting | Run configured lint script. | No lint script or lint configuration exists in the current tooling baseline. | **NOT RUN** | `package.json` has no `lint` script |
| — | Drizzle schema consistency check | `pnpm db:check` reports no schema/config error. | `drizzle-kit check` reported `Everything's fine 🐶🔥`; exit 0. | **PASS** | `pnpm db:check` |

## 2. Observed Evidence (Commands / Output)

```text
=== TYPECHECK ===
$ pnpm typecheck
$ tsc --noEmit
exit=0

=== SCHEMA + ENV TESTS ===
$ pnpm test
$ node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs
✔ parseDatabaseEnv accepts validated runtime and migration URLs
✔ parseDatabaseEnv rejects duplicate sslmode values
✔ parseDatabaseEnv errors do not disclose credentials
✔ runtime parser requires only DATABASE_URL
✔ migration parser requires only DIRECT_DATABASE_URL
✔ C01-03A exports only approved schema surfaces
✔ C01-03A enums match approved data dictionary values
✔ C01-03A tables expose approved column names
✔ C01-03A approved defaults and nullability match the data dictionary
✔ C01-03A approved unique constraints exist
✔ C01-03A approved foreign keys and delete actions exist
✔ C01-03A class code usage check and approved indexes exist
✔ C01-03A schema supports class-scoped ownership joins
ℹ tests 13
ℹ pass 13
ℹ fail 0
exit=0

=== DRIZZLE CHECK ===
$ pnpm db:check
$ drizzle-kit check
No config path provided, using default 'drizzle.config.ts'
Reading config file 'D:\Skripsi\V3\drizzle.config.ts'
Everything's fine 🐶🔥
exit=0

=== SCOPE / SECRET / MIGRATION GUARD ===
schema files: classroom.ts, curriculum.ts, enums.ts, identity.ts, index.ts, simulation.ts
migration files: src/db/migrations/meta/_journal.json only
env files: .env.example only
package scripts: typecheck, test, db:generate, db:migrate, db:check (no drizzle-kit push)

=== LIVE DATABASE ENFORCEMENT ===
BLOCKED: no isolated Neon credentials; no migration generated or applied.
```

## 3. Defect Resolution Summary

| Defect ID | Description | Resolution | Status |
| :--- | :--- | :--- | :---: |
| — | No schema metadata/type defects remain after validation. | Fixed test harness table-name keying and explicit `.ts` import resolution before final run. | **RESOLVED** |
| `BLK-M01-03` | Live database constraint/index/class-isolation verification cannot run without isolated Neon credentials. | Recorded as `BLOCKED`; no connection fabricated; no production resource created. | **OPEN** |

## 4. Acceptance Criteria Status (`C01-03A`)

1. Approved identity/classroom/curriculum/simulation tables match ERD/data dictionary/constraints — **PASS** (static Drizzle metadata; live DB introspection `BLOCKED`).
2. Approved FK/unique/check/index rules are enforced and verified on isolated test DB — **PARTIAL / BLOCKED**: metadata verified; live DB enforcement `BLOCKED` by `BLK-M01-03`.
3. `accounts`/`verifications` are not invented; enum and `class_members` naming decisions are recorded — **PASS** (implementation follows `pgEnum` from `DATA-DICTIONARY.md` and approved `class_members` naming; human approval recorded 2026-12-25 in `RISKS-AND-BLOCKERS.md` §5).
4. Schema exports cleanly and typechecks — **PASS**.
5. Human approval of C01-03A — **APPROVED 2026-12-25** (live DB enforcement still `BLOCKED` by `BLK-M01-03`).

## 5. Gate Status

`C01-03A` implementation and static schema validation are complete and the chapter is human-approved (2026-12-25). `TC-C01-03A-06` remains **BLOCKED** by missing isolated Neon credentials (`BLK-M01-03`) and is recorded as a known limitation. `C01-03B`, `C01-03C`, `C01-04`, and `C01-05` remain not approved and not started.
