# C01-01 Test Plan — Neon PostgreSQL Foundation

## Test Objectives

1. Validate database environment parsing for missing, malformed, wrong-protocol, missing-`sslmode`, and valid placeholder values.
2. Confirm validation errors never echo credentials or full connection strings.
3. Confirm `.env.example` contains placeholders only and `.env` remains ignored.
4. Confirm connection/branch/recovery strategy documentation exists and does not authorize production resources.
5. Check whether database connectivity can be executed in the current environment.

## Required Tests

| Test ID | Test | Procedure | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-C01-01-01` | Environment validation | Import `parseDatabaseEnv`; test missing env, invalid URL, wrong protocol, missing `sslmode=require`, and valid `.env.example` placeholders. | Invalid inputs fail fast with field-specific messages; valid placeholders succeed. |
| `TC-C01-01-02` | Secret exposure guard | Inspect `.env.example`, `.gitignore`, `src/lib/env.ts`, and validation errors for real secrets or echoed credentials. | No real secrets; placeholders only; `.env` ignored; errors omit credentials. |
| `TC-C01-01-03` | Connection strategy review | Inspect `C01-01-CONNECTION-STRATEGY.md` for pooled/direct separation, isolated branches, PITR/forward-fix, and no-production boundary. | Strategy documented and consistent with approved environment/migration docs. |
| `TC-C01-01-04` | Database connectivity | Check for `DATABASE_URL`/`DIRECT_DATABASE_URL` and approved driver availability; attempt connectivity only when isolated credentials exist. | `PASS` only with isolated test connection; otherwise `BLOCKED` with reason. |

## Rules

- Never run tests against production or staging data.
- Never print connection strings or credentials.
- Do not fabricate test results; record actual status using `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, or `NOT RUN`.
