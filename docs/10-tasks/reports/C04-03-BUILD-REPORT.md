# `C04-03` — Student Management — Build Report

- **Milestone**: `M04` — Classroom Management
- **Chapter**: `C04-03` — Student Management
- **Build date**: 2027-01-01
- **Build agent**: Senior Full-Stack Engineer (Build Mode)
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); prior `C04-01`/`C04-02` work uncommitted in the worktree
- **Authorization**: `docs/10-tasks/milestones/M04/C04-03-AUTHORIZATION.md` (human owner, 2027-01-01; waives `C04-02`/`C04-01`/`M03` completion preconditions for `C04-03` only; `C04-02` remains **NOT APPROVED**)
- **Final status**: **`READY FOR TEST`**

---

## 1. Implementation Summary

Implemented the approved `C04-03` scope (`M04-IMPLEMENTATION-PLAN.md` §5 `C04-03`; tasks `T-C04-03-01`–`T-C04-03-04`):

1. **Roster read endpoint reconciled** (`T-C04-03-01`): `GET /api/v1/classes/:classId/members` now enforces ownership via `requireOwnerSession` (cross-owner teacher → `403 FORBIDDEN` per `DEC-M04-09`; previously `404`), validates `classId` with the shared `uuidSchema`, and validates `?status=active|removed` with the new Zod `memberStatusFilterSchema` (default `active`).
2. **Member removal endpoint added** (`T-C04-03-02`, `DEC-M04-01`): `POST /api/v1/classes/:classId/members/:studentId/remove` sets `class_members.status = 'removed'` inside a `FOR UPDATE` transaction. The membership row and history are retained; the student account, `users` data, and `class_codes.used_count` are not modified. Removal is idempotent (`DEC-M04-10`): an already-removed membership returns `200` with `alreadyRemoved: true`; a missing membership → `404 NOT_FOUND`.
3. **Roster UI added** (`T-C04-03-03`): new client component `ClassRoster` rendered on `/teacher/classes/[classId]` — active/removed filter, status `Badge`, joined-date display, empty states, error/success `Alert`s, and a Radix confirmation `Dialog` before removal. Indonesian copy throughout.
4. **Audit call wired** (`T-C04-03-04`): `CLASS_MEMBER_REMOVED` event recorded via `recordAuditEvent` (sanitized no-op until `audit_logs` exists — `C01-03C`).

Service logic is separated from route handlers (`src/modules/classroom/roster.ts` vs `route.ts`), per `NFR-M04-07`.

## 2. Approved Requirements Implemented

| Req / Decision | Implementation | State |
| :--- | :--- | :---: |
| `REQ-M04-07` — teacher lists class members (`active`/`removed`, optional status filter) | `GET /api/v1/classes/:classId/members`, `listClassMembers` (existing), `ClassRoster` filter tabs | Implemented |
| `REQ-M04-08` — teacher removes a member (`status='removed'`), no hard delete (`DEC-M04-01`) | `POST .../members/:studentId/remove`, `removeClassMember` | Implemented |
| `REQ-M04-09` — classroom mutations audited | `recordAuditEvent({ action: "CLASS_MEMBER_REMOVED", ... })` | Called; no-op until `C01-03C` (blocked) |
| `DEC-M04-09` — cross-owner `403`, nonexistent `404` | `requireOwnerSession` in both member routes | Implemented |
| `DEC-M04-10` — removal idempotency | `decideMemberRemoval` returns `already_removed` → `200` with `alreadyRemoved: true` | Implemented (clarified: idempotent `200`, not `409`) |
| `NFR-M04-01` — server-side RBAC | `requireRoleSession(["admin","teacher"])` + `requireOwnerSession` on both routes | Implemented |
| `NFR-M04-02` — Zod validation | `uuidSchema` (classId, studentId), `memberStatusFilterSchema` | Implemented |
| `NFR-M04-03` — Standard rate limit (`120/min/user`) | `STANDARD_RATE_LIMIT` limiter keyed `class-member-remove:<userId>` on remove | Implemented |
| `NFR-M04-04` — CSRF origin check | `assertTrustedOrigin` first in remove handler | Implemented |
| `NFR-M04-05` — Indonesian copy | All UI strings and error messages in Indonesian | Implemented |
| Acceptance criteria 14, 15, 16, 17, 18, 20, 22, 23 | See §6–§7; DB-backed portions remain `BLOCKED` (`BLK-M01-03`) | Partial / see §7 |

