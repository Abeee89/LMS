# Milestone M02 Test & Verification Plan

> [!IMPORTANT]
> **Execution Status**: **C02-01 Test Mode executed 2026-12-25 — `T-M02-01`/`T-M02-02` FAIL; `C02-02` Test Mode executed 2026-12-26 — `T-M02-03`–`T-M02-05` FAIL (implementation absent, entry gate blocked); `C02-03` Test Mode executed 2026-12-27 — `T-M02-06`–`T-M02-10` FAIL (implementation absent, entry gate blocked; live DB BLOCKED) + Code Review 2026-12-27 — REJECTED; `C02-04` Test Mode executed 2026-12-27 — `T-M02-11`–`T-M02-13` FAIL (implementation absent, entry gate blocked, `C02-03` not approved; live DB BLOCKED) + Code Review 2026-12-27 — CHANGES REQUIRED; `C02-05` Test Mode executed 2026-12-28 — `T-M02-14`–`T-M02-17` FAIL, Code Review 2026-12-28 — REJECTED (implementation/report absent, entry gate blocked), closure 2026-12-28 — REJECTED (`C02-06` not authorized); `C02-06` Build Mode entry check 2026-12-28 — BLOCKED at approval gate; `C02-06` Test Mode executed 2026-12-28 — `T-M02-18`–`T-M02-24` FAIL/NOT RUN/BLOCKED, verdict BLOCKED (entry gate unmet, implementation/report absent; `DEF-C02-06-01` Critical, `DEF-C02-06-02`–`06` High, `DEF-C02-06-07` Medium); `C02-06` Code Review 2026-12-28 — REJECTED (`FND-C02-06-01` Critical, `FND-C02-06-02`–`06` High, `FND-C02-06-07` Medium, `FND-C02-06-08` Informational); `M02` closure evaluation 2026-12-28 — REJECTED (M02 NOT COMPLETE; `M03` Plan Mode NOT AUTHORIZED).** See `C02-01-TEST-REPORT.md`–`C02-06-TEST-REPORT.md`, `C02-05-APPROVAL.md`, `MILESTONE-CLOSURE.md`. No test may be marked `PASS` without execution evidence.

## 1. Test Environment Rules

- Use only an isolated Neon development/test branch or local PostgreSQL with approved schema; never production or staging data.
- Never commit secrets or print connection strings, session tokens, passwords, or `BETTER_AUTH_SECRET`; `.env` stays ignored.
- Tests requiring live DB, browser runtime, cookies, or credentials are `BLOCKED` if unavailable — never skipped silently or reported as passed.
- Auth tests use disposable users/classes/codes on the isolated branch; no production auth data.
- No source edits during Test Mode; defects return to Build Mode.

## 2. Required Test Matrix

