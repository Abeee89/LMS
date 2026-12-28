# Code Review: `C02-05` — Classroom Registration Code Foundation (`M02`)

- **Milestone**: `M02` — Authentication and Authorization Foundation
- **Chapter**: `C02-05` — Classroom Registration Code Foundation
- **Reviewer role**: Senior Software Architect / Application Security Reviewer / Authorization Engineer
- **Review date**: 2026-12-28
- **Repository baseline**: branch `main`, HEAD `0237e5c` (`build M02 C05 Start`); worktree contains `C02-05` Test Mode documentation changes only (4 modified tracker/test-plan files, 1 untracked `C02-05-TEST-REPORT.md`)
- **Final verdict**: **REJECTED** — no `C02-05` implementation or implementation report exists; the entry approval gate never passed (`C02-04` has no implementation and `C02-04-CODE-REVIEW.md` is `CHANGES REQUIRED`; `C02-03` is `REJECTED`; `C02-02` post-Build approval not recorded); `C02-05-TEST-REPORT.md` records `FAIL` (`DEF-C02-05-01`–`06`). Return the chapter to Build Mode after remediation per `PLAN-BUILD-TEST-WORKFLOW.md` §1 (Code Review → Changes → Build).

## 1. Review Scope

Reviewed inputs:

- Project instructions and approved architecture: `AGENTS.md`; `docs/02-architecture/SDD.md`, `TECH-STACK.md`, `MODULE-MAP.md`, `ADR-001`–`ADR-005` (Accepted), `ADR-006-better-auth-schema-compatibility.md` (Accepted 2026-12-27); schema and data docs (`DATABASE-CONSTRAINTS.md`, `INDEXING-STRATEGY.md`, `src/db/schema/classroom.ts`).
- M02 planning and security specs: `IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md` (§`C02-05`), `TASK-BREAKDOWN.md` (`T-C02-05-01`–`04`), `ACCEPTANCE-CRITERIA.md` (`C02-05`), `SECURITY-PLAN.md` (§ class codes, lines 11–12, 39–43, 50–51, 74, 77), `AUTHORIZATION-MATRIX.md`, `AUTHENTICATION-FLOW.md`, `TEST-PLAN.md` (`T-M02-14`–`T-M02-17`), `RISKS-AND-BLOCKERS.md`.
- API contract: `docs/04-api/API-SPEC.md` §2–§3 (`GET/POST /api/v1/classes`, `POST /api/v1/classes/:classId/codes`, `POST /api/v1/enrollments`, `GET /api/v1/classes/:classId/members`), `API-ERROR-HANDLING.md`, `AUTH-RBAC.md`.
- Prompts: `build/build C02-05.md`, `test/test_C02-05.md`.
- Prior evidence: `C02-01`, `C02-02`, `C02-03` implementation/test/code-review reports; `C02-04-TEST-REPORT.md` and `C02-04-CODE-REVIEW.md`. `C02-03-IMPLEMENTATION-REPORT.md` and `C02-04-IMPLEMENTATION-REPORT.md` are **absent**; `C02-03-CODE-REVIEW.md` is `REJECTED`; `C02-04-CODE-REVIEW.md` is `CHANGES REQUIRED` (`FND-C02-04-01` Critical, `FND-C02-04-02`–`05` High open).
- `C02-05` artifacts: `C02-05-TEST-REPORT.md` (present, uncommitted, `FAIL`: 36 test cases — 26 FAIL, 5 baseline-only PASS, 5 BLOCKED; 6 defects + 1 blocked); `C02-05-IMPLEMENTATION-REPORT.md` (**ABSENT**); `C02-05-CODE-REVIEW.md` (this review).
- Actual implementation baseline (`find src -type f`, 11 files): `src/app/api/auth/[...all]/route.ts`, `src/db/index.ts`, `src/db/migrations/meta/_journal.json`, `src/db/schema/{classroom,curriculum,enums,identity,index,simulation}.ts`, `src/lib/auth.ts`, `src/lib/env.ts`. Tests: `test/{auth,env,schema}.test.mjs` only.
- Approval state: no human approval of `C02-05` Test Mode is recorded in the repository (`RISKS-AND-BLOCKERS.md` §4 row 66 records Test Mode **FAIL**, not approval; worktree changes are uncommitted). This review proceeded to produce the required artifact and records the missing approval as a finding.

Not present to review: `src/modules/classroom/class-codes.ts`, `enrollment.ts`, `validation.ts`; `src/app/api/v1/classes/route.ts`, `src/app/api/v1/classes/[classId]/codes/route.ts`, `src/app/api/v1/classes/[classId]/members/route.ts`, `src/app/api/v1/enrollments/route.ts`; `src/lib/errors.ts`; `src/lib/rbac.ts`; `src/modules/auth/{session,guards}.ts`; any `C02-05` test file. No source, schema, migration, dependency, or config file was modified during this review.

