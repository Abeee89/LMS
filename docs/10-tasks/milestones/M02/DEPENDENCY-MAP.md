# Milestone M02 Dependency Map

## 1. Chapter Dependency Graph

```mermaid
flowchart TB
    GATE["M01 closure + DEC-M02-01 identity<br/>+ DEC-M02-02 framework baseline"] --> C01["C02-01: Auth Architecture<br/>& DB Compatibility"]
    C01 -->|"ADR-006 approved"| C02["C02-02: Auth Core Setup"]
    C02 --> C03["C02-03: Login, Registration<br/>& Session Management"]
    C03 --> C04["C02-04: Role-Based<br/>Access Control"]
    C04 --> C05["C02-05: Classroom<br/>Registration Code Foundation"]
    C05 --> C06["C02-06: Auth Security<br/>& Validation"]
    DB["C01-03A schema (users, sessions,<br/>classes, class_codes, class_members)"] -.-> C01
    DB -.-> C05
    DEC2["DEC-M01-02<br/>accounts / verifications"] -.-> C01
    DEC2 -.-> C02
    BLK["BLK-M01-03 isolated Neon DB"] -.-> C03
    BLK -.-> C05
    BLK -.-> C06
    AUD["C01-03C audit_logs schema"] -.-> C06
```

## 2. Chapter Dependencies

| Chapter | Depends On | Blocks | Notes |
| :---: | :--- | :--- | :--- |
| `C02-01` | M02 plan approval; `C01-03A` schema; `DEC-M01-02` disposition; `DEC-M02-02`/`03` | `C02-02` | Produces `ADR-006`; no code changes |
| `C02-02` | `C02-01` (ADR approved); approved dependencies | `C02-03` | Auth handler, env, session foundation |
| `C02-03` | `C02-02`; class-code validator contract; `DEC-M02-05` | `C02-04` | Registration/login/session/revocation |
| `C02-04` | `C02-03`; `C01-03A` identity/classroom schema | `C02-05` | Server-side RBAC + ownership guards |
| `C02-05` | `C02-04`; `C01-03A` classroom schema | `C02-06` | Class codes, rotation, atomic enrollment |
| `C02-06` | `C02-05`; `C01-03C` audit schema or waiver; `DEC-M02-04` | M02 closure | Hardening, tests, security review, validation |

## 3. External Gates, Decisions & Blockers

| Item | Type | Required Action | Blocks | Status / Evidence |
| :---: | :---: | :--- | :--- | :--- |
| `BLK-M02-01` | Blocker | M01 formally closed (validation + closure report) | All M02 Build | **BLOCKED** — no M01 validation/closure report; `PROGRESS.md:27` M01 In Progress |
| `BLK-M02-02` | Blocker | M01 remaining chapters completed or explicitly waived | All M02 Build | **BLOCKED** — `C01-03B`, `C01-03C`, `C01-04`, `C01-05` Not Started |
| `BLK-M01-01` | Blocker | M00 closure or explicit waiver | All M01/M02 Build | **OPEN** — M00 `PARTIAL` |
| `BLK-M01-03` | Blocker | Isolated Neon dev/test DB credentials | Live DB/session/RBAC/class-code tests | **OPEN** |
| `DEC-M01-02` | Decision | Approve definitions for `accounts`/`verifications` (Better Auth) or exclude with ADR-approved alternative | `C02-01`, `C02-02` | **OPEN** — not defined in ERD/data dictionary |
| `DEC-M01-03` / `DEC-M02-01` | Decision | Approve milestone identity: requested M02 (auth) = roadmap M03; record renumbering | All M02 Build/task IDs | **OPEN** |
| `DEC-M02-02` | Decision | Approve Next.js/React/test/lint baseline (roadmap `T-M01-01`/`02` not done) | `C02-02` runtime routes, tests | **OPEN** — no `next`/`react`/`vitest` in `package.json` |
| `DEC-M02-03` | Decision | Approve `ADR-006` Better Auth schema/driver compatibility | `C02-02` | **OPEN** — output of `C02-01` |
| `DEC-M02-04` | Decision | Approve rate-limit store (in-memory dev vs Upstash Redis) | `C02-06` | **OPEN** |
| `DEC-M02-05` | Decision | Approve teacher/admin provisioning path and first-admin bootstrap | `C02-03` | **OPEN** |

## 4. Parallelization Rules

- One chapter per Build session; do not bundle `C02-01`–`C02-06`.
- No schema or dependency change before `C02-01`/`ADR-006` approval.
- `C02-04` guard tests may run unit-only without DB; DB-backed tests require `BLK-M01-03`.
- `C02-06` audit writer requires `C01-03C`; if `audit_logs` schema absent, record blocker instead of inventing schema.
- No chapter may start before the prior chapter receives human approval and its gates are resolved or explicitly waived.

## 5. Milestone Exit Dependencies

M02 acceptance requires: M01 closure recorded or waived; all `DEC-M02-*` and `DEC-M01-02` resolved/waived; `C02-01`–`C02-06` implemented, tested, reviewed, human-approved; live DB auth/RBAC/class-code tests executed with evidence or explicit approved waiver for `BLOCKED`; no unresolved High/Critical findings; `M02-MILESTONE-VALIDATION-REPORT.md` produced.
