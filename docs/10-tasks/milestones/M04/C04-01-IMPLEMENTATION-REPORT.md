# Chapter Implementation Report: `C04-01` — Class CRUD

- **Milestone**: `M04` — Classroom Management
- **Chapter**: `C04-01` — Class CRUD
- **Date**: 2027-01-01
- **Status**: Implemented — **READY FOR TEST**
- **Authorization**: `M04-PLAN-APPROVAL.md` (human owner approval 2027-01-01; `C04-01` Build Mode authorized)
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); this chapter's changes are uncommitted in the worktree

## 1. Summary

Implemented the approved `C04-01` Class CRUD scope on top of the unapproved baseline adopted by `DEC-M04-06`: class creation now derives ownership exclusively from the session (`FND-M04-03` closed), reconciles `name` validation to the 2–120 character API contract, and creates the class and its initial CSPRNG class code atomically in one transaction. Added the approved class detail endpoint (`GET /api/v1/classes/:classId`, `DEC-M04-02`) with owner/admin/active-student scoping and owner-only active code visibility, and the bounded update/archive endpoint (`PATCH /api/v1/classes/:classId`, `DEC-M04-05`) supporting `name` update and `isActive: false` archive only (no hard delete, no reactivation). Reviewed and hardened the class-code route/service: collision retry now uses `ON CONFLICT DO NOTHING` inside the transaction so retries do not abort the PostgreSQL transaction, and previous codes are deactivated in the same transaction when `deactivatePrevious=true`. Delivered the Indonesian teacher UI for list, create form, class detail, `ClassCodeCard` (copy / regenerate with confirmation dialog and optional `maxUses`/`expiresAt`), rename/archive controls with confirmation, plus loading/error/empty/success states.

## 2. Tasks Completed

- `T-C04-01-01` — `POST /api/v1/classes` reconciled: ownership always `session.user.id` (admin included; client `teacherId` ignored); `name` min 2; class + initial code in one transaction; CSRF, session, role guard, rate limit, Zod, audit call.
- `T-C04-01-02` — `GET /api/v1/classes/:classId` implemented per `DEC-M04-02`; teacher owner/admin `200` with `activeCodes`; active-enrolled student `200` without codes; cross-owner/non-member `403`; missing `404`; invalid UUID `400`.
- `T-C04-01-03` — `/codes` route and code service reviewed: ownership guard, future-only `expiresAt`, `maxUses` 1–500, CSPRNG 8-char code, unique retry via `onConflictDoNothing` inside the transaction, atomic `deactivatePrevious`; audit call retained.
- `T-C04-01-04` — `PATCH /api/v1/classes/:classId` implemented per `DEC-M04-05`: rename `name` (2–120) and/or archive `isActive: false`; `isActive: true` rejected; `DELETE` not implemented; archive keeps codes and memberships; audit call.
- `T-C04-01-05` — `/teacher/classes` list + create form, `/teacher/classes/[classId]` detail, `ClassCodeCard`, rename/archive forms; Indonesian copy; loading/error/empty/success states; subjects read from seeded `subjects` table only (`DEC-M04-04`).
- `T-C04-01-06` — `recordAuditEvent` wired for class create/update/archive and existing code create (`CLASS_CREATED`, `CLASS_UPDATED`, `CLASS_ARCHIVED`, `CLASS_CODE_CREATED`); writer remains a sanitized no-op until `audit_logs` exists (`C01-03C`, waived for `C04-01` test evidence per `M04-PLAN-APPROVAL.md` §2).

## 3. Files Created