## 2. Registration Code Architecture Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Implementation follows the approved architecture (`src/modules/classroom/*` services + `/api/v1/*` route handlers per `CHAPTER-MAP.md` §`C02-05`) | **FAIL** | `src/modules/` directory does not exist; `src/app/api/` contains only `auth/`; `ls src/app/api/v1` → no such directory. `rg -n "generateClassCode\|class-codes\|classCodes\|class_codes" src` → no matches. |
| Code generator module (`T-C02-05-01`, `src/modules/classroom/class-codes.ts`) | **FAIL** | File absent. No CSPRNG import (`node:crypto` `randomBytes`/`randomInt`) anywhere in `src/`; no alphabet definition, no 8-char format, no collision-retry loop. |
| Code validator module (`src/modules/classroom/validation.ts`) | **FAIL** | File absent; no Zod schemas for `classCode`, `maxUses`, `expiresAt`, `classId`, or request bodies (`API-SPEC.md` §2–§3). |
| Route handlers for code lifecycle (`POST /api/v1/classes`, `POST /api/v1/classes/:classId/codes`; `T-C02-05-02`) | **FAIL** | `src/app/api/v1/classes/route.ts` and `src/app/api/v1/classes/[classId]/codes/route.ts` absent. |
| Route handlers for enrollment and scoped listings (`T-C02-05-03`/`04`) | **FAIL** | `src/app/api/v1/enrollments/route.ts`, `src/app/api/v1/classes/[classId]/members/route.ts` absent; no `GET` listing code. |
| Code storage strategy matches approved data dictionary (plaintext `class_codes.code` `varchar(16)` UNIQUE, `is_active`, `expires_at`, `max_uses`, `used_count`) | **PASS (pre-existing schema metadata only)** | `src/db/schema/classroom.ts` defines `classCodes` with `code` unique, `isActive` default `true`, `maxUses` nullable, `usedCount` default `0`, `expiresAt` nullable, `createdBy`, check `class_codes_usage_check`, partial index `idx_class_codes_active_code`; asserted by `test/schema.test.mjs` (`class_codes` unique `code`, defaults, `class_members` composite unique `(class_id, student_id)`). This is C01-03A approved schema, not C02-05 work. |
| Expiration, revocation, rotation, and usage limits enforced when applicable | **FAIL** | No code reads `class_codes` for enrollment validation; no service to set `is_active=false`, rotate with `deactivatePrevious`, or increment `used_count`. |
| Secure randomness | **FAIL (absent)** | No generator exists; nothing uses `crypto.randomBytes`/`crypto.randomInt`. Cannot verify entropy, alphabet, collision retry, or non-derivation from IDs. |

## 3. Registration Code Lifecycle Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Create class with initial code (`POST /api/v1/classes`, roles `teacher`/`admin`, `201` with `initialClassCode`) | **FAIL** | Route absent; `teacher_id` assignment logic absent. |
| Create/rotate code (`POST /api/v1/classes/:classId/codes`: `maxUses >= 1`, `expiresAt` in future, `deactivatePrevious`) | **FAIL** | Route/service absent; no `expiresAt` future-only validation; no `maxUses >= 1` validation; no prior-code deactivation. |
| Revoke code (`is_active = false`) | **FAIL** | No endpoint or service; `API-SPEC.md` §2 defines no separate revoke path beyond rotation/deactivation, and neither is implemented. |
| Retrieve active code through approved workflow | **FAIL** | Keyed by `T-C02-05-03` in the test report; no route/service exists, so active-code retrieval and student non-disclosure cannot be reviewed. |
| Validation order: active → non-expired → under-cap → class active (`SECURITY-PLAN.md:42`) | **FAIL** | No validation code. |
| Usage cap (`used_count` bounded by `class_codes_usage_check`; `max_uses=null` unlimited) | **FAIL** | No application-level check or increment; only the DB check constraint exists in schema metadata. |
| Rotation deactivates previous codes (`T-C02-05-04` in `CHAPTER-MAP.md`) | **FAIL** | No rotation code. |

