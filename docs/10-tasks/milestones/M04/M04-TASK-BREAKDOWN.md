# M04 Task Breakdown (Proposed)

**Status**: **`APPROVED`** (2027-01-01, human owner; see `M04-PLAN-APPROVAL.md`). `C04-01` tasks (`T-C04-01-01`–`06`) **AUTHORIZED** for Build Mode; `C04-02` tasks (`T-C04-02-01`–`05`) **AUTHORIZED** 2027-01-01 via `C04-02-AUTHORIZATION.md` (C04-01 gate waived for C04-02 only; C04-01 remains NOT APPROVED); `C04-03` tasks (`T-C04-03-01`–`04`) **AUTHORIZED** 2027-01-01 via `C04-03-AUTHORIZATION.md` (`C04-02` closure gate waived for `C04-03` only; `C04-02` remains **NOT APPROVED**).

| Task ID | Chapter | Task | Proposed files | Acceptance criterion | Test |
| :--- | :---: | :--- | :--- | :--- | :--- |
| `T-C04-01-01` | `C04-01` | Reconcile `POST /api/v1/classes` with spec (no client `teacherId`, `name` min 2, ownership from session) | `src/app/api/v1/classes/route.ts`, `src/modules/classroom/validation.ts` | `FND-M04-03` closed; spec-conformant validation | route test |
| `T-C04-01-02` | `C04-01` | Class detail endpoint per `DEC-M04-02` | `src/app/api/v1/classes/[classId]/route.ts` | Owner/admin `200`; cross-owner denied | route + authz test |
| `T-C04-01-03` | `C04-01` | Review `/codes` route and code service (rotation, `maxUses`, future `expiresAt`, CSPRNG) | `.../[classId]/codes/route.ts`, `src/modules/classroom/{class-codes,enrollment}.ts` | `REQ-M04-04` criteria met | unit + route |
| `T-C04-01-04` | `C04-01` | Class `name` update + archive (`is_active=false`) only if `DEC-M04-05` approved | `src/app/api/v1/classes/[classId]/route.ts` | Archive keeps codes/members | route test |
| `T-C04-01-05` | `C04-01` | `/teacher/classes` create form + detail + `ClassCodeCard` (copy/regenerate/deactivate) | `src/app/(app)/teacher/classes/**`, `src/components/classroom/class-code-card.tsx` | Indonesian copy; empty/loading/error states | vitest + build |
| `T-C04-01-06` | `C04-01` | Audit events for class/code mutations (`recordAuditEvent`) | `src/modules/auth/audit.ts` usage | Events recorded once `audit_logs` exists | DB integration (blocked) |
| `T-C04-02-01` | `C04-02` | Review `POST /api/v1/enrollments` atomic flow (code lock, count increment, duplicate) | `src/app/api/v1/enrollments/route.ts`, `src/modules/classroom/enrollment.ts` | `NFR-M04-06` met | DB integration (blocked) |
| `T-C04-02-02` | `C04-02` | Resolve `DEC-M04-03` re-enrollment behavior in service + tests | `src/modules/classroom/enrollment.ts` | Matches approved decision | unit/DB test |
| `T-C04-02-03` | `C04-02` | Review `register-student` atomicity (compensating delete, race window) | `src/app/api/v1/auth/register-student/route.ts` | No orphan user/membership | DB integration (blocked) |
| `T-C04-02-04` | `C04-02` | Student enrollment UI (`/register` or profile join) only if `DEC-M04-08` approved | `src/app/register/**` or profile route | Inline Indonesian errors; disabled submit | vitest + build |
| `T-C04-02-05` | `C04-02` | Remove/justify out-of-spec `GET /api/v1/enrollments` handler (`FND-M04-04`) | `src/app/api/v1/enrollments/route.ts` | Endpoint matches approved spec or is removed | route test |
| `T-C04-03-01` | `C04-03` | Review `GET /api/v1/classes/:classId/members` (status filter, owner-only, status code consistency) | `src/app/api/v1/classes/[classId]/members/route.ts`, `src/modules/analytics/queries.ts` | `REQ-M04-07` criteria met | route + authz test |
| `T-C04-03-02` | `C04-03` | Remove member endpoint per `DEC-M04-01` | `src/app/api/v1/classes/[classId]/members/[studentId]/remove/route.ts` | `status='removed'`, row retained, student access revoked | route + DB test |
| `T-C04-03-03` | `C04-03` | Class roster UI with remove confirmation | `src/app/(app)/teacher/classes/[classId]/page.tsx` | Roster, empty/error states, confirmation dialog | vitest + build |
| `T-C04-03-04` | `C04-03` | Audit event for member removal | `src/modules/auth/audit.ts` usage | Event recorded | DB integration (blocked) |

## Blocked on

- Plan approval and `C04-01` authorization (all tasks).
- `DEC-M04-01`–`DEC-M04-06` (and `DEC-M04-08`, `DEC-M04-10`).
- Isolated Neon branch + generated migration (`BLK-M01-03`, `_journal.json` empty).
- `C01-03C` `audit_logs` for audit tasks (`T-C04-01-06`, `T-C04-03-04`).
- Playwright/axe availability for UI/a11y verification.
