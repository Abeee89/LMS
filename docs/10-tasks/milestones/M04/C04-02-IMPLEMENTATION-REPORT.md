# Chapter Implementation Report: `C04-02` — Student Enrollment

- **Milestone**: `M04` — Classroom Management
- **Chapter**: `C04-02` — Student Enrollment
- **Date**: 2027-01-01
- **Status**: Implemented — **READY FOR TEST**
- **Authorization**: `C04-02-AUTHORIZATION.md` (human owner waiver of `C04-01` closure gate for `C04-02` only; `C04-02` Build Mode authorized 2027-01-01; `C04-01` remains **NOT APPROVED**)
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); changes uncommitted in the worktree

## 1. Summary

Implemented the approved `C04-02` Student Enrollment scope on the adopted baseline (`DEC-M04-06`). Hardened the atomic enrollment flow (`POST /api/v1/enrollments`): the class-code row is locked `FOR UPDATE`, the code is validated for active/expiry/`max_uses`, archived classes are rejected with the generic `INVALID_CLASS_CODE` error, duplicate active membership returns `409 CONFLICT`, and the `used_count` increment occurs only after a successful insert/reactivation inside the same transaction. Re-enrollment after removal follows approved `DEC-M04-03` (reactivates the same `class_members` row and increments `used_count`). Removed the out-of-spec `GET /api/v1/enrollments` handler (`FND-M04-04`). Hardened `POST /api/v1/auth/register-student` (archived-class rejection, in-transaction class re-check, duplicate-email race → `409`, safe JSON parsing, compensating delete preserved). Delivered the student enrollment UI: public `/register` page (account creation with class code) and the existing-student join form plus enrolled-class list on `/dashboard`, with Indonesian loading/error/empty/success states. Mapped CSRF `OriginNotAllowedError` to `403 FORBIDDEN` in `toErrorResponse` (required for `C04-02` criterion 18; also addresses `DEF-C04-01-01` at the shared mapper).

## 2. Tasks Completed

- `T-C04-02-01` — `POST /api/v1/enrollments` atomic flow reviewed/hardened: code row lock (`FOR UPDATE`), `isClassCodeUsable` guard (active/expiry/`max_uses`), archived-class rejection, duplicate active → `409`, insert via `onConflictDoNothing` + reactivation via conditional `UPDATE ... WHERE status='removed'`, `used_count` increment only on success inside one transaction; audit call (`STUDENT_ENROLLED`).
- `T-C04-02-02` — `DEC-M04-03` re-enrollment resolved in service: `decideMembershipAction` (`create` / `reactivate` / `conflict`); removed row reactivated with new `joinedViaCodeId`/`joinedAt`, `used_count` incremented; unit tests `T-C04-02-04`/`05`.
- `T-C04-02-03` — `register-student` reviewed/hardened: archived class rejected in pre-check and re-checked inside the transaction; duplicate-email race mapped to `409 CONFLICT`; malformed JSON → `400 VALIDATION_ERROR`; compensating user delete preserved on transaction failure (cascades sessions/accounts via FKs).
- `T-C04-02-04` — Student enrollment UI (`DEC-M04-08`): `/register` page + `RegisterStudentForm`; `/dashboard` join card `JoinClassForm` + enrolled classes list + empty/error/loading states; login page link to `/register`. Indonesian copy, disabled-while-submitting, inline alerts, accessible labels/described-by, keyboard-friendly controls.
- `T-C04-02-05` — Out-of-spec `GET /api/v1/enrollments` handler removed (`FND-M04-04` closed); route module exports only `POST` and `runtime`.

## 3. Files Created

- `src/modules/classroom/enrollment-messages.ts` — pure Indonesian error-message mapper shared by enrollment forms.
- `src/modules/classroom/membership.ts` — `listActiveStudentClasses` (student-scoped active memberships with subject/teacher names).
- `src/components/classroom/register-student-form.tsx` — client registration form (name, email, password, class code) posting to `/api/v1/auth/register-student`.
- `src/components/classroom/join-class-form.tsx` — client existing-student join form posting to `/api/v1/enrollments`.
- `src/app/register/page.tsx` — public student registration page.
- `src/app/(app)/dashboard/loading.tsx` — student dashboard loading skeleton.
- `src/app/(app)/dashboard/error.tsx` — student dashboard error boundary (Indonesian copy).
- `test/classroom-c04-02.test.mjs` — 7 unit tests (`T-C04-02-01`–`07`).
- `docs/10-tasks/milestones/M04/C04-02-AUTHORIZATION.md` — human owner waiver + `C04-02` authorization record.
- `docs/10-tasks/milestones/M04/C04-02-IMPLEMENTATION-REPORT.md` — this report.

## 4. Files Modified

