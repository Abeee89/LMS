# Combined Code Review: `C01-01` + `C01-02`

- **Milestone**: `M01` — Database Foundation
- **Chapters reviewed**: `C01-01` Neon PostgreSQL Foundation; `C01-02` Drizzle ORM & Tooling Setup
- **Review date**: 2026-12-25
- **Reviewer role**: Senior Database Architect / Senior Software Engineer / Security Reviewer
- **Repository baseline**: branch `main`, HEAD `5040d87`, clean worktree
- **Overall result**: **Changes requested at initial review; requested changes implemented after human approval — see §6**

## 1. Review Scope

Reviewed:

- `AGENTS.md`, approved SDD, `TECH-STACK.md`, `PROJECT-STRUCTURE.md`, `ADR-002`, and approved database/migration/environment specifications.
- M01 planning documents (`IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `TEST-PLAN.md`, `ACCEPTANCE-CRITERIA.md`, `RISKS-AND-BLOCKERS.md`).
- C01-01/C01-02 implementation reports, test reports, and combined summaries.
- Actual implementation files: `.env.example`, `src/lib/env.ts`, `src/db/index.ts`, `src/db/schema/index.ts`, `src/db/migrations/meta/_journal.json`, `drizzle.config.ts`, `package.json`, `tsconfig.json`, `pnpm-workspace.yaml`, `test/test_C01-02.md`.
- Git diff `0886396..HEAD` and repository working tree.

Validation baseline rechecked during review:

- `pnpm typecheck` (`tsc --noEmit`) — **PASS**.
- `pnpm db:check` with placeholder env — **PASS** (`Everything's fine`).
- Duplicate-`sslmode` probe — **ACCEPTED** by `parseDatabaseEnv()` (finding `CR-01`).
- Worktree status — clean.

## 2. Findings Summary

| ID | Severity | Area | Affected file(s) | Summary |
| :--- | :---: | :--- | :--- | :--- |
| `CR-01` | **HIGH** | Security / Configuration | `src/lib/env.ts` | Duplicate `sslmode` query parameters can bypass `sslmode=require` validation because the validator reads the first value while the installed Neon driver resolves the last value. |
| `CR-02` | **MEDIUM** | Security / Architecture | `src/db/index.ts`, `drizzle.config.ts` | Both runtime and migration consumers call the full `parseDatabaseEnv()`, unnecessarily requiring both secrets in each context and increasing credential exposure surface. |
| `CR-03` | **LOW** | Quality / Test coverage | `test/test_C01-02.md`, `package.json`, `src/lib/env.ts` | Security-sensitive env validation and Drizzle config behavior have no committed automated regression tests; lint/unit scripts are not configured. |
| `CR-04` | **LOW** | Security / Boundaries | `src/lib/env.ts`, `src/db/index.ts` | No explicit `server-only` runtime guard prevents accidental client-side import of database configuration/client modules. |
| `CR-05` | **LOW** | Tooling / Compatibility | `package.json` | `@types/node` targets Node 26 while the observed runtime is Node 24.13.1; no `engines` field pins the supported Node version. |
| `CR-06` | **LOW** | Documentation accuracy | `docs/10-tasks/milestones/M01/C01-01-CONNECTION-STRATEGY.md` | C01-01 strategy status/gate text still says C01-02 is pending/not configured, contradicting the implemented C01-02 baseline. |
| `CR-07` | **INFORMATIONAL** | Scope / Repository hygiene | `55b3541` commit contents | Prompt/scratch files (`build/build C01-01_C01-02 .md`, `plan_implementation_M01.md`, `test/test_C01-01_C01-02.md`) are tracked alongside implementation; confirm they are intentionally retained. |
| `CR-08` | **INFORMATIONAL** | Migration boundary | `src/db/migrations/meta/_journal.json` | Empty Drizzle Kit journal metadata is committed; no SQL migration exists. Harmless for C01-02, but it is a migration artifact to track before C01-03/C01-04. |

## 3. Detailed Findings

### `CR-01` — HIGH — Duplicate `sslmode` can bypass TLS requirement

- **Affected file**: `src/lib/env.ts` lines 49-54 (validation), 65-84 (parser).
- **Description**: Validation uses `parsed.searchParams.get("sslmode") !== "require"`. `URLSearchParams.get()` returns the first occurrence. The installed `@neondatabase/serverless` connection-string parser collapses duplicate query parameters to the last occurrence. A value such as `?sslmode=require&sslmode=disable` is accepted by `parseDatabaseEnv()`, while the driver can resolve `sslmode=disable`.
- **Risk**: The approved security contract requires `sslmode=require`. Ambiguous duplicate parameters can result in TLS being disabled despite validation passing. The defect affects both C01-01 env validation and C01-02 runtime/config consumers.
- **Recommended fix**: Reject duplicate `sslmode` parameters explicitly, for example by requiring `parsed.searchParams.getAll("sslmode").length === 1` and that the sole value is `require`. Add a regression test for `?sslmode=require&sslmode=disable`. Do not relax other connection security checks.

### `CR-02` — MEDIUM — Runtime and migration consumers require both database secrets

- **Affected files**: `src/db/index.ts` lines 4-10; `drizzle.config.ts` lines 3-13.
- **Description**: `src/db/index.ts` calls `parseDatabaseEnv()` even though it uses only `DATABASE_URL`; `drizzle.config.ts` calls the same parser even though it uses only `DIRECT_DATABASE_URL`. The parser requires both variables to be present and valid.
- **Risk**: The application runtime process must hold the direct migration credential, and migration tooling must hold the pooled runtime credential. This increases secret exposure surface and creates avoidable operational failures (for example, a migration job that only has `DIRECT_DATABASE_URL` cannot load Drizzle config).
- **Recommended fix**: Introduce separate validated selectors for runtime (`DATABASE_URL`) and migration (`DIRECT_DATABASE_URL`) use cases, or otherwise allow each consumer to validate only the variable it uses while preserving the full `parseDatabaseEnv()` contract where both are intentionally required. This touches the approved C01-01 env contract and requires human approval before changing.

### `CR-03` — LOW — Security validation lacks committed automated regression tests

- **Affected files**: `test/test_C01-02.md`, `package.json`, `src/lib/env.ts`.
- **Description**: C01-01/C01-02 validation evidence is recorded in Markdown reports and was executed through ephemeral harnesses. There is no committed test file or test script for env validation, duplicate-parameter rejection, Drizzle config resolution, or missing-env behavior. `package.json` has no `lint` or `test` script.
- **Risk**: Future changes to `src/lib/env.ts` or `drizzle.config.ts` could silently weaken validation or secret-redaction behavior without CI detection.
- **Recommended fix**: Add committed regression tests for the env validator and Drizzle config in the approved testing/tooling milestone. Do not expand C01-02 scope to add Vitest or lint tooling without explicit approval.

### `CR-04` — LOW — No explicit server-only boundary guard

- **Affected files**: `src/lib/env.ts`, `src/db/index.ts`.
- **Description**: Both modules use server-side env access, but neither imports a `server-only` guard. Isolation currently relies on convention and the absence of client imports.
- **Risk**: A future client component could accidentally import the database client or env module; this may cause bundling problems or increase the chance of configuration exposure.
- **Recommended fix**: Add the approved `server-only` boundary guard to server-only env/database modules when the dependency is approved, and keep database access out of client components.

### `CR-05` — LOW — Node type/runtime version alignment is not pinned

- **Affected file**: `package.json` lines 6, 18-21.
- **Description**: `@types/node` is `^26.6.12`, while the observed runtime is Node `v24.13.1`; `package.json` has no `engines` field. Typecheck currently passes.
- **Risk**: Type definitions may permit Node APIs not present in the runtime, and different developer/CI Node versions may produce different results.
- **Recommended fix**: Align `@types/node` with the supported Node runtime line or explicitly document/pin the supported Node version via `engines` and CI configuration.

### `CR-06` — LOW — C01-01 strategy document has stale C01-02 gate text

- **Affected file**: `docs/10-tasks/milestones/M01/C01-01-CONNECTION-STRATEGY.md` lines 5, 29, 44.
- **Description**: The document still says C01-01 is awaiting approval before C01-02, and that C01-02 will configure the approved driver. C01-02 is now implemented and its test report records the client/config baseline.
- **Risk**: Reviewers and future agents may treat the stale gate text as the current status and mis-sequence approval or connectivity work.
- **Recommended fix**: Update the strategy status/gate wording after review approval to reflect that C01-02 tooling exists while connectivity remains `BLOCKED` pending credentials.

### `CR-07` — INFORMATIONAL — Prompt/scratch files are tracked in the implementation history

- **Affected commit**: `55b3541 first commit` includes `build/build C01-01_C01-02 .md`, `plan_implementation_M01.md`, and `test/test_C01-01_C01-02.md`.
- **Description**: These appear to be task prompts or planning scratch files rather than C01-01/C01-02 runtime deliverables. They are now tracked in Git.
- **Risk**: Repository noise and potential confusion about which documents are authoritative approved specifications.
- **Recommended fix**: Confirm whether these files should remain tracked. If not, remove them in an authorized documentation/cleanup change; do not silently delete them during code review.

### `CR-08` — INFORMATIONAL — Empty Drizzle journal metadata is committed

- **Affected file**: `src/db/migrations/meta/_journal.json` line 1.
- **Description**: The file contains `{"version":"7","dialect":"postgresql","entries":[]}`. No `.sql` migration exists.
- **Risk**: Minimal; it could be mistaken for an existing migration baseline. It is valid Drizzle Kit metadata for an empty migration set.
- **Recommended fix**: Keep the boundary explicit in C01-03/C01-04 documentation; ensure the first real migration is reviewed and generated only in the approved schema/migration chapter.

## 4. Positive Observations

- `.env.example` contains placeholders only; `.env` is absent and ignored by `.gitignore`.
- Validation errors expose field/rule details without echoing connection strings or credentials.
- No hardcoded credentials, `NEXT_PUBLIC_` database variables, or credential logging were found.
- `drizzle.config.ts` uses `DIRECT_DATABASE_URL`; `src/db/index.ts` uses `DATABASE_URL`; both use the approved Neon/Drizzle stack.
- `tsconfig.json` enables strict TypeScript; `pnpm typecheck` passes.
- No `drizzle-kit push` script exists; schema barrel is empty; no SQL migration, seed, or C01-03 application code exists.
- `pnpm-lock.yaml` and `pnpm-workspace.yaml` provide a reproducible pnpm 12 baseline with `esbuild` build-script allowlisting.

## 5. Recommendations

### C01-01: `REQUEST CHANGES`

Fix `CR-01` before approval because it weakens the required `sslmode=require` security contract. Revisit `CR-02` (least-privilege env selection) and `CR-04` (server-only boundary) with human approval, and correct `CR-06` documentation status after the fix. Re-run environment validation tests including duplicate-parameter cases.

### C01-02: `REQUEST CHANGES`

C01-02's structure and tooling are aligned with the approved architecture, but it depends on the shared C01-01 env validator containing `CR-01`, and both `src/db/index.ts` and `drizzle.config.ts` exhibit `CR-02`. Resolve the shared findings first, then re-run typecheck, Drizzle config validation, missing/invalid-env checks, and migration-generation validation. `CR-03`–`CR-05` should be recorded as follow-up quality/tooling items; `CR-07`/`CR-08` require disposition only.

**No fixes were implemented during this review. No approved architecture was changed, chapter scope was not expanded, and C01-03 was not started.**

## 6. Post-Review Remediation (Approved)

Following human approval of the requested changes, the blocking and selected quality findings were addressed without starting `C01-03`:

- `CR-01` — **RESOLVED**: `src/lib/env.ts` now requires exactly one `sslmode=require` value; duplicate `sslmode` parameters are rejected. Regression test added in `test/env.test.mjs`.
- `CR-02` — **RESOLVED**: added `parseRuntimeDatabaseEnv()` and `parseMigrationDatabaseEnv()`. `src/db/index.ts` validates only `DATABASE_URL`; `drizzle.config.ts` validates only `DIRECT_DATABASE_URL`; the full `parseDatabaseEnv()` contract remains available.
- `CR-03` — **PARTIAL/RESOLVED FOR ENV VALIDATION**: added `pnpm test` using Node's built-in test runner and `test/env.test.mjs` (5/5 passing). Lint remains `NOT RUN` because no lint tooling is configured.
- `CR-04` — **OPEN (LOW)**: explicit `server-only` guard deferred until the Next.js/server-only dependency baseline is approved; no client imports exist.
- `CR-05` — **RESOLVED**: aligned `@types/node` to `^24.19.5`, added `engines.node >=24.0.0`, and regenerated `pnpm-lock.yaml`.
- `CR-06` — **RESOLVED**: updated stale C01-02 gate wording in `C01-01-CONNECTION-STRATEGY.md`.
- `CR-07` / `CR-08` — **INFORMATIONAL**: retained for human disposition; no code change.

### Verification after remediation

| Check | Result |
| :--- | :---: |
| `pnpm typecheck` | **PASS** |
| `pnpm test` (5 env regression tests) | **PASS** |
| `pnpm db:check` with only `DIRECT_DATABASE_URL` set | **PASS** |
| `parseRuntimeDatabaseEnv()` with only `DIRECT_DATABASE_URL` set | **REJECTED SAFELY** (`DATABASE_URL` field error) |
| Duplicate-`sslmode` URL | **REJECTED** by validator and regression test |
| Connectivity smoke | **BLOCKED** — isolated Neon credentials unavailable |

### Updated recommendations after remediation

- **C01-01: APPROVE WITH MINOR ISSUES** — `CR-01`, `CR-02`, `CR-05`, and `CR-06` are resolved; `CR-04` remains a low-priority server-boundary guard.
- **C01-02: APPROVE WITH MINOR ISSUES** — runtime/migration env selection and env regression coverage are fixed; `CR-04` remains open and live connectivity remains `BLOCKED`. Final chapter acceptance still requires isolated Neon connectivity evidence and human approval.

**No C01-03 work was started.**