Out of scope (not implemented): changing student account data, password reset, cross-class moves, hard delete, messaging/emailing, code invalidation as removal, permanent ban, pagination.

## 3. Files Created or Modified

### Created
| File | Purpose |
| :--- | :--- |
| `src/modules/classroom/roster.ts` | `decideMemberRemoval` (pure decision), `removeClassMember` (`FOR UPDATE` transaction, `status='removed'`) |
| `src/app/api/v1/classes/[classId]/members/[studentId]/remove/route.ts` | `POST` member removal handler |
| `src/components/classroom/class-roster.tsx` | Client roster UI with filter, confirmation dialog, states |
| `test/classroom-c04-03.test.mjs` | 8 unit/handler tests `T-C04-03-01`–`08` |
| `docs/10-tasks/milestones/M04/C04-03-AUTHORIZATION.md` | Human-owner waiver + Build authorization record |
| `docs/10-tasks/reports/C04-03-BUILD-REPORT.md` | This report |

### Modified
| File | Change |
| :--- | :--- |
| `src/app/api/v1/classes/[classId]/members/route.ts` | Ownership via `requireOwnerSession` (`403` cross-owner), `uuidSchema`, `memberStatusFilterSchema` |
| `src/modules/auth/audit.ts` | Added `CLASS_MEMBER_REMOVED` to `AuditEvent["action"]` |
| `src/modules/classroom/validation.ts` | Added `memberStatusFilterSchema` |
| `src/app/(app)/teacher/classes/[classId]/page.tsx` | Loads active + removed members; renders `ClassRoster` |
| `package.json` | Added `test/classroom-c04-03.test.mjs` to the `test` script |
| `docs/04-api/API-SPEC.md` | Amended members `GET`; added remove endpoint contract |
| `docs/04-api/API-ENDPOINT-MAP.md` | Added remove endpoint row |
| `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` | Members `GET` row aligned (`403` cross-owner, status filter); remove row de-roadmapped and implemented |
| `docs/10-tasks/milestones/M04/M04-{IMPLEMENTATION-PLAN,CHAPTER-MAP,TASK-BREAKDOWN}.md` | `C04-03` authorization/status updated |
| `docs/10-tasks/PROGRESS.md` | §2E authorization + `C04-03` Build record |
| `docs/10-tasks/IMPLEMENTATION-LOG.md` | `C04-03` authorization + Build rows |

No changes to `src/db/**` (`git diff --stat -- src/db` → 0 lines).

## 4. Database Changes

None. `class_members.status` (`class_member_status` enum `active|removed`), the unique `(class_id, student_id)` constraint, and `idx_class_members_class(class_id, status)` already support the scope. No migration generated or applied; `src/db/migrations/meta/_journal.json` remains `entries: []`.

## 5. Authorization and Security Implementation

