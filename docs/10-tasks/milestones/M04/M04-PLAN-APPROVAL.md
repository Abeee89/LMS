# Milestone `M04` Plan Approval, Governance Waiver & `C04-01` Authorization

- **Milestone**: `M04` — Classroom Management (local numbering; `DEC-M04-11` recorded below)
- **Date**: 2027-01-01
- **Recorded by**: Human project owner approval, recorded in session by the Build agent
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); worktree holds documentation/tracker updates plus untracked `M04.md`, `build/build C04-01.md`, `build/build C04-02.md`, `test/test_C04-01.md`, `test/test_C04-02.md`, and the M03 closure artifacts
- **Decision**: **APPROVED WITH EXPLICIT UPSTREAM WAIVER** — plan set approved, proposed decisions accepted, `C04-01` Build Mode authorized

---

## 1. Human Approval Granted

The human project owner explicitly approved, in the 2027-01-01 session, the recommended option:

> Approve M04 plan + waive gates + authorize C04-01 (Recommended)

with the description:

> Record human approval of the M04 plan set and proposed decisions DEC-M04-01..10, explicitly waive the M03/M02 closure precondition and numbering finding, and authorize C04-01 Class CRUD Build Mode. Then implement C04-01.

| Item | Status |
| :--- | :--- |
| `M04-IMPLEMENTATION-PLAN.md` | **APPROVED** (as amended by this record) |
| `M04-CHAPTER-MAP.md` (`C04-01` → `C04-02` → `C04-03`) | **APPROVED** |
| `M04-TASK-BREAKDOWN.md` | **APPROVED** |
| `M04-ACCEPTANCE-CRITERIA.md` | **APPROVED** |
| `M04-TEST-PLAN.md` | **APPROVED** |
| `M04-DEPENDENCY-AND-RISK-REGISTER.md` | **APPROVED** |
| `C04-01` Build Mode | **AUTHORIZED** (this chapter only) |
| `C04-02`, `C04-03` Build Mode | **NOT AUTHORIZED** (require separate human authorization after `C04-01` Test/Review/approval) |

## 2. Explicit Governance Waivers (Human Owner)

The human owner explicitly waived the following failed preconditions for `M04` execution. These waivers do **not** alter the historical records they reference and are not a retroactive approval of `M02` or `M03`:

| Dependency | Recorded state | Disposition |
| :---: | :--- | :--- |
| `DEP-M04-01` | `M03/MILESTONE-CLOSURE.md` — `REJECTED` / `NOT COMPLETE` | **WAIVED for M04** by human owner; `M03` remains `NOT COMPLETE` |
| `DEP-M04-02` | `M02/MILESTONE-CLOSURE.md` — `REJECTED` / `NOT COMPLETE`; M02 server foundation work present in HEAD but unapproved | **WAIVED for M04** by human owner; adopted as baseline per `DEC-M04-06` |
| `DEP-M04-03` (`FND-M04-01`) | No roadmap entry for `M04 — Classroom Management` | **RESOLVED** — local numbering: local `M04` = Classroom Management (requested scope), chapters `C04-01`–`C04-03` approved for traceability; the roadmap's `M04` (Design System/Role Shells) is tracked separately under local `M03` |
| `DEP-M04-04` | Proposed decisions unapproved | **RESOLVED** — see §3 |
| `DEP-M04-06` / `DEP-M04-07` | No migration applied; no isolated Neon branch (`BLK-M01-03`) | **NOT WAIVED** — live DB/migration verification remains `BLOCKED`; no migration applied |
| `DEP-M04-10` | `audit_logs` table absent (`C01-03C`) | **WAIVED for `C04-01` test evidence** — `recordAuditEvent` remains a sanitized no-op until `C01-03C`; `REQ-M04-09` recorded as `BLOCKED`/waived for this chapter's live-test gate only |
| `DEP-M04-11` | Playwright/axe absent | **NOT WAIVED** — UI browser/a11y verification remains `BLOCKED`/not run |
| `DEP-M04-12` | Subject seed status unknown | **RESOLVED** — `DEC-M04-04` read seeded `subjects` only; UI shows an Indonesian alert when no subjects exist |

## 3. Approved Decisions (`DEC-M04-01`–`DEC-M04-11`)

All decisions proposed in `M04-DEPENDENCY-AND-RISK-REGISTER.md` §4 are **APPROVED** with the clarifications below:

| ID | Decision | Status / clarification |
| :---: | :--- | :--- |
| `DEC-M04-01` | `POST /api/v1/classes/:classId/members/:studentId/remove` sets `status='removed'`; no hard delete; membership history retained | APPROVED — implemented only in `C04-03` |
| `DEC-M04-02` | Add `GET /api/v1/classes/:classId` (owner teacher, admin; student active-enrolled view) | APPROVED — implemented in `C04-01`; student view omits class codes |
| `DEC-M04-03` | Re-enrollment reactivates the same `class_members` row and increments `used_count` | APPROVED — `C04-02` scope |
| `DEC-M04-04` | Subjects read from seeded `subjects` only; no new `/subjects` endpoint | APPROVED — implemented by server-side read in `C04-01` UI |
| `DEC-M04-05` | `C04-01` CRUD bounded to Create / Read / Update `name` / Archive (`is_active=false`); delete never offered | APPROVED — implemented in `C04-01` via `PATCH /api/v1/classes/:classId` with `name` and/or `isActive: false`; `isActive: true` (reactivation) is **not** approved and rejected by validation |
| `DEC-M04-06` | Treat existing unapproved classroom code as baseline input; each chapter re-verifies it in Test + Review | APPROVED |
| `DEC-M04-07` | Duplicate class `name` + `academicYear` allowed (no uniqueness constraint exists) | APPROVED — duplicates allowed; no duplicate rule added |
| `DEC-M04-08` | Student join UI scope | APPROVED as plan proposal — sequenced in `C04-02` only if separately authorized |
| `DEC-M04-09` | Cross-owner deny code | APPROVED — cross-owner teacher → `403 FORBIDDEN`; nonexistent class → `404 NOT_FOUND`; student non-member → `403 FORBIDDEN` (matching `AUTHORIZATION-MATRIX.md:24`) |
| `DEC-M04-10` | Member removal idempotency | APPROVED as plan proposal — `C04-03` scope |
| `DEC-M04-11` | Local milestone/chapter numbering (`M04` = Classroom Management; `C04-01`–`C04-03`) | APPROVED (resolves `FND-M04-01` numbering correspondence) |

## 4. Scope Authorized This Session

Only **`C04-01` — Class CRUD** tasks `T-C04-01-01`–`T-C04-01-06` are authorized:

1. `POST /api/v1/classes` spec reconciliation (session-derived ownership; no client `teacherId`; `name` 2–120; atomic class + initial code; audit call).
2. `GET /api/v1/classes` scoping review (teacher own / student active-enrolled / admin all; deterministic ordering).
3. `GET /api/v1/classes/:classId` per `DEC-M04-02`.
4. `PATCH /api/v1/classes/:classId` — update `name`, archive via `isActive: false` per `DEC-M04-05`; no `DELETE` path.
5. `POST /api/v1/classes/:classId/codes` review (CSPRNG collision retry inside transaction; rotation; validation).
6. `/teacher/classes` list + create form, `/teacher/classes/[classId]` detail, `ClassCodeCard`, loading/error/empty/success states, Indonesian copy.
7. Unit tests for `C04-01` schemas and code generator properties.
8. `C04-01` implementation report; API spec/endpoint map amendments for `DEC-M04-02`/`DEC-M04-05`; progress/log updates.

Out of scope remains: enrollment (`C04-02`), member roster/removal (`C04-03`), subjects CRUD, hard delete, teacher reassignment, reactivation, analytics, migrations, production data.

## 5. Constraints Preserved

- No `M03`/`M02` record rewritten; no milestone/chapter marked `COMPLETE`.
- No migration generated or applied; no production data touched.
- Live DB verification remains `BLOCKED` (`BLK-M01-03`).
- `C04-01` completion requires Test `PASS`, Code Review `APPROVED`, and separate human approval; Build Mode stops at `READY FOR TEST`.

## 6. Consistency Check

- Approval granted by explicit human owner response in the 2027-01-01 session; recorded here by the Build agent at the human owner's direction.
- `PROGRESS.md` §2E and `IMPLEMENTATION-LOG.md` record this approval and the `C04-01` Build entry.
- Prior statuses in `M03/MILESTONE-CLOSURE.md` (`REJECTED` / `NOT COMPLETE`) and `M02/MILESTONE-CLOSURE.md` (`REJECTED` / `NOT COMPLETE`) remain unchanged; only the `M04` execution gate is waived.
