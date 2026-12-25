# Test Plan: `C01-02` — Drizzle ORM & Tooling Setup

- **Milestone**: `M01` — Database Foundation
- **Chapter**: `C01-02`
- **Status**: Executed — **PARTIAL** (connectivity `BLOCKED`; see `C01-02-TEST-REPORT.md`)

## 1. Scope

Validate the minimal strict TypeScript, Drizzle ORM, Drizzle Kit, and Neon serverless client foundation. Do not create schema tables, migrations, seed data, or production resources.

## 2. Required Tests

| Test ID | Objective | Procedure | Expected Result | Status |
| :--- | :--- | :--- | :--- | :---: |
| `TC-C01-02-01` | Strict TypeScript check | Run `pnpm typecheck` (`tsc --noEmit`). | Zero TypeScript errors; strict mode enabled. | **PASS** |
| `TC-C01-02-02` | Drizzle configuration resolution | Run `pnpm db:check` with validated placeholder env; inspect `drizzle.config.ts` paths. | Config resolves `src/db/schema/index.ts`, `src/db/migrations`, and `DIRECT_DATABASE_URL`; no `drizzle-kit push` script. | **PASS** |
| `TC-C01-02-03` | Missing/invalid env failure | Run Drizzle config/CLI without env and with invalid env; inspect error output. | Fails fast with field/rule diagnostics; no credentials or connection strings echoed. | **PASS** |
| `TC-C01-02-04` | Connectivity smoke | Run approved connectivity check against an isolated dev/test Neon database using validated env. | Connection succeeds using approved Neon serverless driver; failures produce safe diagnostics. | **BLOCKED** |
| `TC-C01-02-05` | Schema barrel and no-migration boundary | Verify `src/db/schema/index.ts` has no tables and no migration files exist; run migration generation validation without executing migrations. | Empty schema barrel; no migration SQL created; no schema tables; `drizzle-kit` config valid. | **PASS** |
| `TC-C01-02-06` | Safety and scope guard | Verify package scripts contain no `drizzle-kit push`; no production resources or secrets; no C01-03 files. | Safety convention present; no push script; no out-of-scope files. | **PASS** |

## 3. Rules

- Report actual results only; do not fabricate connectivity evidence.
- If Neon credentials are unavailable, mark connectivity `BLOCKED` and continue with configuration/typecheck tests.
- Do not execute migrations or create production database resources.