## 4. Authentication and Authorization Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Teacher authentication required for code management | **FAIL / NOT IMPLEMENTED** | No protected route exists; `getServerSession()` absent (`src/modules/auth/session.ts` missing); `rg "getServerSession" src test` → no matches. |
| Teacher authorization enforced server-side | **FAIL / NOT IMPLEMENTED** | `requireRole` absent (`src/lib/rbac.ts` missing); no call sites. |
| Classroom ownership verified, cross-classroom access prevented (`classes.teacher_id = session.user.id`, `403` cross-teacher, `404` missing class, `AUTHORIZATION-MATRIX.md`) | **FAIL / NOT IMPLEMENTED** | `requireClassOwner` absent; `rg "requireClassOwner\|teacherId\|teacher_id" src/app src/lib` → no guard usage. `T-M02-12` FAIL. |
| Student permissions restricted (students cannot create/rotate/revoke codes; enroll only as self) | **FAIL / NOT IMPLEMENTED** | No role guard; no enrollment handler to confirm `studentId` derives from `session.user.id`. |
| Active user guard rejects `status !== 'active'` | **FAIL** | No active-user check anywhere in `src/` (pre-existing `C02-03` gap `FND-C02-03-03`). |
| Registration codes cannot grant unauthorized roles; public registration cannot escalate privileges | **FAIL** | No code path exists to verify. Baseline `src/lib/auth.ts:29` keeps `emailAndPassword: { enabled: true }` with `disableSignUp` unset, so Better Auth `/api/auth/sign-up/email` remains publicly enabled (`FND-C02-03-04` persists). `role`/`status` are `input: false` with defaults (`src/lib/auth.ts:30-44`), which is a partial baseline control only. |
| Existing `C02-04` RBAC utilities reused correctly | **FAIL (utilities absent)** | `src/lib/rbac.ts`, `src/modules/auth/guards.ts`, `src/modules/auth/session.ts`, `test/rbac.test.mjs` absent. No reuse is possible. |
| Client-supplied role/owner/class identifiers not trusted | **FAIL (no controls)** | No handler/validation code exists to accept or reject client input. |

## 5. Enrollment Integrity Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Code validation precedes enrollment | **FAIL / NOT IMPLEMENTED** | No `src/modules/classroom/enrollment.ts`; no `POST /api/v1/enrollments` route. |
| Duplicate enrollment prevented (`class_members(class_id, student_id)` UNIQUE, `409 CONFLICT`) | **FAIL** | DB unique constraint exists in schema metadata (`src/db/schema/classroom.ts`), but no handler/service enforces or maps `409`. |
| Enrollment associated with correct classroom and student | **FAIL** | No enrollment code; no `session.user.id` → `student_id` mapping exists to review. |
| Client-supplied classroom identifiers not blindly trusted | **FAIL (no controls)** | No request validation or server-derived linkage exists. |
| Transaction and concurrency behavior correct (`FOR UPDATE` row lock per `SECURITY-PLAN.md:43`, `RSK-M02-05`) | **FAIL (structurally blocked)** | No transaction code exists, and `src/db/index.ts` exports `db = drizzle(neon(env.DATABASE_URL), { schema })` using `drizzle-orm/neon-http`, which does not support interactive transactions. Only `src/lib/auth.ts:21-24` builds a `neon-serverless` `Pool` inside `createAuth()`. An atomic enrollment transaction has no transaction-capable service client. |
| Usage restrictions cannot be bypassed through race conditions | **FAIL** | No atomic `used_count` increment, no row lock, no conditional `UPDATE ... WHERE used_count < max_uses`; live concurrency `BLOCKED` (`BLK-M01-03`). |
| Consistency after failure (rollback leaves no `class_members`, no `used_count` increment) | **FAIL** | No transaction exists. |

