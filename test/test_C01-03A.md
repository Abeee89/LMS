# Test Plan: `C01-03A` — Identity, Classroom & Curriculum Schema

- **Milestone**: `M01` — Database Foundation
- **Chapter**: `C01-03A`
- **Status**: Executed — **PARTIAL** (schema metadata validation passed; live database enforcement `BLOCKED`; see `C01-03A-TEST-REPORT.md`)

## 1. Scope

Validate the approved Drizzle schema slice for `users`, `sessions`, `classes`, `class_codes`, `class_members`, `subjects`, `learning_objectives`, `learning_modules`, `learning_materials`, `simulations`, and `simulation_attempts`. Do not generate or apply migrations, seed data, or implement `C01-03B`, `C01-03C`, `C01-04`, `C01-05`, auth runtime, or application features.

## 2. Required Tests

| Test ID | Objective | Procedure | Expected Result | Status |
| :--- | :--- | :--- | :--- | :---: |
| `TC-C01-03A-01` | Schema/type validation | Run `pnpm typecheck`; inspect exported schema tables, columns, types, defaults, and nullability against `DATA-DICTIONARY.md`. | Zero TypeScript errors; all 11 tables and approved columns/defaults/nullability match. | **PASS** |
| `TC-C01-03A-02` | FK cascade/restrict metadata | Inspect Drizzle FK metadata for every C01-03A relationship. | Required `CASCADE`/`RESTRICT` actions and FK targets match `DATABASE-CONSTRAINTS.md`. | **PASS** |
| `TC-C01-03A-03` | Unique/check constraints metadata | Inspect unique constraints and the `class_codes` usage check SQL. | Approved unique constraints and `used_count`/`max_uses` check exist. | **PASS** |
| `TC-C01-03A-04` | Approved index existence | Inspect Drizzle index metadata and the partial-index predicate. | All approved C01-03A indexes and `idx_class_codes_active_code` partial predicate exist. | **PASS** |
| `TC-C01-03A-05` | Class-scoping join/isolation schema check | Verify class ownership/membership columns and FKs support class-scoped joins. | `classes.teacher_id`, `class_members.class_id`, and related FKs match approved definitions. | **PASS** |
| `TC-C01-03A-06` | Runtime database constraint enforcement | Apply schema to an isolated dev/test Neon branch and exercise FK/unique/check/index/class-isolation behavior. | Constraints/indexes enforced at runtime; no production resource touched. | **BLOCKED** |
| `TC-C01-03A-07` | Scope, secret, and migration guard | Check exported schema surface, migration directory, and environment files. | No `accounts`/`verifications` or later-slice tables; no new migration SQL; no `.env` secrets. | **PASS** |
| `TC-C01-03A-08` | Migration generation/application | Run `pnpm db:generate` / `pnpm db:migrate`. | Out of scope for C01-03A; belongs to `C01-04`. | **NOT RUN** |
| `TC-C01-03A-09` | Linting | Run configured lint script. | No lint script/configuration exists in the current tooling baseline. | **NOT RUN** |

## 3. Rules

- Report actual results only; do not fabricate database enforcement evidence.
- If isolated Neon credentials are unavailable, mark live database tests `BLOCKED` and continue with schema metadata tests.
- Do not generate or apply migrations in this chapter; migration work belongs to `C01-04`.
- Do not implement `C01-03B`, `C01-03C`, or later chapters.