- `src/modules/classroom/enrollment.ts` — transactional enrollment rewritten with pure helpers `isClassCodeUsable` and `decideMembershipAction`; archived-class check; concurrency-safe insert/reactivate; code increment after success.
- `src/app/api/v1/enrollments/route.ts` — `POST` hardened (safe JSON parse, Zod error mapping, audit event); `GET` handler removed.
- `src/app/api/v1/auth/register-student/route.ts` — archived-class checks, duplicate-email race → `409`, safe JSON parse, shared `isClassCodeUsable` helper.
- `src/lib/errors.ts` — `OriginNotAllowedError` mapped to `403 FORBIDDEN` in `toErrorResponse` (cross-cutting fix required by `C04-02` CSRF criterion; also addresses `DEF-C04-01-01`).
- `src/modules/auth/audit.ts` — added `STUDENT_ENROLLED` action.
- `src/app/(app)/dashboard/page.tsx` — replaced placeholder with join form, enrolled classes list, empty/error states.
- `src/app/login/page.tsx` — added link to `/register`.
- `package.json` — `test` script includes `test/classroom-c04-02.test.mjs`.
- `docs/04-api/API-SPEC.md` — amended `register-student` and `POST /api/v1/enrollments` validation/error notes (`DEC-M04-03`, archived class, no `GET`).
- `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` — enrollment row enforcement notes updated.
- `docs/10-tasks/milestones/M04/M04-{IMPLEMENTATION-PLAN,CHAPTER-MAP,TASK-BREAKDOWN}.md` — `C04-02` authorization status recorded.
- `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md` — `C04-02` authorization and Build entries.

## 5. Implementation Details

- **Business rules implemented**: student-only enrollment (`requireRoleSession(session, ["student"])`); `studentId` always derived from session and client-supplied fields stripped by Zod; class code trimmed/uppercased `^[A-Z0-9]{6,16}$` and validated before any DB access (malformed → `400 VALIDATION_ERROR`); code must be active, unexpired, and under `max_uses` (`class_codes.max_uses` is the only cap — no class-level capacity approved); archived class rejected with generic `INVALID_CLASS_CODE` (no class state disclosure); duplicate active membership → `409 CONFLICT`; removed member re-enrolled per `DEC-M04-03` (same row reactivated, `used_count` incremented); multiple-class membership allowed; no teacher approval step (not approved).
- **Security controls**: CSRF origin check on both POST routes mapped to `403`; rate limits `10/min/user` on enrollment and `10/min/IP` on registration; generic `INVALID_CLASS_CODE` message for nonexistent/inactive/expired/full/archived codes (no enumeration signal); no class codes returned in any enrollment response; Redis-less in-memory limiter limitation unchanged (`DEC-M02-04`); audit calls sanitized (`STUDENT_ENROLLED`, `STUDENT_REGISTERED`).
- **Concurrency/transactions**: `SELECT ... FOR UPDATE` on the code row serializes same-code enrollments; membership insert uses `ON CONFLICT DO NOTHING` and reactivation uses conditional `UPDATE ... WHERE status='removed'`; if no row is produced the transaction throws `409` and rolls back before incrementing `used_count`. The DB `class_codes_usage_check` constraint remains the backstop.
- **Database**: no schema change, no migration. Existing `classes`, `class_codes`, `class_members`, `users` used as-is (`C01-03A`). `audit_logs` remains absent (`C01-03C`).
- **UI**: `/register` uses the wireframe fields/labels/helper text and submitting label "Memverifikasi Kode Kelas..."; `/dashboard` shows the join card, active enrolled classes, and the approved empty-state copy "Belum terdaftar di kelas mana pun. Masukkan kode kelas dari guru Anda.".

## 6. Tests Executed

