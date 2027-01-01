# M04 Dependency & Risk Register

**Status**: **`APPROVED`** (2027-01-01, human owner; see `M04-PLAN-APPROVAL.md`). `DEP-M04-01`/`DEP-M04-02`/`DEP-M04-03`/`DEP-M04-04` waived or resolved by `M04-PLAN-APPROVAL.md` §2–§3; `DEP-M04-06`/`DEP-M04-07` (live DB/migration) remain failed; `DEP-M04-10`/`DEP-M04-11` waived or absent as recorded there.

## 1. Dependencies

| ID | Dependency | Type | State | Affects |
| :---: | :--- | :--- | :---: | :---: |
| `DEP-M04-01` | Formal `M03` closure with decision `APPROVED`/`COMPLETE` | Milestone precondition | **FAIL** — `M03/MILESTONE-CLOSURE.md`: `REJECTED`, `NOT COMPLETE` | All |
| `DEP-M04-02` | `M02` closure approved (auth/RBAC foundation) | Milestone | **FAIL** — `M02/MILESTONE-CLOSURE.md`: `REJECTED` | All |
| `DEP-M04-03` | Approved roadmap entry + chapter IDs for `M04 — Classroom Management` | Governance | **FAIL** — no matching roadmap entry (`FND-M04-01`) | All |
| `DEP-M04-04` | `DEC-M04-01`–`DEC-M04-06` (plus `08`, `10`) approved | Decision | **NOT GRANTED** | `C04-01`–`C04-03` |
| `DEP-M04-05` | `src/db/schema/classroom.ts` tables (`classes`, `class_codes`, `class_members`) | Schema | **PASS** — approved `C01-03A` | All |
| `DEP-M04-06` | Migration generated and applied (`_journal.json` currently `entries: []`) | Infrastructure | **FAIL** | All DB tests |
| `DEP-M04-07` | Isolated Neon branch (`BLK-M01-03`) | Infrastructure | **FAIL** | All live tests |
| `DEP-M04-08` | RBAC/session guards (`src/lib/rbac.ts`, `src/modules/auth/{session,guards}.ts`) | Code | **PRESENT, UNAPPROVED** | All |
| `DEP-M04-09` | Classroom services/routes (existing baseline) | Code | **PRESENT, UNAPPROVED** | All |
| `DEP-M04-10` | `audit_logs` table (`C01-03C`) | Schema | **ABSENT** — `recordAuditEvent` is a no-op | `REQ-M04-09` |
| `DEP-M04-11` | Playwright + axe tooling for UI/a11y | Tooling | **ABSENT** | UI/a11y tests |
| `DEP-M04-12` | Subject data seeded (`subjects`) for class creation UI | Data | **NOT VERIFIED** (`C01-05` seed not started) | `C04-01` UI |

## 2. Risks

| ID | Risk | Impact | Likelihood | Severity | Mitigation |
| :---: | :--- | :---: | :---: | :---: | :--- |
| `RISK-M04-01` | Draft plan treated as authorization despite `M03` `NOT COMPLETE` | High | Medium | High | Prominent `DRAFT / BLOCKED` labelling; no Build Mode action; human decision required |
| `RISK-M04-02` | Numbering collision (`M04` roadmap = UI; requested `M04` = Classroom) causes traceability loss | Medium | High | High | Record numbering decision before approving plan |
| `RISK-M04-03` | Existing unapproved code adopted without re-verification | High | Medium | High | `DEC-M04-06`: treat as baseline input; each chapter must Test + Review it |
| `RISK-M04-04` | Client-supplied `teacherId` in `POST /api/v1/classes` (existing) allows class assignment to another teacher | High | Medium | High | `T-C04-01-01` fix + test (`SEC-M04-01`) |
| `RISK-M04-05` | `max_uses` race permits over-enrollment | High | Low–Med | High | Row lock in one transaction + DB check constraint; concurrency test |
| `RISK-M04-06` | Class-code brute force | Medium | Medium | Medium | Rate limits + CSPRNG code space; generic invalid-code error |
| `RISK-M04-07` | No audit trail for classroom mutations until `audit_logs` exists | Medium | High | High | Implement `C01-03C` or record explicit waiver for `REQ-M04-09` |
| `RISK-M04-08` | No DB/migration → all DB-backed tests remain `BLOCKED` | High | High | High | Provision isolated Neon branch; generate/apply migration |
| `RISK-M04-09` | Out-of-spec `GET /api/v1/enrollments` handler leaks membership rows across classes | High | Medium | High | `FND-M04-04` — remove or align with approved spec |
| `RISK-M04-10` | `register-student` creates the auth user outside the transaction (compensating delete) | Medium | Medium | Medium | Review in `C04-02`; add rollback test on isolated DB |
| `RISK-M04-11` | Cross-owner error code inconsistent (`404` vs `403`) vs approved matrix | Low | Medium | Low | Decide `DEC-M04-09`; align tests |
| `RISK-M04-12` | No `/register` page → students cannot self-register through the UI | Medium | High | Medium | Decide `DEC-M04-08`; sequence UI in `C04-02` or roadmap `T-M03-05` |
| `RISK-M04-13` | Stale docs (`MODULE-MAP.md` `class_enrollments`, `DATA-FLOW.md` `/classroom/...`) mislead implementers | Low | Medium | Low | Record doc reconciliation decision; do not silently edit approved docs |
| `RISK-M04-14` | `name` min-length mismatch (schema 3 vs spec 2); no duplicate-name rule | Low | High | Low | Reconcile in `T-C04-01-01`; decide duplicate handling (`DEC-M04-07`) |

## 3. Findings recorded during planning

| ID | Severity | Description |
| :---: | :---: | :--- |
| `FND-M04-01` | High | `M04 — Classroom Management` has no roadmap entry; chapter IDs unverified |
| `FND-M04-02` | Medium | `GET /api/v1/classes/:classId` referenced by the authorization matrix but absent from `API-ENDPOINT-MAP.md` and `API-SPEC.md` |
| `FND-M04-03` | High | `src/app/api/v1/classes/route.ts:122-125` reads `teacherId` from the admin request payload — ownership must not be client-controlled |
| `FND-M04-04` | High | `GET /api/v1/enrollments` (added in the remediation session) is not in `API-SPEC.md`/endpoint map and returns raw membership rows keyed by any `classId` |
| `FND-M04-05` | Medium | Members endpoint returns `404` for cross-owner while the matrix expects `403` (deny-code consistency undecided) |
| `FND-M04-06` | Medium | No `getServerSession` call in the members route path uses the owner guard helper; ownership is checked inline |
| `FND-M04-07` | Medium | `audit_logs` absent → audit requirement cannot be satisfied or tested |
| `FND-M04-08` | Low | `MODULE-MAP.md`/`DATA-FLOW.md` still name `class_enrollments` and `/api/v1/classroom/*` |

## 4. Open decisions

`DEC-M04-01` remove endpoint; `DEC-M04-02` class detail endpoint; `DEC-M04-03` re-enrollment semantics; `DEC-M04-04` subjects source; `DEC-M04-05` no hard delete; `DEC-M04-06` adopt unapproved baseline; `DEC-M04-07` duplicate class names; `DEC-M04-08` scope of student join UI; `DEC-M04-09` 403 vs 404 for cross-owner; `DEC-M04-10` removal idempotency; plus the draft-plan governance exception and the milestone numbering correspondence.