## 6. Security Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| No predictable code generation | **FAIL (absent control)** | No generator exists to inspect; no `node:crypto` usage in `src/`. |
| No plaintext code leakage through logs | **FAIL (unverifiable)** | No C02-05 logging code exists; nothing can be confirmed safe, and `test/test_C02-05.md` disclosure check (`T-C02-05-19`) cannot pass without implementation. |
| No unnecessary exposure in API responses | **FAIL (absent control)** | No handlers exist; API response shape (`API-SPEC.md` §2–§3) unimplemented. |
| No IDOR vulnerabilities | **FAIL (absent control)** | No ownership helpers or scoped queries exist; enrollment/class listing endpoints absent; future IDOR exposure risk recorded in `FND-C02-04-05`. |
| No authentication bypass | **FAIL (absent control)** | No authenticated route exists; no `getServerSession()` guard. |
| No authorization bypass | **FAIL (absent control)** | No `requireRole`/`requireClassOwner` calls; default-deny not implemented. |
| No unsafe error handling | **FAIL** | No `src/lib/errors.ts`; no `API-ERROR-HANDLING.md` envelope (`400 VALIDATION_ERROR`, `400 INVALID_CLASS_CODE`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 CONFLICT`). |
| No sensitive information disclosure | **FAIL (unverifiable)** | No response/error mapping exists; static secret scan of baseline clean; no C02-05 code to inspect. |
| No secrets/tokens/passwords in source or logs | **PASS (static baseline only)** | Static secret-pattern scan of `src/`, `test/`, `.env.example` returned no matches; `.env` absent; `.env.example` placeholder-only. |
| No unapproved dependency/driver usage | **PASS** | No `package.json` diff; no new dependency added; no `neon-serverless` service layer added. |
| Live DB/security tests executed | **BLOCKED** | No isolated Neon credentials (`BLK-M01-03`); `_journal.json` `entries: []`. |

## 7. Database and Migration Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Database changes match approved specifications | **PASS (no new changes)** | `src/db/schema/classroom.ts` is the pre-existing `C01-03A` approved schema; `git status` shows no schema diff. No C02-05 schema changes exist or were needed (scope: consume existing `classes`/`class_codes`/`class_members`). |
| Constraints and indexes appropriate for the chapter | **PASS (pre-existing metadata)** | `class_codes.code` UNIQUE (`varchar(16)`), `class_codes_usage_check` CHECK (`used_count >= 0 AND (max_uses IS NULL OR used_count <= max_uses)` per schema tests), partial index `idx_class_codes_active_code`, `class_members` UNIQUE `(class_id, student_id)` and indexes `idx_class_members_student`/`idx_class_members_class`, `classes.teacher_id` FK restrict. Asserted by `test/schema.test.mjs` (20/20 pass). |
| Migration files follow project conventions | **BLOCKED** | `src/db/migrations/meta/_journal.json` is `{"version":"7","dialect":"postgresql","entries":[]}`; no migration SQL exists; `C01-04` migrations not started. `drizzle-kit check` passes with placeholder `DIRECT_DATABASE_URL` (`Everything's fine`, exit 0) but validates config/schema consistency only. |
| No unapproved schema changes exist | **PASS** | `git diff --stat` touches only `docs/10-tasks/*.md`; no `src/db/schema/*` or migration change. |
| No destructive database operation included | **PASS** | No migration/SQL/SQL file exists; no DDL executed. |
| Live constraint enforcement verified | **BLOCKED** | No isolated DB (`BLK-M01-03`). |

## 8. Code Quality Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| TypeScript strict compatibility | **PASS (baseline only)** | `./node_modules/.bin/tsc --noEmit` exit 0; no C02-05 TypeScript code exists to assess. |
| Consistent validation and error handling | **FAIL** | No Zod validation schemas or typed error envelope exist (`src/lib/errors.ts` absent). |
| Reusable and maintainable code | **FAIL (nothing delivered)** | No `src/modules/classroom/*` services; no shared validation module. |
| No unnecessary abstractions | **PASS (vacuous)** | No C02-05 code added; worktree changes are documentation only. |
| No unrelated changes | **PASS** | `git status --short`: modified `docs/10-tasks/IMPLEMENTATION-LOG.md`, `PROGRESS.md`, `docs/10-tasks/milestones/M02/RISKS-AND-BLOCKERS.md`, `TEST-PLAN.md`; untracked `C02-05-TEST-REPORT.md` and this review; no `src/`, `package.json`, schema, or migration change. |
| No hidden dependency on client-side authorization | **PASS (no code)** | No client-side components exist; no server-side enforcement exists either (see §4). |
| Existing baseline preserved | **PASS** | `src/lib/auth.ts`, `src/lib/env.ts`, `src/db/*`, `src/app/api/auth/[...all]/route.ts` unchanged. |
| Scope compliance (no C02-06 features) | **PASS** | No rate limiter (`src/lib/rate-limit.ts` absent), CSRF module, audit writer, or UI added. |
| Test wiring | **FAIL** | `package.json` `scripts.test` remains `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs`; no `test/classes.test.mjs` or C02-05 test file exists. |

## 9. Testing and Documentation Review

| Check | Status | Evidence |
| :--- | :---: | :--- |
| Test report reflects actual execution | **PASS (accurate)** | `C02-05-TEST-REPORT.md` records 36 cases (26 FAIL, 5 baseline-only PASS, 5 BLOCKED), six defects `DEF-C02-05-01`–`06` plus live-DB blocked row, observed evidence block, verdict `FAIL`, readiness `NOT READY`. Consistent with repository inspection. |
| Test coverage appropriate for the chapter | **FAIL** | No chapter tests exist; `test/` has only `auth`, `env`, `schema` suites (20 tests, all C02-02/C01 baseline). |
| Security tests cover critical authorization scenarios | **FAIL** | No tests for 401/403, cross-teacher 403, student denial, role escalation, duplicate enrollment, cap race, code disclosure. |
| Implementation report accurate | **FAIL — ABSENT** | `C02-05-IMPLEMENTATION-REPORT.md` absent; Build Mode stopped at entry gate, so no report could be produced. |
| Documentation and project progress consistent | **PASS** | `TEST-PLAN.md` banner and §5 split `C02-05` **FAIL** + `C02-06` **NOT RUN**; `PROGRESS.md` §2/§2B; `IMPLEMENTATION-LOG.md` row 51; `RISKS-AND-BLOCKERS.md` §4 row 66; `TASKS.md` has no `C02-*` rows (unchanged). All record implementation/report absent and gate unresolved. |
| Entry approval gate satisfied | **FAIL** | `build/build C02-05.md` §1 ("Confirm that the previous chapter has received the required formal approval") unmet: `C02-04-CODE-REVIEW.md` = `CHANGES REQUIRED` (`FND-C02-04-01` Critical; `FND-C02-04-02`–`05` High open); `C02-04-IMPLEMENTATION-REPORT.md` absent; `C02-03` `REJECTED`; `C02-02` post-Build Test/Review approval not recorded. Human approval of `C02-05` Test Mode (`FAIL`) is also not recorded. |

## 10. Findings and Evidence

### `FND-C02-05-01` — Critical — No `C02-05` implementation; no review target

- **Affected files**: `src/modules/classroom/class-codes.ts` (absent), `enrollment.ts` (absent), `validation.ts` (absent), `src/app/api/v1/classes/route.ts` (absent), `src/app/api/v1/classes/[classId]/codes/route.ts` (absent), `src/app/api/v1/classes/[classId]/members/route.ts` (absent), `src/app/api/v1/enrollments/route.ts` (absent), `docs/10-tasks/milestones/M02/C02-05-IMPLEMENTATION-REPORT.md` (absent).
- **Description**: No C02-05 code exists. `find src -type f` returns only the 11 C02-02 baseline files; `ls src/app/api` → `auth`; `ls src/modules` and `ls src/app/api/v1` → no such file or directory. `rg -n "generateClassCode|class-codes|class_codes|usedCount|used_count|maxUses|max_uses|/api/v1/classes|/api/v1/enrollments|getServerSession|requireRole|requireClassOwner" src` → no matches. Build Mode stopped at the entry gate; `C02-05-TEST-REPORT.md` records `T-C02-05-01`–`25` and `-35` FAIL.
- **Risk**: Chapter delivers none of its acceptance criteria; approving would approve an empty chapter and leave class-code lifecycle, enrollment atomicity, and scoped listings unimplemented.
- **Recommended remediation**: Keep C02-05 blocked until the entry gate passes, then implement `T-C02-05-01`–`T-C02-05-04` in an authorized Build session, create `C02-05-IMPLEMENTATION-REPORT.md`, and re-run Test Mode.

### `FND-C02-05-02` — High — Entry approval gate unresolved (`C02-04` not approved; `C02-03` `REJECTED`; `C02-02` approval unrecorded)

- **Affected files**: `build/build C02-05.md` §1; `docs/10-tasks/milestones/M02/C02-04-CODE-REVIEW.md:8,171-179`; `C02-04-TEST-REPORT.md`; `C02-03-CODE-REVIEW.md`; `PROGRESS.md` §2B; `RISKS-AND-BLOCKERS.md` §4.
- **Description**: `build/build C02-05.md` §1 requires formal approval of the previous chapter. `C02-04-IMPLEMENTATION-REPORT.md` is absent, `C02-04-TEST-REPORT.md` is `FAIL`, and `C02-04-CODE-REVIEW.md` is `CHANGES REQUIRED` (`FND-C02-04-01` Critical; `FND-C02-04-02`–`05` High open). `C02-03` is unimplemented and `C02-03-CODE-REVIEW.md` is `REJECTED`. `C02-02` post-Build Test/Review approval is not recorded. `build/build C02-05.md` itself was absent when first checked on 2026-12-27 and now exists at `HEAD` `0237e5c`; the approval chain still fails. Test Mode result is `FAIL`; no human approval of it is recorded.
- **Risk**: Any C02-05 implementation would depend on absent `C02-03` session helpers and absent `C02-04` RBAC guards, and would violate the mandatory approval-gate workflow.
- **Recommended remediation**: Record explicit human disposition for `C02-02` post-Build Test Mode/Code Review; implement, test, and approve `C02-03` (`APPROVED`/`APPROVED WITH MINOR ISSUES`); implement, test, and approve `C02-04`; record explicit human authorization for `C02-05` Build Mode.

### `FND-C02-05-03` — High — Session validation and active-user guard absent (dependency gap; auth/authorization bypass risk)

- **Affected files**: `src/modules/auth/session.ts` (absent); `src/lib/auth.ts:29` (`emailAndPassword: { enabled: true }`, `disableSignUp` unset); `src/lib/rbac.ts` (absent).
- **Description**: `getServerSession()` does not exist; no code checks `users.status === 'active'`. Unauthenticated `401`, inactive-user `403`, and `session.user.id` as `teacherId`/`studentId` cannot be enforced on any C02-05 endpoint. `C02-03` `DEF-C02-03-03`/`-04` and `FND-C02-04-03` remain open.
- **Risk**: Public Better Auth sign-up path remains enabled; suspended users would retain sessions; C02-05 handlers have no trusted server-side session object.
- **Recommended remediation**: Implement `T-C02-03-01` (`src/modules/auth/session.ts`) with expiry and active-status validation; disable public Better Auth sign-up per `C02-03` scope; then implement C02-05 routes consuming it.

### `FND-C02-05-04` — High — RBAC and classroom ownership helpers absent (IDOR / cross-teacher exposure risk)

- **Affected files**: `src/lib/rbac.ts` (absent), `src/modules/auth/guards.ts` (absent), `test/rbac.test.mjs` (absent); schema `src/db/schema/classroom.ts` (`classes.teacherId`, `classMembers.status`).
- **Description**: No `requireRole`, `requireClassOwner`, `requireClassMembership`, `requireSelf`, or guard wrapper exists. `T-M02-12`/`T-M02-13` FAIL. No query-level `WHERE classes.teacher_id = session.user.id` scoping exists. `AUTHORIZATION-MATRIX.md` owner/admin/student rules for `/api/v1/classes*`, `/api/v1/enrollments` are unimplemented.
- **Risk**: When C02-05 endpoints are added without this layer, cross-teacher code/member access and student access to non-enrolled or removed classes (IDOR) become possible.
- **Recommended remediation**: Implement `T-C02-04-02` ownership helpers and `T-C02-04-01` role guards with table-driven tests; require approval before C02-05 Build.

### `FND-C02-05-05` — High — Error envelope absent and `db` client is non-transactional (enrollment atomicity/cap race structurally unaddressable)

- **Affected files**: `src/lib/errors.ts` (absent); `src/db/index.ts` (`drizzle-orm/neon-http` `db`); `src/lib/auth.ts:21-24` (only `neon-serverless` `Pool` usage); `docs/04-api/API-ERROR-HANDLING.md`; `docs/10-tasks/milestones/M02/SECURITY-PLAN.md:43`.
- **Description**: No typed `400`/`401`/`403`/`404`/`409` errors or `{ error: { code, message, details?, requestId } }` mapper exist (`API-ERROR-HANDLING.md`). `src/db/index.ts` exports `db` backed by `drizzle-orm/neon-http` (`sql = neon(...)`), which cannot run interactive transactions; only `createAuth()` builds a `neon-serverless` `Pool`. `SECURITY-PLAN.md:43` and `RSK-M02-05` require enrollment validation, membership insert, and `used_count` increment in one `SELECT ... FOR UPDATE` transaction. No C02-05 service client exists for that.
- **Risk**: Cap enforcement can race past `max_uses`; partial failures can leave orphan `class_members` rows or an incremented `used_count`; error responses cannot follow the approved contract.
- **Recommended remediation**: Introduce a transaction-capable service db client (approved `ADR-006` `neon-serverless` `Pool` pattern) scoped to enrollment, wrap validation + insert + increment in one transaction with row lock, map constraint/duplicate errors to `409 CONFLICT`/`400 INVALID_CLASS_CODE`, and implement the error envelope per `FND-C02-04-04`.

### `FND-C02-05-06` — Medium — No `C02-05` tests, test wiring, or implementation report

- **Affected files**: `test/` (no `classes.test.mjs`), `package.json` `scripts.test`, `C02-05-IMPLEMENTATION-REPORT.md` (absent).
- **Description**: `package.json` `scripts.test` remains `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs`. No generator/validator unit tests, no table-driven authorization cases, no duplicate/cap/rotation tests. The implementation report is absent.
- **Risk**: No regression protection; no traceable implementation evidence.
- **Recommended remediation**: Add offline tests for CSPRNG format/alphabet/collision retry, validator/expiry/cap/rotation rules, and authorization matrix (mock session layer); wire into `scripts.test`; add live DB concurrency tests when `BLK-M01-03` is resolved; create the implementation report.

### `FND-C02-05-07` — Informational — Baseline checks pass but validate only the pre-existing baseline

- **Affected files**: `C02-05-TEST-REPORT.md` §4–§5; `src/lib/auth.ts`; `src/db/index.ts`; `src/db/schema/*`; `test/{auth,env,schema}.test.mjs`.
- **Description**: `tsc --noEmit` exit 0; 20/20 existing tests PASS; `drizzle-kit check` `Everything's fine` (placeholder env); static secret scan clean; schema metadata (`class_codes` unique, usage check, `class_members` composite unique, indexes) present and asserted. These validate only C01-03A/C02-02 baseline and not C02-05 behavior.
- **Risk**: None beyond over-reading baseline PASS as chapter acceptance.
- **Recommended remediation**: Keep as regression baseline; re-run after approved implementation and with an isolated DB.

## 11. Severity Classification Summary

| Finding | Severity | Priority | Status |
| :--- | :---: | :---: | :---: |
| `FND-C02-05-01` C02-05 implementation + implementation report absent | Critical | P0 | OPEN |
| `FND-C02-05-02` Entry approval gate unresolved (`C02-04` `CHANGES REQUIRED`, `C02-03` `REJECTED`, `C02-02` approval unrecorded) | High | P0 | OPEN |
| `FND-C02-05-03` Session/active-user validation absent (dependency gap) | High | P1 | OPEN |
| `FND-C02-05-04` RBAC/ownership helpers absent (IDOR/cross-teacher risk) | High | P1 | OPEN |
| `FND-C02-05-05` Error envelope absent + non-transactional `db` (cap race) | High | P1 | OPEN |
| `FND-C02-05-06` C02-05 tests, wiring, implementation report absent | Medium | P1 | OPEN |
| `FND-C02-05-07` Baseline checks only | Informational | P3 | ACKNOWLEDGED |

## 12. Remediation Recommendations

1. **Human owner**: Record explicit disposition for `C02-02` post-Build Test Mode/Code Review; explicitly authorize `C02-03` Build Mode; keep `BLK-M01-03` open (live DB `BLOCKED`).
2. **`C02-03` Build Mode (only after authorization)**: implement `T-C02-03-01`–`T-C02-03-04` (`src/modules/auth/session.ts` with expiry + active-status check, register-student, provisioning, disable public Better Auth sign-up, inactive/suspended enforcement); create `C02-03-IMPLEMENTATION-REPORT.md`; Test Mode and Code Review to `APPROVED`/`APPROVED WITH MINOR ISSUES`.
3. **`C02-04` Build Mode (only after `C02-03` approved)**: implement `src/lib/rbac.ts` (`SessionUser`, `requireRole`, `requireClassOwner`, `requireClassMembership`, `requireSelf`), `src/modules/auth/guards.ts` (authenticate → authorize wrapper), typed errors per `API-ERROR-HANDLING.md`, `test/rbac.test.mjs` wired into `scripts.test`; create `C02-04-IMPLEMENTATION-REPORT.md`; close `FND-C02-04-01`–`06`.
4. **`C02-05` Build Mode (only after `C02-04` approved and human authorization recorded)**:
   - `src/modules/classroom/class-codes.ts` — CSPRNG (`node:crypto` `randomInt`/`randomBytes`) 8-char uppercase A–Z0–9, collision retry on `class_codes.code` unique, never derived from IDs/timestamps.
   - `src/modules/classroom/validation.ts` — Zod schemas per `API-SPEC.md` §2–§3 (`classCode` trimmed uppercase alphanumeric 6–16, `maxUses >= 1`, `expiresAt` future, UUID `classId`).
   - `src/modules/classroom/enrollment.ts` — single transaction on a transaction-capable client (`neon-serverless` `Pool`, approved `ADR-006`), row lock (`SELECT ... FOR UPDATE`) on the `class_codes` row, validate active/non-expired/under-cap/class active, insert `class_members` (map unique violation → `409`), increment `used_count`, rollback on any failure.
   - Routes `src/app/api/v1/classes/route.ts`, `.../classes/[classId]/codes/route.ts`, `.../classes/[classId]/members/route.ts`, `.../enrollments/route.ts` — consume `C02-04` guards; teacher-owner scoping (`classes.teacher_id = session.user.id`, missing class `404`, cross-teacher `403`); student enrollment uses `session.user.id` only; codes never logged; `C02-06` rate-limit hook point documented but not implemented.
   - `test/classes.test.mjs` — offline generator/validator/lifecycle and authorization tests; live DB concurrency tests `BLOCKED` until `BLK-M01-03`; wire into `scripts.test`; create `C02-05-IMPLEMENTATION-REPORT.md`; update trackers.
5. **Do not begin `C02-06`.** Stop after each chapter pending explicit human approval.

## 13. Final Verdict

**REJECTED.**

`C02-05 — Classroom Registration Code Foundation` has no implementation, no implementation report, and no satisfied approval chain: the entry gate blocked Build Mode because `C02-04` is unimplemented and `CHANGES REQUIRED`, `C02-03` is `REJECTED`, and `C02-02` post-Build approval is unrecorded. `C02-05-TEST-REPORT.md` records `FAIL`; all five C02-05 acceptance criteria are unmet. Baseline `tsc --noEmit`, 20/20 existing tests, static secret scan, and `drizzle-kit check` (placeholder env) pass but validate only the pre-existing baseline. Live DB checks are `BLOCKED` (`BLK-M01-03`).

- **May `C02-05` be approved?** **No.**
- **May `C02-06` proceed?** **No.**
- **Next gate:** return to Build Mode only after `FND-C02-05-01`–`06` are remediated (which requires completing and approving `C02-03` and `C02-04` first).

## 14. Verification Performed

| Check | Method | Result |
| :--- | :--- | :---: |
| Worktree/status | `git status --short`; `git log -1 --oneline` | Branch `main`, HEAD `0237e5c` (`build M02 C05 Start`); modified: `IMPLEMENTATION-LOG.md`, `PROGRESS.md`, `RISKS-AND-BLOCKERS.md`, `TEST-PLAN.md`; untracked: `C02-05-TEST-REPORT.md` (and this review); no source/schema/migration/dependency diff |
| C02-05 implementation presence | `find src -type f`; `ls src/app/api`; `ls src/app/api/v1`; `ls src/modules`; file-existence checks | only 11 C02-02 baseline files; `src/app/api` → `auth` only; `src/modules`, `src/app/api/v1`, all listed C02-05 services/routes/implementation report **ABSENT** |
| C02-05 symbol search | `rg -n "generateClassCode\|class-codes\|class_codes\|usedCount\|max_uses\|/api/v1/classes\|/api/v1/enrollments\|getServerSession\|requireRole\|requireClassOwner" src test` | no matches |
| C02-05 reports | `ls docs/10-tasks/milestones/M02/` | `C02-05-TEST-REPORT.md` PRESENT (`FAIL`); `C02-05-IMPLEMENTATION-REPORT.md` ABSENT; `C02-03`/`C02-04` implementation reports ABSENT |
| Baseline typecheck | `./node_modules/.bin/tsc --noEmit` | exit 0 (baseline only) |
| Baseline tests | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs` | 20 tests, 20 pass, 0 fail |
| Schema check | `DIRECT_DATABASE_URL=<placeholder> ./node_modules/.bin/drizzle-kit check` | `Everything's fine`, exit 0 |
| Schema metadata | `test/schema.test.mjs`; `src/db/schema/classroom.ts` | `class_codes.code` unique, `class_codes_usage_check`, `class_members(class_id, student_id)` unique, `idx_class_codes_active_code`, `class_members` indexes asserted |
| Secret scan | Static pattern scan `src/`, `test/`, `.env.example`; `.env` existence | no matches; `.env` absent; `.env.example` placeholder-only |
| Auth/db baseline | `src/lib/auth.ts:21-29,46-60`; `src/db/index.ts` | `emailAndPassword: { enabled: true }` (`disableSignUp` unset); `role`/`status` `input: false` defaults `student`/`active`; cookie attrs `httpOnly`, `secure` prod, `sameSite: lax`, `path: /`; `db` = `drizzle(neon(...))` (`neon-http`); only `createAuth` builds `neon-serverless` `Pool` |
| Migrations | `src/db/migrations/meta/_journal.json` | `entries: []`; no migration SQL |
| Live DB | None attempted; `BLK-M01-03` | **BLOCKED** |
| Documentation consistency | Read `C02-05-TEST-REPORT.md`, `TEST-PLAN.md`, `PROGRESS.md`, `IMPLEMENTATION-LOG.md`, `RISKS-AND-BLOCKERS.md`, `C02-04-CODE-REVIEW.md`, `C02-03-CODE-REVIEW.md`, `CHAPTER-MAP.md` §`C02-05`, `TASK-BREAKDOWN.md`, `ACCEPTANCE-CRITERIA.md`, `SECURITY-PLAN.md`, `API-SPEC.md` §2–§3 | Trackers/test report accurate; implementation report absent; entry gate unresolved; approval of Test Mode not recorded |
