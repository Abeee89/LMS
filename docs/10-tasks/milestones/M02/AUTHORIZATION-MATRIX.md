# Milestone M02 Authorization Matrix

> **Status**: Planning only — target authorization contract for `C02-04` and `C02-05`. Not implemented. Derived from `AUTH-RBAC.md`, `API-SPEC.md`, `PRD.md` (`FR-AUTH-001`–`005`), and `src/db/schema/classroom.ts`.

## 1. Role Definitions

| Role | Source | Description |
| :--- | :--- | :--- |
| `admin` | `users.role` (`user_role`) | System administration: user management, role changes, deactivation |
| `teacher` | `users.role` (`user_role`) | Owns classes, manages class codes/members for owned classes |
| `student` | `users.role` (`user_role`) | Enrolls via class code; accesses own enrolled class learning content |

Role is always read from the database `users.role` for the validated session user. Request body/query/header role claims are never trusted. Any non-`active` `users.status` (`inactive`, `suspended`) is denied every protected action with `403`.

## 2. Endpoint / Action Authorization Matrix

| Action / Resource | Admin | Teacher | Student | Unauthenticated | Enforcement Notes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `POST /api/auth/sign-in/email` | Public | Public | Public | Public | Rate limited `10/min/IP`; generic `401` on failure |
| `POST /api/v1/auth/register-student` | Public | Public | Public | Public | Requires valid active class code; creates `role='student'` only; rate limited `10/min/IP` |
| `POST /api/auth/sign-out` | Allowed | Allowed | Allowed | `401` | Deletes own session row, clears cookie |
| `GET /api/v1/classes` | All classes | Own classes only (`classes.teacher_id = session.user.id`) | Enrolled classes only (active `class_members`) | `401` | Response filtered at query level, not post-filter |
| `POST /api/v1/classes` | Allowed | Allowed (created with self as `teacher_id`) | `403` | `401` | Teacher cannot set another `teacher_id` |
| `GET /api/v1/classes/:classId` | Allowed | Owner only | Enrolled active only | `401` | Cross-owner/non-member → `403` |
| `PATCH /api/v1/classes/:classId` *(added 2027-01-01, `DEC-M04-05`)* | Allowed | Owner only | `403` | `401` | Update `name` and/or archive `is_active=false`; `isActive: true` rejected; no hard delete |
| `POST /api/v1/classes/:classId/codes` | Allowed | Owner only | `403` | `401` | `maxUses >= 1`, future `expiresAt`; `deactivatePrevious` optional; rate limited `30/min/user` |
| `GET /api/v1/classes/:classId/codes` (if implemented) | Allowed | Owner only | `403` | `401` | Do not expose codes to students |
| `POST /api/v1/enrollments` | Allowed (for self only if applicable) | `403` (not a student enrollment path) | Self only, valid code | `401` | Atomic cap check (code row lock); duplicate → `409`; removed member re-enrollment reactivates the same row (`DEC-M04-03`); archived class → `400 INVALID_CLASS_CODE`; `studentId` derived from session only; rate limited `10/min/user`; no `GET /api/v1/enrollments` handler (`FND-M04-04` removed) |
| `GET /api/v1/classes/:classId/members` | Allowed | Owner only | `403` | `401` | No cross-class leakage; `?status=active\|removed` (default `active`); cross-owner teacher → `403`, missing class → `404` (`DEC-M04-09`, `C04-03`) |
| `POST /api/v1/classes/:classId/members/:studentId/remove` *(implemented in `C04-03`, `DEC-M04-01`)* | Allowed | Owner only | `403` | `401` | `class_members.status='removed'`; no hard delete; idempotent (`DEC-M04-10`); audit `CLASS_MEMBER_REMOVED`; rate limited Standard |
| `GET /api/v1/modules` *(implemented in `C05-01`, `DEC-M05-03`)* | All modules | Own modules (`learning_modules.created_by = session.user.id`) | `published` only, subjects of active-enrolled active classes | `401` | SQL-scoped; `?subjectId=` optional; student `?status=` ignored and forced to `published` |
| `POST /api/v1/modules` *(implemented in `C05-01`)* | Allowed | Allowed (`created_by = session.user.id`) | `403` | `401` | `learningObjectiveId` must belong to `subjectId`; `created_by`, `sort_order`, unknown fields never accepted from client; audit `MODULE_CREATED` |
| `POST /api/v1/modules/:moduleId/materials` *(implemented in `C05-01`, `DEC-M05-01`)* | Allowed | Owner only (`learning_modules.created_by`) | `403` | `401` | Missing module `404`; cross-owner teacher `403`; `text` requires `contentMarkdown`, media types require `https://` URL; Markdown sanitized (`DEC-M05-04`); audit `MATERIAL_CREATED` |
| `GET /api/v1/admin/users` | Allowed | `403` | `403` | `401` | Pagination/filter validation |
| `POST /api/v1/admin/users` (create teacher) | Allowed | `403` | `403` | `401` | Teacher creation needs no class code (`FR-AUTH-005`) |
| `PATCH /api/v1/admin/users/:userId` | Allowed | `403` | `403` | `401` | Role/status change; deactivation deletes sessions + audit log; cannot demote/deactivate own last admin unless approved |
| `GET /api/v1/admin/classes` (if implemented) | Allowed | `403` | `403` | `401` | Admin read-only/system scope |
| Audit logs read (M05/M06 scope) | Allowed (approved scope) | `403` | `403` | `401` | Not implemented in M02 unless approved |

