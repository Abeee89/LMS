# `C04-03` — Student Management — Test Report

- **Milestone**: `M04` — Classroom Management
- **Chapter**: `C04-03` — Student Management
- **Test date**: 2027-01-01
- **Test agent**: Senior QA Engineer / Test Automation Engineer (Test Mode)
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); `C04-01`/`C04-02`/`C04-03` work uncommitted in the worktree
- **Source of truth**: `docs/10-tasks/reports/C04-03-BUILD-REPORT.md`, `M04-IMPLEMENTATION-PLAN.md` §5 `C04-03`, `M04-ACCEPTANCE-CRITERIA.md`, `M04-PLAN-APPROVAL.md` §3 (`DEC-M04-01`/`-09`/`-10`), `docs/04-api/API-SPEC.md`, `docs/04-api/API-ENDPOINT-MAP.md`, `AUTHORIZATION-MATRIX.md`, `src/db/schema/classroom.ts`
- **Final QA verdict**: **`BLOCKED`** (§12)

---

## 1. Test Objectives

1. Verify the approved `C04-03` roster view and membership removal behavior against `M04-IMPLEMENTATION-PLAN.md` §5 `C04-03` and `M04-ACCEPTANCE-CRITERIA.md` criteria 14–26 (as applicable).
2. Verify server-side authorization and IDOR resistance: owner-only teacher access, admin allowance, student denial, cross-class isolation (`NFR-M04-01`, `SEC-M04-01`/`-03`, `AUTHORIZATION-MATRIX.md` rows for members, `DEC-M04-09`).
3. Verify membership integrity: `status='removed'` only, row/account/`used_count` preserved, idempotency (`DEC-M04-01`, `DEC-M04-10`).
4. Verify privacy and input validation: minimal exposure, Zod path/query validation, generic error envelopes (no stack/secret leakage).
5. Verify CSRF origin enforcement on the new `POST` route (`NFR-M04-04`).
6. Verify regression: `C04-01`/`C04-02`/auth/RBAC suites and typecheck/build still pass.
7. Do not test or require functionality outside the approved `C04-03` scope (e.g., account changes, hard delete, messaging, pagination).

## 2. Environment and Prerequisites

| Item | State | Evidence |
| :--- | :--- | :--- |
| Build report exists and reports `READY FOR TEST` | **PASS** | `docs/10-tasks/reports/C04-03-BUILD-REPORT.md:9,156` |
| Implementation matches approved requirements (scope) | **PASS (static)** | §3–§4 below; no out-of-scope feature found; only `POST` + `GET` + `runtime` exports |
| `M04` plan approved | **PASS** | `M04-PLAN-APPROVAL.md` (2027-01-01); decisions `DEC-M04-01`, `DEC-M04-09`, `DEC-M04-10` approved |
| `C04-03` build authorization | **PRESENT** | `C04-03-AUTHORIZATION.md` — human-owner waiver of `C04-02`/`C04-01`/`M03` completion gates for `C04-03` only; `C04-02` remains **NOT APPROVED** |
| DB schema/data dictionary | **PRESENT** | `src/db/schema/classroom.ts` (`class_members.status` enum `active|removed`, unique `(class_id, student_id)`, `idx_class_members_class`); `git diff --stat -- src/db` → 0 lines |
| Migration applied / isolated Neon branch | **ABSENT** | `src/db/migrations/meta/_journal.json` → `entries: []`; `DATABASE_URL` unset (`DATABASE_URL_SET=false`); blocker `BLK-M01-03` |
| `audit_logs` table | **ABSENT** | `C01-03C` not implemented; `recordAuditEvent` is a sanitized no-op |
| Runtime tooling | Node available; `pnpm` **not on PATH** (repo-local `node_modules/.bin` binaries used); no lint tool/script configured; Playwright/axe absent (`DEP-M04-11`) |
| Test Mode source integrity | **PASS** | No application source modified during Test Mode; only this report + trackers updated |

## 3. Test Cases and Expected Results

### 3.1 Local (executed) cases — no DB required