| Control | Implementation |
| :--- | :--- |
| Authentication | `getRequestSession`; unauthenticated → `401 UNAUTHORIZED` |
| Role check | `requireRoleSession(session, ["admin","teacher"])`; students → `403 FORBIDDEN`; inactive/suspended → `403` |
| Ownership / IDOR | Class loaded server-side; `requireOwnerSession` (`classes.teacherId` vs session user, admin allowed). Never trusts client role/teacher/class ownership. Cross-owner → `403`, missing class → `404` (`DEC-M04-09`) |
| Cross-class isolation | Membership lookup scoped by `classId = :classId AND studentId = :studentId`; no cross-class enumeration; missing membership → `404` |
| CSRF | `assertTrustedOrigin` before session/DB on the remove `POST` |
| Input validation | `uuidSchema` on both path params; `memberStatusFilterSchema` on `status` query |
| Rate limits | Standard `120/min/user` limiter keyed by session user id on remove |
| Data minimization | Remove response returns only `{ classId, studentId, status, alreadyRemoved }`; no emails on the remove path; roster emails visible only to owner teacher/admin |
| Non-destructive | `UPDATE ... SET status='removed'` only; no `DELETE` on `class_members` or `users`; no `used_count` change; no account modification |
| Transaction | `FOR UPDATE` row lock on the membership row; conditional `UPDATE ... WHERE status='active'` |
| Student access revocation | Removed membership `status='removed'` fails existing `requireClassMembership` (active-only) and `GET /api/v1/classes` active predicate, so the student loses access to the class |
| Audit | `CLASS_MEMBER_REMOVED` sanitized record via `recordAuditEvent` (no-op until `audit_logs` exists) |
| Response | No new stack traces; errors mapped through `toErrorResponse` envelope |

## 6. Tests Added or Updated

New `test/classroom-c04-03.test.mjs` (registered in `package.json` `test` script):

| Test | Coverage |
| :--- | :--- |
| `T-C04-03-01` | `memberStatusFilterSchema` accepts `active`/`removed` only |
| `T-C04-03-02` | `decideMemberRemoval` — `null`/`undefined` → `not_found`; `active` → `remove`; `removed` → `already_removed` (idempotency, no delete path) |
| `T-C04-03-03` | `CLASS_MEMBER_REMOVED` audit record keeps `classId`/`studentId`/`alreadyRemoved`, strips `classCode` key |
| `T-C04-03-04` | Remove `POST` with untrusted `Origin` → `403 FORBIDDEN` |
| `T-C04-03-05` | Remove `POST` with missing `Origin` → `403 FORBIDDEN` |
| `T-C04-03-06` | Remove `POST` trusted origin, no session → `401 UNAUTHORIZED` |
| `T-C04-03-07` | Members `GET` no session → `401 UNAUTHORIZED` |
| `T-C04-03-08` | Route export surface: remove route exposes only `POST` + `runtime="nodejs"` (no `GET`/`DELETE`/`PATCH`); members route exports `GET` |

## 7. Commands Executed and Actual Results

`pnpm` is not on PATH in this environment; the repo-local binaries were invoked directly (equivalent commands).

| Command | Result |
| :--- | :--- |
| `.\node_modules\.bin\tsc.CMD --noEmit` | exit `0` |
| `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs test/classroom-c04-02.test.mjs test/classroom-c04-03.test.mjs` | `53` tests, `53` pass, `0` fail (45 baseline + 8 new) |
| `.\node_modules\.bin\vitest.CMD run` | `1` file, `2` tests pass |
| `.\node_modules\.bin\next.CMD build` | exit `0`; `routes-manifest.json` includes `/api/v1/classes/[classId]/members` and `/api/v1/classes/[classId]/members/[studentId]/remove` |
| `git diff --stat -- src/db` | 0 lines |
| `src/db/migrations/meta/_journal.json` | `entries: []` |
| Lint | **NOT RUN** — no lint script/tool configured in the repository (same as prior chapters) |
| Live DB / integration / cross-class isolation / idempotency-on-DB / audit row | **BLOCKED** — no isolated Neon branch, `DATABASE_URL` absent, empty migration journal (`BLK-M01-03`); `audit_logs` absent (`C01-03C`) |
| Browser / accessibility (Playwright / axe) | **BLOCKED** — not installed (`DEP-M04-11`) |

## 8. Known Issues and Limitations