## 3. Resource Ownership / Isolation Rules

| Resource | Owner Definition | Teacher Access | Student Access | Admin Access | Deny Conditions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `classes` | `classes.teacher_id` | `class.teacher_id = session.user.id` | active `class_members(class_id, student_id=session.user.id)` | All | Otherwise `403` |
| `class_codes` | via `class.teacher_id` (`class_codes.created_by` for audit) | Owner of parent class | Never read/write | All | Student/other teacher `403` |
| `class_members` | parent class teacher; student for own row | Owner of parent class | Own row read; enrollment self only | All | Cross-class `403` |
| `users` (profile) | Self | Self only; classroom roster limited to owned classes | Self only | All | Other users' full profile → `403` |
| `sessions` | `sessions.user_id` | Own only | Own only | All (admin management) | Other user sessions → `403` |
| `audit_logs` | system | No direct access in M02 | No direct access | Approved admin audit view | Not exposed to non-admin |

## 4. Guard Design Contract (`C02-04`)

| Helper | Input | Output | Behavior |
| :--- | :--- | :--- | :--- |
| `getServerSession()` | request cookies | `SessionUser \| null` | Validates session row not expired; rejects inactive user (`C02-03`); returns user id/role/status |
| `requireRole(session, roles[])` | session + allowed roles | `SessionUser` | No session → `401 UNAUTHORIZED`; role not in allowlist → `403 FORBIDDEN`; inactive user → `403` |
| `requireClassOwner(session, classId)` | teacher session + class id | `Class` | Class missing → `404`; `teacher_id !== session.user.id` → `403` (unless admin policy allows) |
| `requireClassMembership(session, classId)` | student session + class id | `class_members` row | No active membership → `403` |
| `requireSelf(session, userId)` | session + target user id | `void` | Mismatch → `403` |

Rules:

- All helpers are server-only modules; never import into client bundles with secrets/DB access.
- Queries use `WHERE` scoping by owner/membership so cross-owner data is never loaded into memory.
- Return consistent error envelope per `API-ERROR-HANDLING.md`; never leak ownership existence details beyond approved `403`.
- Each protected route handler and Server Action MUST call `getServerSession()` and the matching guard before any business logic.

## 5. Path Naming Discrepancy (record for `C02-01`/ADR)

- `PROJECT-STRUCTURE.md` lists `src/app/api/v1/classroom/` while `API-SPEC.md` defines `/api/v1/classes`, `/api/v1/classes/:classId/codes`, `/api/v1/enrollments`, `/api/v1/classes/:classId/members`.
- Plan adopts `API-SPEC.md` paths for `C02-05`; module code lives under `src/modules/classroom/`. Record discrepancy for documentation reconciliation when approved; do not silently edit approved docs.

## 6. Test Mapping

| Matrix Row | Test ID (`TEST-PLAN.md`) |
| :--- | :--- |
| Public auth endpoints + generic failure | `T-M02-06`, `T-M02-07`, `T-M02-09`, `T-M02-20` |
| Inactive/suspended user denied | `T-M02-10` |
| Role guard matrix | `T-M02-11` |
| Teacher ownership isolation | `T-M02-12`, `T-M02-17` |
| Student class isolation | `T-M02-13` |
| Code lifecycle & cap atomicity | `T-M02-14`, `T-M02-15`, `T-M02-16` |