| Test ID | Chapter | Category | Procedure / Expected Evidence | Pass Criterion | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| `T-M02-01` | `C02-01` | Better Auth mapping | Inspect ADR-006 and field-mapping table for `users`/`sessions` → Better Auth models. | Every Better Auth required field mapped or explicit approved schema addendum; no invented columns. | **FAIL** |
| `T-M02-02` | `C02-01` | Driver compatibility | Review ADR-006 driver recommendation (`neon-http` vs `neon-serverless`/`pg`). | Transaction capability requirement addressed; no unapproved dependency implied. | **FAIL** |
| `T-M02-03` | `C02-02` | Auth env validation | Run env validator with missing/short `BETTER_AUTH_SECRET`, invalid `BETTER_AUTH_URL`/`APP_ORIGIN`, valid placeholders. | Fail-fast; no secret in error output. | **FAIL** |
| `T-M02-04` | `C02-02` | Typecheck & handler resolution | Run `pnpm typecheck` and Better Auth handler route resolution. | Zero TS errors; route compiles. | **FAIL** (baseline typecheck PASS; handler route absent) |
| `T-M02-05` | `C02-02` | Cookie/CSRF config inspection | Verify `HttpOnly`, `Secure` (prod), `SameSite=Lax`, trusted origin config. | Matches `AUTH-RBAC.md` §1–§2. | **FAIL** (no auth config exists) |
| `T-M02-06` | `C02-03` | Student registration | `POST /api/v1/auth/register-student` with valid name/email/password/active code. | `201`, user `role=student`, `class_members` row, `used_count+1`, session cookie set. | **FAIL** (route/service absent) |
| `T-M02-07` | `C02-03` | Invalid class codes | Register with unknown, expired, disabled, and full (`used_count=max_uses`) codes. | `400 INVALID_CLASS_CODE`; no user/membership created. | **FAIL** (registration absent) |
| `T-M02-08` | `C02-03` | Duplicate email | Register existing email. | `409 CONFLICT`; no duplicate user. | **FAIL** (registration absent) |
| `T-M02-09` | `C02-03` | Login/logout/session | Sign in, access protected route, sign out, reuse cookie. | Login `200` + cookie; logout invalidates session; reused cookie → `401`. | **FAIL** (no C02-03 workflow; live BLOCKED) |
| `T-M02-10` | `C02-03` | Inactive/suspended user | Set `users.status='inactive'`/`suspended`; attempt access. | `403 FORBIDDEN`; sessions revoked on deactivation. | **FAIL** (no status enforcement; live BLOCKED) |
| `T-M02-11` | `C02-04` | Role matrix | Exercise `requireRole` for admin/teacher/student against protected endpoint classes. | Allowed role passes; disallowed → `403`; no session → `401`. | **FAIL** (no `src/lib/rbac.ts`; `requireRole`/`SessionUser` absent) |
| `T-M02-12` | `C02-04` | Ownership isolation | Teacher A accesses Teacher B's class/code/member data. | `403 FORBIDDEN`. | **FAIL** (no ownership helper; `src/modules/` absent) |
| `T-M02-13` | `C02-04` | Student class isolation | Student reads class/module data for class with active vs removed membership. | Active allowed; removed/non-member → `403`. | **FAIL** (no `class_members` guard; live DB BLOCKED `BLK-M01-03`) |
| `T-M02-14` | `C02-05` | Code generation | Generate codes for a class many times. | 8-char uppercase alphanumeric; all unique; DB unique constraint satisfied; CSPRNG source. | **FAIL** (no `src/modules/classroom/class-codes.ts`, no `/api/v1/classes*` route; CSPRNG generator absent) |
| `T-M02-15` | `C02-05` | Code lifecycle | Test expiry, `max_uses`, deactivate, rotation (`deactivatePrevious`). | Expired/inactive/cap-reached rejected; rotation deactivates old code. | **FAIL** (no code lifecycle service/route) |
| `T-M02-16` | `C02-05` | Enrollment atomicity | Enroll student at cap boundary, duplicate enrollment, concurrent attempts. | Cap never exceeded (`used_count` check); duplicate → `409`; rollback on failure. | **FAIL** (no enrollment service/route; `src/db/index.ts` uses non-transactional `neon-http`; live DB BLOCKED `BLK-M01-03`) |
| `T-M02-17` | `C02-05` | Scoped class listing | `GET /api/v1/classes` as teacher/student/admin. | Teacher sees own; student sees enrolled; admin sees all. | **FAIL** (no `src/app/api/v1/` routes; no ownership guards) |
| `T-M02-18` | `C02-06` | Rate limiting | Exceed `10/min/IP` sign-in and register-student; `30/min/user` code creation; `10/min/user` enrollment. | `429 RATE_LIMITED` with `Retry-After`. | **NOT RUN** |
| `T-M02-19` | `C02-06` | CSRF origin check | Mutation with missing/mismatched `Origin`/`Referer`. | `403 FORBIDDEN`. | **NOT RUN** |
| `T-M02-20` | `C02-06` | Account enumeration | Invalid-credential and unknown-email login responses. | Identical generic `401` response. | **NOT RUN** |
| `T-M02-21` | `C02-06` | Secret leakage scan | Inspect logs, errors, responses, client bundle for secrets/tokens/passwords. | No leakage. | **NOT RUN** |
| `T-M02-22` | `C02-06` | Audit logging | Trigger role change, deactivation, code creation, login failure. | `audit_logs` rows written with non-sensitive metadata. | **NOT RUN** |
| `T-M02-23` | `C02-06` | Security checklist | Verify `SECURITY-CHECKLIST.md` §1–§3, §5, §9 for M02 scope. | All applicable items verified or explicitly waived. | **NOT RUN** |
| `T-M02-24` | `C02-06` | Regression | Run full `pnpm typecheck` and `pnpm test` suite. | Zero regressions. | **NOT RUN** |

## 3. Blocked/Environment-Dependent Tests