| Check | Command / Method | Result |
| :--- | :--- | :---: |
| TypeScript validation | `.\node_modules\.bin\tsc.cmd --noEmit` | PASS (exit 0) |
| Unit/regression node tests | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs test/classroom-c04-02.test.mjs` | PASS — 45 tests, 45 pass, 0 fail (38 baseline + 7 new `T-C04-02-01`–`07`) |
| UI unit tests | `.\node_modules\.bin\vitest.cmd run` | PASS — 1 file, 2/2 tests |
| Production build | `cmd /c ".\node_modules\.bin\next.cmd build"` | PASS; route manifest includes `/register` and `/api/v1/enrollments` |
| Handler runtime probes (temp script outside repo, no DB) | `POST /api/v1/enrollments`: missing origin → `403 FORBIDDEN`; bad origin → `403 FORBIDDEN`; trusted origin no session → `401 UNAUTHORIZED`; module exports only `POST`/`runtime` (no `GET`). `POST /api/v1/auth/register-student`: missing origin → `403 FORBIDDEN`; empty body → `400 VALIDATION_ERROR`; malformed JSON → `400 VALIDATION_ERROR` | PASS |
| Live DB / integration / concurrency | Not executed — no isolated Neon branch (`BLK-M01-03`), migration journal empty | BLOCKED |
| Browser/E2E/a11y | Not executed — no Playwright/axe | BLOCKED |
| Lint | Not executed — no `lint` script/eslint dependency present | NOT RUN |

## 7. Known Issues

- `BLK-M01-03`: no isolated Neon database and `_journal.json` empty — live enrollment atomicity, `409` duplicate, re-enrollment `DEC-M04-03`, archived-class, and `max_uses=1` concurrency tests remain `BLOCKED`; only pure helper and handler-level (no DB) checks were executed.
- `C01-03C` (`audit_logs`) absent: `recordAuditEvent` remains a sanitized no-op; `REQ-M04-09` cannot be verified on live rows.
- `C04-01` remains **NOT APPROVED** (waiver applies to `C04-02` only); `DEF-C04-01-02` (`/codes` auth ordering), `DEF-C04-01-03` (DB), `DEF-C04-01-04` (route tests), and Code Review `BLOCKED` remain open on `C04-01`. The shared `errors.ts` CSRF mapping change also affects `C04-01` routes but `C04-01` was not re-tested or re-reviewed.
- No Playwright/axe/eslint; responsive/a11y/browser verification `BLOCKED`/`NOT RUN`.
- `register-student` still creates the auth user outside the transaction (Better Auth `signUpEmail`) with a compensating delete; residual failure window remains if the compensating delete itself fails (documented risk `RISK-M04-10`).

## 8. Documentation Updated

- `docs/10-tasks/milestones/M04/C04-02-AUTHORIZATION.md` — new waiver/authorization record.
- `docs/10-tasks/milestones/M04/C04-02-IMPLEMENTATION-REPORT.md` — this report.
- `docs/04-api/API-SPEC.md` — enrollment and registration validation/error amendments.
- `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` — enrollment row notes.
- `docs/10-tasks/milestones/M04/M04-{IMPLEMENTATION-PLAN,CHAPTER-MAP,TASK-BREAKDOWN}.md` — `C04-02` authorization recorded.
- `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md` — authorization + Build entries.
- No schema/data dictionary change; `C04-01-APPROVAL.md` (`REJECTED` / `NOT APPROVED`) left unchanged.

## 9. Deviations from Approved Planning

- **`GET /api/v1/enrollments` removed** per `T-C04-02-05` (`FND-M04-04`); API-SPEC never listed it.
- **Archived-class rejection** uses `400 INVALID_CLASS_CODE` (generic) rather than a distinct error; the approved spec states only "active ... classCode" and requires avoiding classroom enumeration signals (`SEC-M04-04`).
- **Shared CSRF error mapping** in `src/lib/errors.ts` touched beyond `C04-02` files because `C04-02` criterion 18 requires CSRF rejection to return `403 FORBIDDEN`; recorded as cross-cutting and `DEF-C04-01-01`-related.
- **Reactivation refreshes `joinedAt`** to the new join timestamp (approved `DEC-M04-03` only requires reactivating the same row and incrementing `used_count`).
- **`/register` and `/dashboard` join UI implemented** under `DEC-M04-08` authorization; `/dashboard` remains enrollment-focused pending `C03-05`.

## 10. Acceptance Criteria Status (Build self-check)

- [x] Criterion 9 — valid code creates active membership + `used_count` increment in one transaction (code review of service; live DB BLOCKED).
- [x] Criterion 10 — invalid/expired/inactive/archived/max-uses code → `400 INVALID_CLASS_CODE`, no membership (service logic + unit helpers; live DB BLOCKED).
- [x] Criterion 11 — duplicate active enrollment → `409 CONFLICT`, count unchanged (pre-check + conflict-safe insert; live DB BLOCKED).
- [x] Criterion 12 — row lock + conditional insert/update + DB check constraint (live concurrency test BLOCKED).
- [x] Criterion 13 — student-only route; `studentId` from session; body `studentId` stripped (`T-C04-02-02`).
- [x] Criterion 16 (C04-02 portion) — self-only enrollment; no cross-class data exposure.
- [x] Criterion 17 (C04-02 portion) — `401` unauthenticated probe verified; `403` wrong role/inactive via `requireRoleSession` (session-handler tests BLOCKED without DB).
- [x] Criterion 18 — CSRF `403` verified by handler probe; unit test `T-C04-02-06`.
- [x] Criterion 19 (C04-02 portion) — `10/min/user` enrollment limiter retained; `10/min/IP` registration limiter retained.
- [x] Criterion 20 — Zod validation on all inputs; malformed JSON → `400`.
- [ ] Criterion 21 — `audit_logs` absent; calls wired (`STUDENT_ENROLLED`, `STUDENT_REGISTERED`), cannot be verified until `C01-03C`.
- [x] Criterion 22 — Indonesian copy and errors (`T-C04-02-07`).
- [x] Criterion 23 — loading/empty/error/success states in enrollment UI.
- [x] Criterion 24 — typecheck, node tests, UI tests, build pass (see §6).
- [ ] Criterion 25 — live DB verification `BLOCKED` (`BLK-M01-03`).
- [ ] Criterion 26 — Code Review not yet performed (next gate after Test `PASS`).

## 11. Readiness

- **Readiness status**: **READY FOR TEST** — Build Mode stops here; do not start Test Mode automatically.
- **Next gate**: Test Mode against `test/test_C04-02.md`, producing `C04-02-TEST-REPORT.md`; live DB/concurrency tests remain `BLOCKED` until `BLK-M01-03` is resolved.