| ID | Area | Case | Expected |
| :--- | :--- | :--- | :--- |
| `Q-01` | Validation | `memberStatusFilterSchema` accepts `active`, `removed`; rejects `deleted`, `""`, `ACTIVE`, `null` | Pass only valid values |
| `Q-02` | Domain | `decideMemberRemoval(null/undefined)` → `not_found`; `active` → `remove`; `removed` → `already_removed` | Idempotent, no delete outcome |
| `Q-03` | Audit | `CLASS_MEMBER_REMOVED` record keeps `classId`, `studentId`, `alreadyRemoved`; strips `code`/`token` keys | No secret leakage |
| `Q-04` | CSRF | `POST .../remove` with missing `Origin` | `403 FORBIDDEN` envelope |
| `Q-05` | CSRF | `POST .../remove` with foreign `Origin` | `403 FORBIDDEN` |
| `Q-06` | CSRF | `POST .../remove` with same-origin `Referer` (no `Origin`) proceeds past CSRF | Reaches auth → `401 UNAUTHORIZED` without session |
| `Q-07` | AuthN | `POST .../remove` trusted origin, no session | `401 UNAUTHORIZED` |
| `Q-08` | AuthN | `GET .../members` no session | `401 UNAUTHORIZED` |
| `Q-09` | Ordering | `GET .../members?status=deleted` no session | `401` (auth precedes query validation) |
| `Q-10` | Surface | Remove route exports only `POST` + `runtime="nodejs"` | No `GET`/`PATCH`/`DELETE` |
| `Q-11` | Surface | Members route exports only `GET` + `runtime="nodejs"` | No mutation method exported |
| `Q-12` | Validation | `uuidSchema` accepts UUID, rejects `not-a-uuid`, `""`, `1 OR 1=1` | Strict UUID |
| `Q-13` | CSRF | `isTrustedOrigin` same-origin true, foreign false, missing false, same-origin Referer true | Origin allowlist exact |
| `Q-14` | Envelope | `toErrorResponse` for `ValidationError`/`ForbiddenError`/`NotFoundError`/`UnauthorizedError` → `400/403/404/401` with `error.code`; no `stack` field | Documented envelope, no stack |
| `Q-15` | Integrity (static) | `roster.ts` has no `.delete(`; only `set({ status: "removed" })`; no `usedCount`/`used_count` reference; `FOR UPDATE` present; conditional `status = 'active'` update | Row retained, no side effects |
| `Q-16` | AuthZ order (static) | Remove handler order: `assertTrustedOrigin` → `getRequestSession` → `requireRoleSession(["admin","teacher"])` → class load → `requireOwnerSession` → `removeClassMember`; `teacherId` read only from DB row | Owner drawn from trusted DB/session |
| `Q-17` | AuthZ (static) | Members GET: `requireRoleSession(["admin","teacher"])`, class load, `requireOwnerSession`, `listClassMembers(db, classRow.id, status)`; missing class → `NotFoundError("Kelas tidak ditemukan.")` | Owner/admin only; 404 missing class |
| `Q-18` | UI (static) | `ClassRoster`: Indonesian labels ("Anggota Kelas", "Belum ada siswa yang terdaftar", "Ya, Keluarkan Siswa"), `role="alert"` error, `role="status"` success, `Dialog.Root` confirmation, `aria-pressed` filter buttons; no `localStorage`/role logic | Approved UI + accessible controls |
| `Q-19` | Account safety (static) | Remove route never touches `users`/`identity` schema and issues no `.delete(` | Student account untouched |
| `Q-20` | Typecheck | `tsc --noEmit` | exit 0 |
| `Q-21` | Unit/regression | `node --test` full registered suite (env, schema, auth, rbac, auth-security, C04-01, C04-02, C04-03) | All pass |
| `Q-22` | UI unit | `vitest run` | All pass |
| `Q-23` | Build | `next build` | exit 0; manifest includes `/api/v1/classes/[classId]/members` and `/api/v1/classes/[classId]/members/[studentId]/remove` |
| `Q-24` | Regression (static) | `GET /api/v1/classes` student branch and `listActiveStudentClasses` filter `class_members.status = 'active'`; teacher detail page denies non-teacher sessions (`page.tsx:37`) | Removed membership loses student class access; teacher UI role-gated |

### 3.2 DB/runtime-dependent cases — not executable in this environment

