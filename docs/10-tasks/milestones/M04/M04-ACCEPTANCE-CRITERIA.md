# M04 Acceptance Criteria (Proposed)

**Status**: **`APPROVED`** (2027-01-01, human owner; see `M04-PLAN-APPROVAL.md`). No criterion below has been evaluated; result column reserved for chapter Test Mode.

| # | Criterion | Source | Result |
| :---: | :--- | :--- | :---: |
| 1 | Teacher can create a class (`name`, `subjectId`, `academicYear`) and receives an initial unique class code | `REQ-M04-01` | NOT RUN |
| 2 | `classes.teacherId` is always the session user; a client-supplied `teacherId` is ignored or rejected | `SEC-M04-01`, `AUTHORIZATION-MATRIX.md:23` | NOT RUN |
| 3 | `GET /api/v1/classes` is scoped server-side: teacher → own; student → active-enrolled; admin → all | `REQ-M04-02` | NOT RUN |
| 4 | Classroom codes are CSPRNG 8-char `^[A-Z0-9]{8}$`, DB-unique, with collision retry | `REQ-M04-04` | NOT RUN |
| 5 | Code rotation with `deactivatePrevious=true` deactivates prior codes atomically | `REQ-M04-04` | NOT RUN |
| 6 | `maxUses >= 1` and future-only `expiresAt` are enforced; invalid input → `400` | `REQ-M04-04` | NOT RUN |
| 7 | A class detail view exists and is owner/admin-only (`DEC-M04-02`) | `REQ-M04-03` | NOT RUN |
| 8 | Update/archive behavior follows the approved decision (`DEC-M04-01`/`DEC-M04-05`); no hard delete path exists | `REQ-M04-08` | NOT RUN |
| 9 | Enrollment with a valid code creates an active membership and increments `usedCount` in one transaction | `REQ-M04-05` | NOT RUN |
| 10 | Invalid, expired, inactive, or max-uses code → `400 INVALID_CLASS_CODE`, no membership created | `API-ERROR-HANDLING.md:28` | NOT RUN |
| 11 | Duplicate active enrollment → `409 CONFLICT`; `usedCount` unchanged | `API-SPEC.md:78` | NOT RUN |
| 12 | Concurrent enrollments never exceed `max_uses` (row lock + DB check constraint) | `NFR-M04-06` | NOT RUN |
| 13 | `POST /api/v1/enrollments` is student-only; `studentId` always derived from the session | `SEC-M04-02` | NOT RUN |
| 14 | Teacher lists members of owned classes only; `status` filter (`active` default, `removed` optional) works | `REQ-M04-07` | NOT RUN |
| 15 | Member removal (if `DEC-M04-01`) sets `status='removed'`, keeps the row, and revokes the student's class access | `REQ-M04-08` | NOT RUN |
| 16 | Cross-owner and cross-class requests are denied per the approved matrix (no data leaked) | `SEC-M04-01`, `SEC-M04-03` | NOT RUN |
| 17 | All classroom endpoints return `401` unauthenticated; `403` for wrong role/inactive user | `NFR-M04-01` | NOT RUN |
| 18 | All state-changing endpoints enforce CSRF origin check | `NFR-M04-04` | NOT RUN |
| 19 | Rate limits apply as specified (`30/min/user` codes, `10/min/user` enrollment) | `NFR-M04-03` | NOT RUN |
| 20 | All request inputs are validated by Zod; unknown fields never persisted | `NFR-M04-02` | NOT RUN |
| 21 | Security-sensitive classroom events are audited (`audit_logs`) or explicitly waived | `REQ-M04-09`, `SEC-M04-11` | BLOCKED (`C01-03C`) |
| 22 | User-facing copy, labels, and error messages are Indonesian | `NFR-M04-05` | NOT RUN |
| 23 | Loading, empty, and error states exist for each classroom screen | `WIREFRAME-SPEC.md:50-52` | NOT RUN |
| 24 | `pnpm typecheck`, `pnpm test`, `pnpm test:ui`, `pnpm build` pass | `NFR-M04-08` | NOT RUN |
| 25 | Live DB behavior verified on an isolated Neon branch | `BLK-M01-03` | BLOCKED |
| 26 | No unresolved Critical/High Code Review findings | `PLAN-BUILD-TEST-WORKFLOW.md` | NOT RUN |

No criterion is marked PASS. Chapter acceptance criteria are owned by the chapter Test/Review cycles after plan approval.