- `src/modules/classroom/class-lifecycle.ts` — class/code transactional services: `createClassWithInitialCode`, `createClassCode`, `updateClassName`, `archiveClass`, `listActiveClassCodes`.
- `src/app/api/v1/classes/[classId]/route.ts` — `GET` (detail) and `PATCH` (rename/archive) route handlers.
- `src/components/classroom/create-class-form.tsx` — client create-class form (name, seeded subject select, academic year) with loading/error/success states.
- `src/components/classroom/class-code-card.tsx` — client `ClassCodeCard`: active code display, copy, regenerate dialog with optional `maxUses`/`expiresAt`, confirmation warning.
- `src/components/classroom/update-class-form.tsx` — client rename form and archive confirmation dialog.
- `src/app/(app)/teacher/classes/[classId]/page.tsx` — teacher class detail page (session + ownership-scoped query).
- `src/app/(app)/teacher/classes/[classId]/loading.tsx` — detail loading skeleton.
- `src/app/(app)/teacher/classes/[classId]/error.tsx` — detail error boundary (Indonesian copy).
- `src/app/(app)/teacher/classes/loading.tsx` — list loading skeleton.
- `src/app/(app)/teacher/classes/error.tsx` — list error boundary (Indonesian copy).
- `test/classroom-c04-01.test.mjs` — 7 unit tests for `C04-01` schemas, ownership field stripping, code generator properties, normalization.
- `docs/10-tasks/milestones/M04/M04-PLAN-APPROVAL.md` — human approval, governance waivers, `DEC-M04-01`–`11` dispositions, `C04-01` authorization.
- `docs/10-tasks/milestones/M04/C04-01-IMPLEMENTATION-REPORT.md` — this report.

## 4. Files Modified

- `src/modules/classroom/validation.ts` — `classNameSchema` (2–120), `academicYearSchema`, `uuidSchema`, `createClassSchema` reconciled to spec, `updateClassSchema` (name and/or `isActive: false`).
- `src/modules/classroom/enrollment.ts` — removed `createClassCode` (moved to `class-lifecycle.ts`); enrollment logic untouched.
- `src/modules/auth/audit.ts` — added `CLASS_CREATED`, `CLASS_UPDATED`, `CLASS_ARCHIVED` action types.
- `src/app/api/v1/classes/route.ts` — `POST` uses session ownership + atomic `createClassWithInitialCode` + audit; `GET` student query filters active membership + student in SQL and adds deterministic `createdAt desc` ordering; rate limiter aligned to Standard `120/min/user`.
- `src/app/api/v1/classes/[classId]/codes/route.ts` — imports `createClassCode` from `class-lifecycle.ts` (behaviour unchanged).
- `src/modules/analytics/queries.ts` — added `listSubjects`, `getTeacherClassDetail`; imports `subjects` and `listActiveClassCodes`.
- `src/lib/rate-limit.ts` — added `STANDARD_RATE_LIMIT` (`120/min`).
- `src/app/(app)/teacher/classes/page.tsx` — added create form card, archived/active badge, detail links, subject-empty warning, improved empty state with CTA.
- `package.json` — `test` script includes `test/classroom-c04-01.test.mjs`.
- `docs/04-api/API-SPEC.md` — amended §2 for `POST/GET` classes, added `GET /api/v1/classes/:classId` (`DEC-M04-02`) and `PATCH /api/v1/classes/:classId` (`DEC-M04-05`).
- `docs/04-api/API-ENDPOINT-MAP.md` — added detail (`GET`) and update/archive (`PATCH`) rows.
- `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` — added `PATCH /api/v1/classes/:classId` row (annotated `DEC-M04-05`).
- `docs/10-tasks/milestones/M04/M04-IMPLEMENTATION-PLAN.md`, `M04-CHAPTER-MAP.md`, `M04-TASK-BREAKDOWN.md`, `M04-ACCEPTANCE-CRITERIA.md`, `M04-TEST-PLAN.md`, `M04-DEPENDENCY-AND-RISK-REGISTER.md` — status headers updated to `APPROVED` per `M04-PLAN-APPROVAL.md`.
- `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md` — `M04` approval and `C04-01` Build entries.

## 5. Implementation Details