| ID | Area | Case | Expected |
| :--- | :--- | :--- | :--- |
| `D-01` | Functional | Teacher lists own class members (default `status=active`) with `memberId/studentId/name/status/joinedAt` | Own active members only |
| `D-02` | Functional | Teacher lists `?status=removed` | Only removed rows; active rows absent |
| `D-03` | Functional | Empty roster returns `[]`; UI renders empty-state message | Empty list + Indonesian empty state |
| `D-04` | Functional | Remove active member | `200`, `status='removed'`, `alreadyRemoved:false`; row retained (`SELECT` still returns it) |
| `D-05` | Functional | Remove already-removed member (`DEC-M04-10`) | `200`, `alreadyRemoved:true`, no duplicate row |
| `D-06` | Functional | Remove non-member / unknown student UUID | `404 NOT_FOUND`; no data change |
| `D-07` | AuthZ | Student calls `GET .../members` and `POST .../remove` | `403 FORBIDDEN`; data untouched |
| `D-08` | AuthZ | Inactive/suspended teacher or admin | `403 FORBIDDEN` |
| `D-09` | AuthZ | Admin lists members and removes member | `200` allowed |
| `D-10` | AuthZ/IDOR | Teacher A accesses Teacher B's class via `GET .../members` and `POST .../remove` (own/foreign classId, own/foreign studentId) | `403 FORBIDDEN` (both routes); no data read/modified |
| `D-11` | IDOR | Teacher A removes a student belonging to class of Teacher B (valid student UUID, foreign classId) | `403 FORBIDDEN`; Teacher B's membership untouched |
| `D-12` | IDOR | Remove with a `studentId` that is a member of a different class of the same teacher | `404 NOT_FOUND`; other class membership untouched |
| `D-13` | IDOR | Invalid `classId`/`studentId` UUIDs with authenticated session | `400 VALIDATION_ERROR`; no DB mutation |
| `D-14` | IDOR | `GET .../members?status=deleted` with authenticated session | `400 VALIDATION_ERROR` |
| `D-15` | Integrity | After removal, student re-reads `GET /api/v1/classes/:classId` and `GET /api/v1/classes` | Class no longer accessible/listed (active-only predicates) |
| `D-16` | Integrity | Student re-enrolls with valid code after removal (`DEC-M04-03`) | Same row reactivated; roster shows active again |
| `D-17` | Integrity | Removal does not modify `users` row, `class_codes.used_count`, `classes` | Unchanged related records |
| `D-18` | Concurrency | Two concurrent removal requests for the same active membership | Serialized by `FOR UPDATE`; one `alreadyRemoved:false`, one `alreadyRemoved:true`; single row `removed` |
| `D-19` | Audit | Remove member writes `CLASS_MEMBER_REMOVED` audit row | Row in `audit_logs` (blocked until `C01-03C`) |
| `D-20` | Rate limit | >120 removal requests/minute for one user | `429 RATE_LIMITED` with `retry-after` |
| `D-21` | UI | `/teacher/classes/[classId]` renders roster for owner; remove dialog confirm → success alert + list update; error path shows alert | Browser-verified |
| `D-22` | Regression | Full `C04-01`/`C04-02` runtime flows on isolated DB | Unchanged |

## 4. Actual Results

| ID | Result | Evidence |
| :--- | :---: | :--- |
| `Q-01`–`Q-19` | **PASS** | `test/classroom-c04-03.test.mjs` (`T-C04-03-01`–`08`) + independent probe script (19/19 PASS, §11) |
| `Q-20` | **PASS** | `tsc --noEmit` exit 0 |
| `Q-21` | **PASS** | `53` tests, `53` pass, `0` fail (45 baseline + 8 `C04-03`) |
| `Q-22` | **PASS** | `vitest run` — 1 file, 2 tests pass |
| `Q-23` | **PASS** | `next build` exit 0; route manifest lists both members routes |
| `Q-24` | **PASS** | Static: `src/app/api/v1/classes/route.ts:71`, `src/modules/classroom/membership.ts:35` active-only; `page.tsx:37` teacher-only |
| `D-01`–`D-22` | **BLOCKED** | No isolated Neon branch / `DATABASE_URL`; empty migration journal; `audit_logs` absent. Probe with any cookie returns `500 INTERNAL_ERROR` at session resolution (generic envelope, no leak) — environment limitation, not an observed defect |

No mandatory criterion was observed to **FAIL** in executed/static checks. The DB-backed criteria are **unverified (BLOCKED)**, not passed.

## 5. Commands Executed