1. **`BLK-M01-03`** — no isolated Neon branch / applied migration, so DB-backed criteria (member listing against real rows, removal persistence, cross-class runtime isolation, student access revocation runtime, audit row insertion) are **unverified**; mapping to `M04-ACCEPTANCE-CRITERIA.md` 14/15/16 remain `PARTIAL` or `BLOCKED` until executed.
2. **`audit_logs` absent (`C01-03C`)** — `recordAuditEvent` is a sanitized no-op; `T-C04-03-04`/criterion 21 evidence is structural only, inheriting the `C04-01` audit waiver.
3. **UI not browser-tested** — Playwright/axe absent; no vitest component test added for `ClassRoster` (matches `C04-01`/`C04-02` pattern where UI evidence is typecheck + build only).
4. **CSRF-before-auth precedence** — same as `DEF-C04-02-03`: remove endpoint returns `403` for untrusted origin before `401` when unauthenticated.
5. **In-memory rate limiter** — per-instance (`DEC-M02-04` limitation).
6. **Idempotency choice** — `DEC-M04-10` did not specify `200` vs `409`; implemented idempotent `200` with `alreadyRemoved: true` (see §9).
7. **Upstream chapter state** — `C04-01` and `C04-02` remain `NOT APPROVED`; open findings on those chapters are unchanged and not rectified by this build.
8. **No pagination** on the roster list (matches approved plan; `M04-IMPLEMENTATION-PLAN.md` §6.2 notes this).

## 9. Deviations from the Approved Specification

| ID | Deviation | Rationale | Approved? |
| :--- | :--- | :--- | :--- |
| `DEV-C04-03-01` | Idempotent removal returns `200` with `alreadyRemoved: true` (alternative `409` not chosen) | `DEC-M04-10` title approves "member removal idempotency"; `200` no-op is the idempotent contract; documented in API-SPEC | Plan-approved decision; specific status clarified here — flag for Test/Review |
| `DEV-C04-03-02` | Audit action name `CLASS_MEMBER_REMOVED` (no pre-existing action constant) | Matches existing `CLASS_*` / `STUDENT_*` action naming; not previously specified | Implementation choice; documented in API-SPEC |
| `DEV-C04-03-03` | Report path `docs/10-tasks/reports/C04-03-BUILD-REPORT.md` (prior chapters used `docs/10-tasks/milestones/M04/C04-0x-IMPLEMENTATION-REPORT.md`) | Explicit path required by the `C04-03` Build prompt | Prompt-required |
| `DEV-C04-03-04` | Members `GET` now returns `403` for cross-owner instead of previous `404` | `DEC-M04-09` approved contract | Approved |
| `DEV-C04-03-05` | Remove endpoint applies Standard rate limit `120/min/user`; members `GET` has no limiter | `NFR-M04-03` specifies Standard for mutations; read routes in `C04-01`/`C04-02` carry no limiter | Consistent with existing pattern |
| `DEV-C04-03-06` | `C04-03` authorized by human-owner waiver of the `C04-02` closure gate (recorded after "approved") | Human owner response in session; mirrors `C04-02-AUTHORIZATION.md` | Human-owner recorded |

No schema change, no new dependency, no new architectural decision beyond approved `DEC-M04-01`/`-09`/`-10`.

## 10. Final Implementation Status

- Approved `C04-03` build scope (`T-C04-03-01`–`04`): **implemented**.
- Required local checks: typecheck exit 0; 53/53 node tests; 2/2 vitest; production build exit 0.
- Required live-DB/integration/browser checks: **BLOCKED** (`BLK-M01-03`, `C01-03C`, `DEP-M04-11`), same environment blockers recorded for `C04-01`/`C04-02`.
- Build Mode does **not** perform formal Test Mode, Code Review, or chapter approval; chapter not marked `COMPLETE`.
- `C04-04` or any other chapter: **NOT STARTED**.

**Final status: `READY FOR TEST`**
