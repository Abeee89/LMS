# Chapter Test Report: `C04-02` — Student Enrollment

- **Milestone**: `M04` — Classroom Management
- **Chapter**: `C04-02` — Student Enrollment
- **Test date**: 2027-01-01
- **Evaluator role**: Senior QA Engineer — independent Test Mode
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); `C04-02` changes uncommitted in the worktree
- **Mandatory precondition**: **MET** — `C04-02-IMPLEMENTATION-REPORT.md` status **READY FOR TEST**; `C04-02-AUTHORIZATION.md` records human owner waiver of `C04-01` closure gate for `C04-02` only (`C04-01` remains **NOT APPROVED**)
- **Final QA verdict**: **`BLOCKED`** — core enrollment behavior (membership persistence, code edge cases, duplicate/concurrency, re-enrollment, role matrix) requires a live PostgreSQL database; `BLK-M01-03` (no isolated Neon branch, `_journal.json` `entries: []`) blocks execution. All executable local checks passed; no mandatory criterion was observed to FAIL in executed checks.

---

## 1. Test Scope

Independent verification of `C04-02` against the approved plan (`M04-IMPLEMENTATION-PLAN.md` §5 `C04-02`), `M04-ACCEPTANCE-CRITERIA.md`, `M04-TEST-PLAN.md`, `API-SPEC.md`, `AUTHORIZATION-MATRIX.md`, `DEC-M04-03`/`DEC-M04-08`/`DEC-M04-09`, and `test/test_C04-02.md` scope items 1–8:

1. Student enrollment (valid code, membership, feedback, role restriction).
2. Classroom code validation (valid/invalid/malformed/expired/revoked/archived, server-side, no leakage).
3. Duplicate and repeated enrollment (duplicate active, repeated, concurrent, rejoin, constraints/transactions).
4. Enrollment business rules (per-code `max_uses` cap only; no class capacity; no teacher approval; multiple classes; status lifecycle; rejoin `DEC-M04-03`).
5. Authentication and authorization (`401`/`403`, session-derived `studentId`, no role bypass).
6. Data integrity and security (FKs, rollback, IDOR, enumeration, secret exposure, rate limits).
7. UI and accessibility (`/register`, `/dashboard` join, loading/error/success, labels).
8. Regression (C03 dashboards, C04-01, auth/RBAC, existing tests).

## 2. Commands Executed