`pnpm` is unavailable on PATH in this environment; equivalent repo-local binaries were invoked.

| # | Command | Result |
| :---: | :--- | :--- |
| 1 | `.\node_modules\.bin\tsc.CMD --noEmit` | exit `0` |
| 2 | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs test/classroom-c04-02.test.mjs test/classroom-c04-03.test.mjs` | `53` tests / `53` pass / `0` fail |
| 3 | `.\node_modules\.bin\vitest.CMD run` | `1` file / `2` tests pass |
| 4 | `.\node_modules\.bin\next.CMD build` | exit `0`; manifest includes `/api/v1/classes/[classId]/members`, `/api/v1/classes/[classId]/members/[studentId]/remove`, `/teacher/classes/[classId]` |
| 5 | `git diff --stat -- src/db` | 0 lines |
| 6 | `src/db/migrations/meta/_journal.json` | `entries: []` |
| 7 | `node --experimental-strip-types <temp>/c04-03-probe.mjs` | 19 probes PASS / 0 FAIL; `DATABASE_URL_SET=false` |
| 8 | `node --experimental-strip-types <temp>/c04-03-dbprobe.mjs` | Remove/members with cookie (no DB): `500 INTERNAL_ERROR` generic envelope (environment) |
| 9 | Lint | **NOT RUN** — no lint tool/script in repository |
| 10 | Integration/DB/Playwright/axe | **BLOCKED** — `BLK-M01-03`, `DEP-M04-11` |

Probe scripts were written to the OS temp directory (outside the repository); no application source was modified.

## 6. Passed Test Cases

- `Q-01` status filter schema (`active`/`removed` only; rejects `deleted`, empty, wrong case, `null`).
- `Q-02` removal decision idempotency (`active` → remove, `removed` → already_removed, none → not_found); never a delete outcome.
- `Q-03` audit record keeps allowed identifiers and strips `code`/`token`.
- `Q-04`/`Q-05` untrusted/missing `Origin` → `403 FORBIDDEN` on remove `POST`.
- `Q-06`/`Q-07` trusted-origin requests without session → `401 UNAUTHORIZED`.
- `Q-08`/`Q-09` members `GET` without session → `401`, auth precedes query validation.
- `Q-10`/`Q-11` export surface limited to approved methods + nodejs runtime.
- `Q-12` strict UUID validation.
- `Q-13` origin allowlist behavior (exact match, Referer fallback).
- `Q-14` error envelope mapping without stack leakage.
- `Q-15` roster service non-destructive update only, `FOR UPDATE`, conditional active status.
- `Q-16` remove handler guard order and DB-sourced ownership.
- `Q-17` members handler role + owner guard and status filter usage.
- `Q-18` UI Indonesian copy, confirmation dialog, error/success/empty states, accessible pressed-state buttons, no client role logic.
- `Q-19` no account/user deletion in remove path.
- `Q-20`–`Q-24` typecheck, full unit/regression suite, UI unit tests, production build, static student-revocation predicates.

## 7. Failed Test Cases

**None.** No mandatory criterion failed in executed or static checks.

## 8. Blocked Test Cases

`D-01`–`D-22` (all DB/runtime/browser cases in §3.2): blocked by `BLK-M01-03` (no isolated Neon branch, `DATABASE_URL` absent, migration journal `entries: []`), `C01-03C` (`audit_logs` absent → `D-19`), and `DEP-M04-11` (no Playwright/axe → `D-21`). Required remediation: provision isolated Neon branch, generate/apply migration, seed users/class/codes/memberships, execute `D-01`–`D-22`.

## 9. Security Findings

| ID | Severity | Finding | Disposition |
| :--- | :---: | :--- | :--- |
| `DEF-C04-03-01` | Info | CSRF origin check precedes authentication: untrusted/missing `Origin` on remove returns `403` before `401` (same precedence as `DEF-C04-02-03`) | Accepted pattern; tests are header-explicit; keep precedence documented |
| `DEF-C04-03-02` | Info | `ClassRoster` keeps its own `useState` lists seeded from props; after `router.refresh()` an externally changed roster (e.g., another tab/session) is not resynced until a full page reload | Low UX staleness, no security impact; consider deriving state from props/`useEffect` sync |
| `DEF-C04-03-03` | Info | Idempotent removal returns `200` with `alreadyRemoved:true` (`DEV-C04-03-01`); the already-removed path still emits `CLASS_MEMBER_REMOVED` audit metadata with `alreadyRemoved:true` | Acceptable; confirm idempotency contract at Code Review |
| `DEF-C04-03-04` | Low (governance) | Criterion 21 (`audit_logs`) cannot be verified; `recordAuditEvent` is a no-op until `C01-03C`; chapter inherits the `C04-01` audit waiver, no separate `C04-03` waiver record beyond `C04-03-AUTHORIZATION.md` §3 | Either implement `C01-03C` or record explicit test-evidence waiver before closure |
| `DEF-C04-03-05` | Info | Roster has no pagination (matches approved plan; large classes return all active/removed rows) | Accepted per plan |

Positive security observations (static + executed): server-side owner check uses DB `classes.teacherId`, never client claims; session-derived identity; students denied on both endpoints by `requireRoleSession`; removal scoped by `(classId, studentId)` pair; no hard delete/user mutation; response bodies exclude emails on the remove path; error envelopes contain no stack traces or secrets; `FOR UPDATE` + conditional update guards concurrent/idempotent removal.

## 10. Regression Findings

| Area | Result | Evidence |
| :--- | :---: | :--- |
| `C04-01` suite | **PASS** | `test/classroom-c04-01.test.mjs` (`T-C04-01-01`–`07`) in 53/53 run |
| `C04-02` suite | **PASS** | `test/classroom-c04-02.test.mjs` (`T-C04-02-01`–`07`) in 53/53 run |
| Auth / RBAC / auth-security / schema / env suites | **PASS** | 38 baseline tests pass in 53/53 run |
| Typecheck / UI unit / production build | **PASS** | exit 0 / 2 pass / exit 0 |
| `C04-01`/`C04-02` runtime flows (`D-22`) | **BLOCKED** | DB unavailable |

No regression observed. Note: the members `GET` handler intentionally changes cross-owner response from previous `404` to `403` (`DEC-M04-09`); this is an approved contract change, not a regression (no existing test asserted the old `404`).

## 11. Evidence and Relevant Logs

### 11.1 Unit suite (`node --test`, last lines)

```
ℹ tests 53
ℹ suites 0
ℹ pass 53
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