- Live DB-backed tests (`T-M02-06`–`T-M02-17`, `T-M02-22`) require `BLK-M01-03` isolated Neon credentials + applied migrations (`C01-04`); otherwise `BLOCKED`.
- Cookie/browser E2E tests require Next.js runtime (`DEC-M02-02`) and approved test tooling; otherwise `BLOCKED`.
- Rate-limit tests (`T-M02-18`) require `DEC-M02-04` store decision; production Upstash behavior cannot be tested without authorized credentials (`BLOCKED`/`NOT RUN`).

## 4. Evidence Requirements

- Record exact commands, environment (isolated branch name/SHA without credentials), and observed output per test.
- Defects get IDs `DEF-C02-xx-01`, severity, reproduction; unresolved Critical/High findings block chapter approval.
- No test may be marked `PASS` without execution evidence.

## 5. Chapter Test Execution Summary

| Chapter | Test Report | Executed | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| `C02-01` | `C02-01-TEST-REPORT.md` | 2026-12-25 | **FAIL** | `T-M02-01`/`T-M02-02` FAIL (no `ADR-006`/mapping); env placeholder check FAIL (`DEF-C02-01-01`); baseline `pnpm typecheck`, `pnpm test` 13/13, `pnpm db:check` PASS; live DB BLOCKED (`BLK-M01-03`). |
| `C02-02` | `C02-02-TEST-REPORT.md` | 2026-12-26 | **FAIL** | Implementation absent (entry gate blocked Build); `T-M02-03`/`T-M02-04`/`T-M02-05` FAIL; auth env, handler, config, deps absent; baseline `tsc --noEmit` PASS, regression 13/13 PASS, `drizzle-kit check` PASS; live DB BLOCKED (`BLK-M01-03`). |
| `C02-03` | `C02-03-TEST-REPORT.md` | 2026-12-27 | **FAIL** | Implementation/report absent, entry gate unresolved; `T-M02-06`–`T-M02-10` FAIL; baseline `tsc --noEmit` PASS, 20/20 tests PASS, static secret scan PASS, `drizzle-kit check` PASS (placeholder env); live DB BLOCKED (`BLK-M01-03`); not ready for Code Review. |
| `C02-04` | `C02-04-TEST-REPORT.md` | 2026-12-27 | **FAIL** | Implementation/report absent, entry gate unresolved (`C02-03` `REJECTED`); `T-M02-11`–`T-M02-13` FAIL; baseline `tsc --noEmit` PASS, 20/20 tests PASS, static secret scan PASS, `drizzle-kit check` PASS (placeholder env); live DB BLOCKED (`BLK-M01-03`); not ready for Code Review. |
| `C02-05` | `C02-05-TEST-REPORT.md` | 2026-12-28 | **FAIL** | Implementation/report absent, entry gate blocked (`C02-04` `CHANGES REQUIRED`, no implementation); `T-M02-14`–`T-M02-17` FAIL; baseline `tsc --noEmit` PASS, 20/20 tests PASS, static secret scan PASS, `drizzle-kit check` PASS (placeholder env); live DB BLOCKED (`BLK-M01-03`); `C02-05-CODE-REVIEW.md` 2026-12-28 — **REJECTED** (`FND-C02-05-01` Critical, `FND-C02-05-02`–`05` High, `FND-C02-05-06` Medium, `FND-C02-05-07` Informational); `C02-05-APPROVAL.md` 2026-12-28 — **REJECTED** (closure not granted; remediation plan §4; `C02-06` not authorized). |
| `C02-06` | `C02-06-TEST-REPORT.md` | 2026-12-28 | **BLOCKED** | Entry gate unmet (`C02-06` Build Mode not authorized; `C02-05-APPROVAL.md` closure `REJECTED`, `C02-06` NOT AUTHORIZED); implementation/report absent; 37 cases (`T-C02-06-01`–`37`); `T-M02-18`–`T-M02-24` NOT RUN/BLOCKED; `DEF-C02-06-01` Critical, `DEF-C02-06-02`–`06` High, `DEF-C02-06-07` Medium; baseline `tsc --noEmit` exit 0, 20/20 tests PASS, static secret scan PASS, `drizzle-kit check` PASS (placeholder env); live DB BLOCKED (`BLK-M01-03`); not ready for Code Review. `C02-06-CODE-REVIEW.md` 2026-12-28 — **REJECTED** (`FND-C02-06-01` Critical, `FND-C02-06-02`–`06` High, `FND-C02-06-07` Medium, `FND-C02-06-08` Informational; not approved). `MILESTONE-CLOSURE.md` 2026-12-28 — **REJECTED** (M02 closure withheld; M02 NOT COMPLETE; `M03` Plan Mode NOT AUTHORIZED). |
