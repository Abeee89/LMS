# M04 Test Plan (Proposed)

**Status**: **`APPROVED`** (2027-01-01, human owner; see `M04-PLAN-APPROVAL.md`). No test listed here has been executed for `M04`.

## 1. Required test levels

| Level | Scope | Vehicle | Availability |
| :--- | :--- | :--- | :---: |
| Unit | Zod schemas (`createClassSchema`, `createClassCodeSchema`, `enrollSchema`), code generator properties, scope predicates, status validation | `pnpm test` (node test runner) | Runner present |
| DB integration | Enrollment atomicity, `max_uses` concurrency, duplicate `409`, ownership queries, member removal | Requires isolated Neon branch + migration | **BLOCKED** (`BLK-M01-03`, empty migration journal) |
| Authorization | Role matrix per endpoint, cross-owner, cross-class, self-only enrollment, inactive-user denial | Integration against DB/session fixtures | **BLOCKED** |
| API/route | Status codes, error envelope, CSRF origin, rate limits | Route-handler invocation | Partly **BLOCKED** |
| UI | `/teacher/classes` list/create/detail, roster, empty/loading/error, form submit | `vitest` + Testing Library; Playwright if installed | Playwright absent |
| Accessibility | Landmarks, labels, focus visible, `role="alert"`, reduced motion | `@axe-core/playwright` | Absent |
| Regression | Existing baseline suites | `pnpm test`, `pnpm test:ui`, `pnpm typecheck`, `pnpm build` | Runnable (31 node tests, 2 vitest, build) |

## 2. Scenarios

See `M04-IMPLEMENTATION-PLAN.md` §8.2 (`T-M04-01`–`T-M04-24`). Summary by category:

- **Class CRUD** (`T-M04-01`–`08`): create, ownership enforcement, role denial, scoping, code properties, rotation, validation.
- **Enrollment** (`T-M04-09`–`15`, `T-M04-19`): success, invalid/expired/inactive/full code, duplicate, re-enrollment per `DEC-M04-03`, concurrency, teacher denied, body `studentId` ignored, rate limit.
- **Membership** (`T-M04-20`–`22`): owner-only roster, status filter, removal effect, post-removal access denial.
- **Cross-cutting** (`T-M04-16`–`18`, `T-M04-23`–`24`): unauthenticated `401`, inactive `403`, CSRF, audit (blocked), regression.

## 3. Expected outcomes (summary)

- Every `401`/`403`/`404`/`400`/`409`/`429` matches `API-ERROR-HANDLING.md`.
- No cross-owner or cross-class data in any response body.
- `used_count` never exceeds `max_uses`; no orphan membership on failure.
- Removed membership cannot access the class.
- All classroom screens render empty/loading/error states in Indonesian.

## 4. Out of scope for `M04` tests

- Assessment, simulation, analytics, AI tutor behaviors.
- Performance/load testing (roadmap `M15`).
- Class-level capacity (not an approved requirement).

## 5. Status vocabulary

`PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, `DEFERRED` — per `PLAN-BUILD-TEST-WORKFLOW.md` §4. Only executed results may be recorded in chapter test reports.