- **Authorization & ownership**: all validation and guards are server-side. `POST /classes` uses `requireRoleSession(session, ["teacher","admin"])` and hard-codes `teacherId = current.user.id`; client `teacherId` is stripped by Zod. `GET/PATCH /classes/:classId` load the class row by UUID first (`404` if absent), then `requireOwnerSession` (teacher owner or admin; student/other teacher → `403`). `GET` for students checks for an `active` membership via `requireMemberSession` (`403` for removed/non-member). `GET /classes` scopes in SQL `WHERE` (teacher `teacherId`, student join active `classMembers` with `studentId`, admin all).
- **Class codes**: `GET /classes/:classId` returns `activeCodes` only to owner/admin; the student branch never queries or returns codes (`SEC-M04-10`). Code creation remains `requireOwnerSession` guarded, CSRF-checked, rate-limited `30/min/user`, with future-only expiry and `maxUses` 1–500. `createClassCode` deactivates previous active codes and inserts the new code in one transaction; collision retries use `onConflictDoNothing` so a conflict does not abort the transaction.
- **Atomic creation**: `createClassWithInitialCode` inserts `classes` and the initial `class_codes` row inside one `db.transaction`; initial response shape `{ id, name, initialClassCode: { id, code } }` matches `API-SPEC.md`.
- **Archive**: `PATCH` accepts `name` and/or `isActive: false`; `isActive: true` is rejected; archive sets `classes.is_active = false` leaving codes and memberships intact (`DATA-LIFECYCLE.md:8`). No `DELETE` handler exists.
- **UI**: server pages follow existing `getServerSession` → `withServerDb` → scoped query pattern; teacher-only route under `/teacher` shell; class detail query is scoped by `teacherId = session.user.id`. Forms post JSON to the approved API routes with loading/disabled states, inline Indonesian errors, success alerts, and `router.refresh()`. Dialogs use existing `@radix-ui/react-dialog` (already in `package.json`) with `Dialog.Title`/`Description` for accessibility.
- **Database**: no schema change, no migration. Existing `classes`, `class_codes`, `class_members`, `subjects` used as-is (`C01-03A`). `audit_logs` remains absent.

## 6. Tests Executed

