# M04 Chapter Map — Classroom Management

**Status**: **`APPROVED`** (2027-01-01, human owner; see `M04-PLAN-APPROVAL.md`). Local numbering approved (`DEC-M04-11`): local `M04` = Classroom Management, chapters `C04-01`–`C04-03`. `C04-01` Build Mode authorized; `C04-02` Build Mode **AUTHORIZED** 2027-01-01 (`C04-02-AUTHORIZATION.md`; C04-01 closure gate waived for C04-02 only); `C04-03` Build Mode **AUTHORIZED** 2027-01-01 (`C04-03-AUTHORIZATION.md`; `C04-02` closure gate waived for `C04-03` only; `C04-02` remains **NOT APPROVED**).

Chapter IDs are approved for traceability. The requested `M04 — Classroom Management` has no entry in `docs/10-tasks/MILESTONE-ROADMAP.md` (`FND-M04-01`); the numbering correspondence is resolved by `DEC-M04-11` (`M04-PLAN-APPROVAL.md` §2).

| Chapter | Title | Objective | Depends on | Status |
| :---: | :--- | :--- | :---: | :---: |
| `C04-01` | Class CRUD | Teacher-owned class create/list/view/archive and class-code generation/rotation | M02/M03 remediation; RBAC guards; migration | **AUTHORIZED — Build Mode 2027-01-01** |
| `C04-02` | Student Enrollment | Student joins a class with a teacher-issued code; atomic cap and duplicate handling | `C04-01`, `DEC-M04-03` | **AUTHORIZED — Build Mode 2027-01-01** |
| `C04-03` | Student Management | Teacher roster view and membership removal (`status = 'removed'`) | `C04-01`, `C04-02`, `DEC-M04-01`, `audit_logs` | APPROVED plan — **AUTHORIZED** 2027-01-01 (Build) |

---

## `C04-01`: Class CRUD

- **Scope**: `POST /api/v1/classes`, `GET /api/v1/classes`, `POST /api/v1/classes/:classId/codes`, `GET /api/v1/classes/:classId` (`DEC-M04-02`), optional name update + archive via `is_active=false` (`DEC-M04-05`); `/teacher/classes` list/create/detail + `ClassCodeCard` copy/regenerate/deactivate.
- **Out of scope**: enrollment, member roster, subjects CRUD, hard delete, teacher reassignment, analytics.
- **Authz**: owner teacher via `classes.teacherId`; admin allowed; student sees only active-enrolled classes (list) and is denied write paths.
- **FRs**: `REQ-M04-01`–`04`, `REQ-M04-09`.
- **Definition of Done**: Test `PASS`, Code Review `APPROVED`, human approval recorded, docs updated.

## `C04-02`: Student Enrollment

- **Scope**: `POST /api/v1/enrollments`, `POST /api/v1/auth/register-student` (atomic), `/register` page (per `USER-FLOW.md`) if authorized, existing-student join entry if authorized (`DEC-M04-08`).
- **Out of scope**: code generation, roster management, invite email, capacity beyond `max_uses`, admin-initiated enrollment.
- **Authz**: `student` only; `studentId` always from the session; re-enrollment per `DEC-M04-03`.
- **FRs**: `REQ-M04-05`–`06`.
- **Definition of Done**: Test `PASS` incl. concurrency on isolated DB, Code Review `APPROVED`, human approval recorded, docs updated.

## `C04-03`: Student Management

- **Scope**: `GET /api/v1/classes/:classId/members?status=active|removed` (owner/admin); `POST /api/v1/classes/:classId/members/:studentId/remove` (`DEC-M04-01`); class roster UI with remove confirmation.
- **Out of scope**: editing student accounts, password reset, cross-class moves, hard delete, messaging, permanent bans.
- **Authz**: teacher-owner or admin; student denied on teacher endpoints; removed membership loses class access (`requireClassMembership`).
- **FRs**: `REQ-M04-07`–`09`.
- **Definition of Done**: Test `PASS`, Code Review `APPROVED`, human approval recorded, `audit_logs` row verified or explicitly waived, docs updated.

---

## Explicitly not in `M04`

- Class-level capacity column (`classes.max_students`) — not in approved schema or API spec.
- Subjects management endpoints/UI (`DEC-M04-04` covers reading seeded data only).
- Password change, reduce-motion toggle, notification bell (roadmap `M04` scope).
- Analytics/LO mastery (roadmap `M13`).