C04-03 cases within the run: `T-C04-03-01` … `T-C04-03-08` — all `✔`.

### 11.2 UI unit (`vitest run`)

```
 Test Files  1 passed (1)
      Tests  2 passed (2)
```

### 11.3 Independent probes (temp script, no source change)

```
PASS P01 status filter schema accepts active/removed only
PASS P02 decideMemberRemoval outcomes (idempotent, no delete)
PASS P03 CLASS_MEMBER_REMOVED audit record strips secrets
PASS P04 remove POST rejects missing Origin 403 FORBIDDEN
PASS P05 remove POST rejects foreign Origin 403 FORBIDDEN
PASS P06 remove POST accepts Referer as origin fallback (unauthenticated 401)
PASS P07 remove POST trusted origin no session 401 UNAUTHORIZED
PASS P08 members GET no session 401 UNAUTHORIZED
PASS P09 members GET no session with invalid status still rejected before validation (401)
PASS P10 remove route export surface limited to POST + nodejs runtime
PASS P11 members route export surface limited to GET + nodejs runtime
PASS P12 UUID schema rejects malformed classId/studentId
PASS P13 trusted origin detection accepts same origin and reject others
PASS P14 error envelope mapping 400/403/404 keep generic messages
PASS P15 roster service never issues DELETE and only sets status='removed'
PASS P16 remove handler enforces guard order and ownership
PASS P17 members GET route enforces role, owner check, and status filter
PASS P18 roster UI has Indonesian copy, dialog confirmation, empty/error/success states, no role logic
PASS P19 remove route never deletes accounts or mutates users table
DATABASE_URL_SET=false
PROBE_SUMMARY total=19 pass=19 fail=0
```

### 11.4 DB availability probe (cookie present, no `DATABASE_URL`)

```
remove_with_cookie_status=500 body={"error":{"code":"INTERNAL_ERROR","message":"Terjadi kesalahan pada server.","requestId":"req_03d3978fd99544e79022270bd6a0ba09"}}
members_with_cookie_status=500 body={"error":{"code":"INTERNAL_ERROR","message":"Terjadi kesalahan pada server.","requestId":"req_ed25551ddb5d44279a6d16cb6b4ab268"}}
```