| # | Command / Method | Result |
| :---: | :--- | :---: |
| 1 | `.\node_modules\.bin\tsc.cmd --noEmit` | exit 0 (PASS) |
| 2 | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs test/classroom-c04-02.test.mjs` | exit 0; 45 tests, 45 pass, 0 fail |
| 3 | `.\node_modules\.bin\vitest.cmd run` | exit 0; 1 file, 2/2 tests pass |
| 4 | `cmd /c ".\node_modules\.bin\next.cmd build"` | exit 0; `.next/server/app-paths-manifest.json` has 20 routes incl. `/register` and `/api/v1/enrollments` |
| 5 | `git diff --stat -- src/db`; `Get-Content src/db/migrations/meta/_journal.json` | 0 lines diff; `entries: []` (no schema/migration change) |
| 6 | Pure assertion probe (temp script outside repo, no DB; 15 checks) | 15/15 PASS |
| 7 | Route-handler probe (temp script outside repo, no DB): `POST /api/v1/enrollments` | exports `POST,runtime`; missing origin `403 FORBIDDEN`; bad origin `403 FORBIDDEN`; no session `401 UNAUTHORIZED`; no session + bad JSON `401 UNAUTHORIZED` |
| 8 | Route-handler probe (temp script outside repo, no DB): `POST /api/v1/auth/register-student` | exports `POST,runtime`; missing origin `403 FORBIDDEN`; empty body `400 VALIDATION_ERROR`; bad JSON `400 VALIDATION_ERROR` |
| 9 | Rate-limit probe (temp script outside repo, no DB): 11 malformed registration requests, same `x-forwarded-for` | statuses `400`×10 then `429 RATE_LIMITED` with `retry-after: 60` |
| 10 | Static source review of changed files (`enrollment.ts`, `membership.ts`, `enrollment-messages.ts`, both routes, `errors.ts`, `audit.ts`, UI components/pages) | Findings recorded §6 |

## 3. Test Cases and Actual Results

### 3.1 Executed local cases

| Case | Scenario | Expected | Actual | Status |
| :---: | :--- | :--- | :--- | :---: |
| `Q-01` | Precondition (`C04-02-IMPLEMENTATION-REPORT.md` READY FOR TEST; authorization record) | Present | Both present | **PASS** |
| `Q-02` | `enrollSchema` normalizes/trims/uppercases `classCode` | `AB12CD34` | `AB12CD34` | **PASS** |
| `Q-03` | `enrollSchema` rejects empty/3-char/symbol/17-char codes | Rejected | Rejected | **PASS** |
| `Q-04` | `enrollSchema` strips client `studentId`/unknown fields | Field absent | Field absent | **PASS** |
| `Q-05` | `registerStudentSchema` validates name/email/password/code | Valid accepted, invalid rejected | As expected | **PASS** |
| `Q-06` | `isClassCodeUsable`: inactive / expired / at-cap / under-cap / no maxUses | False / false / false / true / true | As expected | **PASS** |
| `Q-07` | `decideMembershipAction` (`DEC-M04-03`): none→create, active→conflict, removed→reactivate | As specified | As specified | **PASS** |
| `Q-08` | `OriginNotAllowedError` → `403 FORBIDDEN` via `toErrorResponse` | 403 FORBIDDEN | 403 FORBIDDEN | **PASS** |
| `Q-09` | `enrollmentErrorMessage` invalid-code copy generic/Indonesian | Generic Indonesian message | Match | **PASS** |
| `Q-10` | `POST /enrollments` missing `Origin` (no DB) | `403 FORBIDDEN` | `403 FORBIDDEN` | **PASS** |
| `Q-11` | `POST /enrollments` untrusted `Origin` (no DB) | `403 FORBIDDEN` | `403 FORBIDDEN` | **PASS** |
| `Q-12` | `POST /enrollments` trusted `Origin`, no session | `401 UNAUTHORIZED` | `401 UNAUTHORIZED` | **PASS** |
| `Q-13` | `POST /enrollments` route exports (out-of-spec `GET` removed, `FND-M04-04`) | Only `POST` + `runtime` | `POST,runtime` | **PASS** |
| `Q-14` | `POST /register-student` missing `Origin` | `403 FORBIDDEN` | `403 FORBIDDEN` | **PASS** |
| `Q-15` | `POST /register-student` empty body / malformed JSON | `400 VALIDATION_ERROR` (Indonesian) | `400 VALIDATION_ERROR` | **PASS** |
| `Q-16` | Registration rate limit `10/min/IP` | 10×`400`, 11th `429` + `retry-after` | `400`×10, `429`, `retry-after: 60` | **PASS** |
| `Q-17` | `tsc --noEmit` | exit 0 | exit 0 | **PASS** |
| `Q-18` | Node unit/regression suite | Pass | 45/45 pass | **PASS** |
| `Q-19` | Vitest UI suite | Pass | 2/2 pass | **PASS** |
| `Q-20` | `next build` | Success; routes present | exit 0; 20 routes incl. `/register`, `/api/v1/enrollments` | **PASS** |
| `Q-21` | No schema/migration change (`src/db` diff, `_journal.json`) | 0 lines; entries empty | 0 lines; `entries: []` | **PASS** |

### 3.2 Static source review cases

| Case | Scenario | Expected | Evidence | Status |
| :---: | :--- | :--- | :--- | :---: |
| `S-01` | Enrollment authorization order: CSRF → session → student role → rate limit → Zod → DB | Order enforced server-side | `src/app/api/v1/enrollments/route.ts:28-35` | **PASS (static)** |
| `S-02` | `studentId` derived from session only; no client `studentId`/`classId` accepted | Session-derived | `route.ts:39-42`; schema strips unknown; `Q-04` | **PASS** |
| `S-03` | Code row lock + transactional increment | `FOR UPDATE`, single transaction, increment after insert/update | `src/modules/classroom/enrollment.ts:50,92,114-126` | **PASS (static)** |
| `S-04` | Archived class rejected with generic `INVALID_CLASS_CODE` | Rejected, no class-state leak | `enrollment.ts:58-64`; `register-student/route.ts:74-82,124-131` | **PASS (static)** |
| `S-05` | Duplicate active membership → `409`, no `used_count` increment | Conflict before insert; conflict-safe insert/update; increment only after success | `enrollment.ts:66-70,92-118,124` | **PASS (static)** |
| `S-06` | Re-enrollment after removal (`DEC-M04-03`) reactivates same row + increments | Conditional `UPDATE ... status='removed'`; increment | `enrollment.ts:103-115` | **PASS (static)** |
| `S-07` | Response shape `{ classId, className, joinedAt }`; no code/secret exposed | No code in response | `enrollment.ts:121-125`; route `Response.json({ data: result }, 201)` | **PASS (static)** |
| `S-08` | Error envelope generic for invalid/expired/full/archived code | Same `INVALID_CLASS_CODE` message | `src/lib/errors.ts:47-51`; `enrollment.ts:54-64` | **PASS (static)** |
| `S-09` | `register-student` transaction re-checks code + class under lock; compensating delete | Re-check present; delete on failure | `register-student/route.ts:109-152` | **PARTIAL (see `DEF-C04-02-01`) |
| `S-10` | Audit calls wired (`STUDENT_ENROLLED`, `STUDENT_REGISTERED`) | Wired; sanitized | `route.ts:49-54`; `register-student/route.ts:145-150`; `audit.ts:11` | **PARTIAL/BLOCKED** (`audit_logs` absent) |
| `S-11` | UI: `/register` + `/dashboard` join form, Indonesian labels, disabled/loading, alerts, described-by, keyboard-reachable controls | Present | `register/page.tsx`; `register-student-form.tsx`; `join-class-form.tsx`; `dashboard/page.tsx`; `dashboard/{loading,error}.tsx` | **PASS (static)** |
| `S-12` | Enrolled-class list scoped to session student, active memberships only | SQL predicates `studentId` + `status='active'` | `src/modules/classroom/membership.ts:12-37` | **PASS (static)** |

### 3.3 Blocked runtime cases (require isolated DB)

| Case | Scenario | Expected | Status |
| :---: | :--- | :--- | :---: |
| `D-01` | Authenticated student enrolls with valid active code | `201`; active `class_members` row; `used_count` +1 in same transaction | **BLOCKED** |
| `D-02` | Enrollment persists correct `classId`/`studentId`/`joinedViaCodeId` | Row matches code's class and session student | **BLOCKED** |
| `D-03` | Nonexistent code | `400 INVALID_CLASS_CODE`, no membership/count change | **BLOCKED** |
| `D-04` | Inactive/revoked code | `400 INVALID_CLASS_CODE` | **BLOCKED** |
| `D-05` | Expired code | `400 INVALID_CLASS_CODE` | **BLOCKED** |
| `D-06` | Code at `max_uses` | `400 INVALID_CLASS_CODE` | **BLOCKED** |
| `D-07` | Archived class with active code | `400 INVALID_CLASS_CODE`, no membership | **BLOCKED** |
| `D-08` | Duplicate active enrollment | `409 CONFLICT`, `used_count` unchanged | **BLOCKED** |
| `D-09` | Repeated identical requests | One membership; second `409`; count incremented once | **BLOCKED** |
| `D-10` | Concurrent enrollments at `max_uses=1` | Exactly one `201`; cap never exceeded | **BLOCKED** |
| `D-11` | Concurrent re-enrollment / cross-code duplicate race | No duplicate active rows; single count increment | **BLOCKED** |
| `D-12` | Re-enrollment after removal (`DEC-M04-03`) | Same row reactivated; `used_count` incremented; student regains access | **BLOCKED** |
| `D-13` | Student joins multiple classes with different codes | Both memberships active | **BLOCKED** |
| `D-14` | Teacher/Admin calls `POST /enrollments` | `403 FORBIDDEN` | **BLOCKED** |
| `D-15` | Inactive/suspended student | `403 FORBIDDEN` | **BLOCKED** |
| `D-16` | Session-derived enrollment only (body `studentId` of another student) | Other student not enrolled | **BLOCKED** |
| `D-17` | Enrollment rate limit `10/min/user` (authenticated) | 11th request `429 RATE_LIMITED` | **BLOCKED** |
| `D-18` | Registration valid flow: new user + membership + `used_count` + cookies | `201`; atomic; no orphan on failure | **BLOCKED** |
| `D-19` | Registration duplicate email | `409 CONFLICT` | **BLOCKED** |
| `D-20` | Registration rollback: code becomes invalid after signup | User deleted; `400 INVALID_CLASS_CODE`; no orphan/session | **BLOCKED** |
| `D-21` | FK integrity / invalid references | DB constraints enforced | **BLOCKED** |
| `D-22` | Audit rows (`STUDENT_ENROLLED`, `STUDENT_REGISTERED`) | Rows in `audit_logs` | **BLOCKED** (`C01-03C`) |

### 3.4 UI/accessibility runtime cases

| Case | Scenario | Status |
| :---: | :--- | :---: |
| `U-01` | `/register` renders and submits in browser; loading/success/error states | **BLOCKED** (no Playwright/browser session) |
| `U-02` | `/dashboard` join form refreshes enrolled classes after success | **BLOCKED** |
| `U-03` | Mobile/tablet/desktop responsive layout | **NOT RUN** |
| `U-04` | Axe/keyboard/screen-reader accessibility | **BLOCKED** (no axe) |
| `U-05` | Static label/aria/role review | **PASS (static, `S-11`)** |

## 4. Acceptance Criteria Mapping

| # | Criterion | Result | Evidence |
| :---: | :--- | :---: | :--- |
| 9 | Valid code creates active membership and increments `usedCount` in one transaction | **BLOCKED** | Static `S-03`; `D-01` blocked |
| 10 | Invalid/expired/inactive/max-uses code → `400 INVALID_CLASS_CODE`, no membership | **BLOCKED** | Static `S-04`/`S-08`; `D-03`–`D-07` blocked; pure `Q-06` pass |
| 11 | Duplicate active enrollment → `409`, `usedCount` unchanged | **BLOCKED** | Static `S-05`; `D-08`/`D-09` blocked |
| 12 | Concurrent enrollments never exceed `max_uses` | **BLOCKED** | Static `S-03`/`S-05`; `D-10`/`D-11` blocked |
| 13 | Enrollment student-only; `studentId` from session | **PARTIAL** | `Q-04`, `Q-12`, `S-01`, `S-02` pass; role matrix runtime `D-14`/`D-15` blocked |
| 16 (C04-02) | IDOR/cross-class denial; no data leakage | **PARTIAL** | Static `S-02`/`S-07`; runtime `D-16` blocked |
| 17 (C04-02) | `401` unauthenticated; `403` wrong role/inactive | **PARTIAL** | `Q-12` verified `401`; `403` role/inactive runtime `D-14`/`D-15` blocked; route order static `S-01` |
| 18 | CSRF origin check on state-changing endpoints | **PASS** | `Q-08`, `Q-10`, `Q-11`, `Q-14` |
| 19 (C04-02) | Rate limits: enrollment `10/min/user`, registration `10/min/IP` | **PARTIAL** | Registration `Q-16` PASS; enrollment limiter retained in code (`route.ts:31`) but authenticated `429` `D-17` blocked |
| 20 | Zod validation; unknown fields never persisted | **PASS** | `Q-02`–`Q-05`; `Q-15`; `S-02` |
| 21 | Security events audited or explicitly waived | **BLOCKED** | `audit_logs` absent (`C01-03C`); calls wired (`S-10`); no explicit `C04-02` audit waiver recorded (`DEF-C04-02-02`) |
| 22 | User-facing copy/labels/errors Indonesian | **PASS** | `Q-09`, `Q-15`; static UI `S-11` |
| 23 | Loading, empty, error states exist | **PASS (static)** | `dashboard/loading.tsx`, `dashboard/error.tsx`, loading buttons, alerts, empty state; browser `U-01`–`U-04` blocked |
| 24 | `pnpm typecheck`, test, test:ui, build pass | **PASS** | `Q-17`–`Q-20` |
| 25 | Live DB behavior verified on isolated Neon branch | **BLOCKED** | `BLK-M01-03`; `_journal.json` `entries: []` |
| 26 | No unresolved Critical/High Code Review findings | **NOT RUN** | Code Review not started (Test Mode only) |

## 5. Regression Results

| Regression Area | Method | Result |
| :--- | :--- | :---: |
| Existing auth/RBAC/security suites | Node test run `Q-18` | **PASS** (all 38 baseline tests pass) |
| C04-01 schema/code-generator tests | Node test run `Q-18` | **PASS** (7 tests) |
| UI navigation tests | Vitest `Q-19` | **PASS** (2 tests) |
| C03 dashboards runtime | Requires DB/session | **BLOCKED** |
| C04-01 class endpoints runtime | Requires DB (`DEF-C04-01-03` open) | **BLOCKED** |
| Cross-cutting `errors.ts` change on C04-01 CSRF | Unit `T-C04-02-06` (`Q-08`); C04-01 route probes not re-run this session | **PASS (unit)** / `C04-01` re-test not performed |
| Build/type contract | `tsc`, `next build` | **PASS** |

## 6. Defects and Findings

| ID | Severity | Description | Blocking | Recommended Fix |
| :---: | :---: | :--- | :---: | :--- |
| `DEF-C04-02-01` | Low | `register-student` compensating delete `await db.delete(users).where(...)` (`src/app/api/v1/auth/register-student/route.ts:151`) is unguarded: if the cleanup delete itself fails, it masks the original transaction error and can leave an orphan user (no rollout would create membership, but account remains). Residual risk `RISK-M04-10`; no live rollback test. | no | Wrap compensating delete in try/catch (log sanitized failure, rethrow original); verify rollback with `D-20` on isolated DB |
| `DEF-C04-02-02` | Low (governance/test evidence) | Acceptance criterion 21 (`REQ-M04-09` audit) cannot be verified: `audit_logs` absent (`C01-03C`), `recordAuditEvent` no-op. `C04-02-AUTHORIZATION.md` §4 records the constraint but does not explicitly waive the `C04-02` test gate (unlike `C04-01`'s explicit waiver in `M04-PLAN-APPROVAL.md` §2). | no for implementation; yes for criterion 21 | Implement `C01-03C` or record an explicit human-owner waiver for `C04-02` criterion 21; run `D-22` once table exists |
| `DEF-C04-02-03` | Info | CSRF origin check runs before session resolution (`src/app/api/v1/enrollments/route.ts:28-30` and `register-student/route.ts:41-45`), so an unauthenticated request with missing/untrusted `Origin` returns `403 FORBIDDEN` (CSRF) rather than `401 UNAUTHORIZED`; trusted-origin unauthenticated returns `401` (`Q-12`). Matches `T-M04-18` expectation, but literal `T-M04-16` "unauthenticated → 401" depends on request headers. | no | Record precedence decision (CSRF-before-auth) in API/security documentation; keep tests header-explicit |
| `DEF-C04-02-04` | Info | Archived-class check in `enrollWithClassCode` (`enrollment.ts:58-64`) reads `classes.is_active` without locking the class row; a concurrent archive committed between the read and membership insert could still enroll into the just-archived class (no approved rule/lock specified for this race). | no | If strict archive exclusion is required, lock/condition the class row (`FOR SHARE` or conditional update check) and add a concurrency test |

No Critical or High defects found in executed/static checks. No mandatory criterion observed to FAIL.

## 7. Environment Limitations

- `BLK-M01-03`: no isolated Neon branch; `DATABASE_URL` absent; `src/db/migrations/meta/_journal.json` `entries: []` (no migration applied). All DB-backed runtime cases `D-01`–`D-22` and session/role-matrix tests are `BLOCKED`.
- `C01-03C` (`audit_logs`) absent: `recordAuditEvent` is a sanitized no-op.
- No Playwright / `@axe-core/playwright`: browser/E2E/responsive/a11y runtime checks (`U-01`–`U-04`) `BLOCKED`/`NOT RUN`.
- No `lint` script/eslint dependency: lint `NOT RUN`.
- `C04-01` remains `NOT APPROVED` and its defects `DEF-C04-01-02`/`-03`/`-04` open; not re-tested here.

## 8. Final QA Verdict

**`BLOCKED`**

- Executed checks: 21/21 local cases PASS (typecheck, 45 node tests, 2 vitest tests, build, 15 pure assertions, route-handler CSRF/auth/validation probes, registration rate-limit probe).
- Static review: core flow, authorization ordering, conflict/cap handling, archived-class rejection, re-enrollment (`DEC-M04-03`), response secrecy, and UI structure conform to the approved specification; findings are Low/Info only.
- Mandatory criteria 9, 10, 11, 12 (core enrollment persistence/atomicity/concurrency), criterion 21 (audit), and criterion 25 (live DB) cannot be verified without an isolated Neon database and migration (`BLK-M01-03`). Criterion 24 and 18 pass; 13/16/17/19 are partial pending DB execution.
- Verdict is **not `PASS`** because mandatory DB-backed criteria are unverified. Verdict is **not `FAIL`** because no executed or static check produced a mandatory criterion failure; the blocker is environmental.
- Do not start Code Review Mode automatically. Await explicit human instruction.