| Check | Command / Method | Result |
| :--- | :--- | :---: |
| TypeScript validation | `.\node_modules\.bin\tsc.cmd --noEmit` | PASS (exit 0) |
| Unit/regression node tests | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs` | PASS — 38 tests, 38 pass, 0 fail (31 baseline + 7 new `T-C04-01-01`–`07`) |
| UI unit tests | `.\node_modules\.bin\vitest.cmd run` | PASS — 1 file, 2/2 tests |
| Production build | `cmd /c ".\node_modules\.bin\next.cmd build"` | PASS (exit 0); route manifest includes new `/teacher/classes/[classId]` and `/api/v1/classes/[classId]` |
| Live DB / integration / route handlers | Not executed — no isolated Neon branch (`BLK-M01-03`), migration journal empty | BLOCKED |
| Browser/E2E/a11y | Not executed — no Playwright/axe | BLOCKED |
| Lint | Not executed — no `lint` script/eslint dependency present | NOT RUN |

## 7. Known Issues

- `BLK-M01-03`: no isolated Neon database and `src/db/migrations/meta/_journal.json` has no entries — all live DB, route-handler-with-session, and integration tests remain `BLOCKED`. No migration was generated or applied.
- `C01-03C` (`audit_logs`) absent: `recordAuditEvent` is a sanitized no-op; `REQ-M04-09` cannot be verified on live rows. Calls are wired; waived for `C04-01` test evidence per `M04-PLAN-APPROVAL.md` §2.
- No standalone "deactivate code" action exists: no approved endpoint supports it; `ClassCodeCard`'s "Perbarui Kode" deactivates previous codes via `deactivatePrevious: true` (documented as a deviation).
- `/teacher/classes` UI is teacher-only (existing `ProtectedShell role="teacher"`); admin access to class management remains API-only (no admin class UI in scope).
- Class creation requires seeded `subjects` rows (seed `C01-05` not started); UI shows a warning and disables submission when none exist.
- Existing out-of-spec `GET /api/v1/enrollments` handler (`FND-M04-04`) and members `404` vs `403` (`FND-M04-05`) were not modified — out of `C04-01` scope (`C04-02`/`C04-03`).
- No independent Test Mode, Code Review, or chapter approval has been performed yet.

## 8. Documentation Updated

- `docs/10-tasks/milestones/M04/M04-PLAN-APPROVAL.md` — new approval/waiver/authorization record.
- `docs/10-tasks/milestones/M04/M04-{IMPLEMENTATION-PLAN,CHAPTER-MAP,TASK-BREAKDOWN,ACCEPTANCE-CRITERIA,TEST-PLAN,DEPENDENCY-AND-RISK-REGISTER}.md` — status updated to `APPROVED`; `C04-01` marked authorized.
- `docs/04-api/API-SPEC.md` — class endpoints amended (`DEC-M04-02`, `DEC-M04-05`).
- `docs/04-api/API-ENDPOINT-MAP.md` — added `GET` and `PATCH` class detail rows.
- `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` — added `PATCH /api/v1/classes/:classId` row.
- `docs/10-tasks/PROGRESS.md` — `M04` approval and `C04-01` Build status.
- `docs/10-tasks/IMPLEMENTATION-LOG.md` — `C04-01` Build row.
- No schema/data dictionary change (no schema change); approved historical records preserved (M03/M02 closure decisions unchanged).

## 9. Deviations from Approved Planning

- **Standalone code deactivate UI**: `C04-01` expected components listed "copy/regenerate/deactivate"; no approved endpoint exists for deactivate-only. Implemented regeneration with `deactivatePrevious: true`, which deactivates prior codes atomically. Recorded here; no API invented.
- **Admin class creation ownership**: `M04` acceptance criterion 2 requires `teacherId` to always be the session user; therefore admin-created classes are owned by the admin session user. No admin-on-behalf-of-teacher selector was added (no approved teacher list endpoint).
- **`POST /api/v1/classes` rate limit**: changed from the baseline `30/min` class-code limiter to the `API-SPEC.md` Standard tier (`120/min/user`) via new `STANDARD_RATE_LIMIT`.
- **`GET /api/v1/classes` student ordering**: baseline student branch had no `orderBy`; added `createdAt desc` to match teacher/admin list determinism.
- **`DEC-M04-07`**: duplicate class `name` + `academicYear` allowed (approved; no duplicate rule added).

## 10. Acceptance Criteria Status

Result column in `M04-ACCEPTANCE-CRITERIA.md` remains for chapter Test Mode; Build-mode self-check only:

- [x] Criterion 1 (`REQ-M04-01`) — create class returns initial code; atomic transaction; subject existence checked.
- [x] Criterion 2 — `classes.teacherId` always session user; client `teacherId` stripped by schema.
- [x] Criterion 3 — list scoped server-side in SQL for teacher/student/admin; student active membership only.
- [x] Criterion 4 — CSPRNG 8-char `^[A-Z0-9]{8}$`; unique target with in-transaction retry.
- [x] Criterion 5 — `deactivatePrevious=true` deactivates previous active codes and inserts new code in one transaction.
- [x] Criterion 6 — `maxUses` 1–500 and future-only `expiresAt` validated (schema + route runtime check).
- [x] Criterion 7 — `GET /api/v1/classes/:classId` implemented (`DEC-M04-02`), owner/admin/active student scoping.
- [x] Criterion 8 — rename/archive via `PATCH`; `isActive:false` only; no delete handler; archive retains codes/members.
- [x] Criterion 16 (C04-01 portion) — cross-owner `403`, missing `404`, student non-member `403`, invalid UUID `400`.
- [x] Criterion 17 (C04-01 portion) — `requireRoleSession` → `401` unauthenticated / `403` wrong role or inactive user.
- [x] Criterion 18 — `assertTrustedOrigin` on `POST /classes`, `PATCH /classes/:classId`, `POST /codes`.
- [x] Criterion 19 (C04-01 portion) — limits: classes `120/min/user`, codes `30/min/user`.
- [x] Criterion 20 — Zod validation on all inputs; unknown fields stripped; no mass assignment.
- [ ] Criterion 21 — audit rows cannot be verified until `C01-03C` (`audit_logs`); calls wired; waived for C04-01 test gate.
- [x] Criterion 22 — user-facing copy and errors in Indonesian.
- [x] Criterion 23 — loading/empty/error/success states for `/teacher/classes` and detail.
- [x] Criterion 24 — typecheck, node tests, UI tests, build pass (see §6).
- [ ] Criterion 25 — live DB verification `BLOCKED` (`BLK-M01-03`).
- [ ] Criterion 26 — Code Review not yet performed (next gate after Test `PASS`).

## 11. Remaining Tasks / Next Gate

- **Readiness status**: **READY FOR TEST** — Build Mode stops here; do not start Test Mode automatically.
- **Next gate**: Test Mode against `test/test_C04-01.md`, producing `C04-01-TEST-REPORT.md`; then Code Review and human approval before any `C04-02` work.
- **Blocked verification items for Test Mode**: isolated Neon branch + migration (`BLK-M01-03`), seeded accounts/subjects, Playwright/axe/eslint tooling.