Generic envelope only (no stack/secret leakage); confirms the live-DB path is unreachable in this environment (`BLK-M01-03`).

### 11.5 Build manifest (routes)

```
├ ƒ /api/v1/classes/[classId]/members
├ ƒ /api/v1/classes/[classId]/members/[studentId]/remove
├ ƒ /teacher/classes/[classId]
```

## 12. Final Verdict

**`BLOCKED`** — `C04-03` cannot be marked `PASS`.

- **Executed/static evidence**: all 24 local cases (`Q-01`–`Q-24`) **PASS**; 19/19 independent probes **PASS**; `tsc` exit 0; 53/53 node tests; 2/2 vitest; `next build` exit 0; no schema change; no mandatory criterion or critical security requirement observed to **FAIL**.
- **Blocker**: mandatory DB-backed criteria (`D-01`–`D-22`; `M04-ACCEPTANCE-CRITERIA.md` 14/15/16/25 and runtime portions of 17) cannot be verified — `BLK-M01-03` (no isolated Neon branch, `DATABASE_URL` absent, migration journal `entries: []`), `C01-03C` (`audit_logs` absent → criterion 21), `DEP-M04-11` (browser/a11y tooling absent).
- **Criteria mapping**: 18/20/22/24 **PASS**; 14/15/16/17/23 **PARTIAL** (static only for runtime portions); 21/25 **BLOCKED**; 26 **NOT RUN**.

### Acceptance Criteria Result

| # | Criterion (C04-03 relevant) | Result | Basis |
| :---: | :--- | :---: | :--- |
| 14 | Teacher lists members of owned classes only; status filter works | `PARTIAL` | Owner guard + filter schema + 401 verified; live list `D-01`/`D-02`/`D-03` BLOCKED |
| 15 | Removal sets `status='removed'`, keeps row, revokes student access | `PARTIAL` | Non-destructive `UPDATE`/`FOR UPDATE` + active-only access predicates verified statically; `D-04`/`D-05`/`D-15` BLOCKED |
| 16 | Cross-owner/cross-class denied, no data leaked | `PARTIAL` | `requireOwnerSession` + scoped membership lookup static; `D-10`–`D-12` BLOCKED |
| 17 | 401 unauthenticated; 403 wrong role/inactive | `PARTIAL` | `401` runtime PASS; role/inactive `403` `D-07`/`D-08` BLOCKED |
| 18 | CSRF origin enforced on state-changing endpoints | `PASS` | `Q-04`–`Q-06` |
| 20 | Zod input validation; unknown fields never persisted | `PASS` | `Q-01`, `Q-12`; remove handler parses no body |
| 21 | Security events audited or explicitly waived | `BLOCKED` | `audit_logs` absent (`C01-03C`); call wired statically (`Q-03`) |
| 22 | Indonesian user-facing copy/errors | `PASS` | `Q-03`/`Q-14`/`Q-18` + route messages |
| 23 | Loading/empty/error states exist | `PARTIAL` | `loading.tsx`/`error.tsx` present; `ClassRoster` empty/error/success states static; `D-21` browser check BLOCKED |
| 24 | `typecheck`, `test`, `test:ui`, `build` pass | `PASS` | Commands 1–4 |
| 25 | Live DB behavior on isolated Neon branch | `BLOCKED` | `BLK-M01-03` |
| 26 | No unresolved Critical/High Code Review findings | `NOT RUN` | Code Review Mode not performed (required after QA `PASS`) |

### Remediation Required Before Re-Test

1. Provision isolated Neon branch (`DATABASE_URL`), generate/apply migration (`BLK-M01-03`), seed teacher A/B, admin, students, classes, memberships.
2. Execute `D-01`–`D-18`, `D-20`, `D-22` against the isolated DB (add `D-19` after `C01-03C`).
3. Resolve criterion 21 (`C01-03C` or explicit human-owner waiver) and record `DEF-C04-03-04`.
4. Record dispositions for `DEF-C04-03-01`–`-03`, `-05`.
5. Re-run Test Mode; only a `PASS` verdict authorizes Code Review Mode.

**Test Mode stops here.** No Code Review Mode performed; `C04-03` not approved; no other chapter started.
