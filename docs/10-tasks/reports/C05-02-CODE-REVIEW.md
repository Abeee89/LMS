# `C05-02` — Teacher Module Authoring UI — Code Review

- **Milestone**: `M05` — Curriculum, Learning Objectives, Modules & Multimedia
- **Chapter**: `C05-02` — Teacher Module Authoring UI
- **Review date**: 2027-01-02
- **Reviewer role**: Principal Software Engineer / Security Reviewer (Code Review Mode)
- **Repository baseline**: branch `main`, HEAD `cc9bd41` (`up M5 C02`); working tree only carries `C05-02` Build/Test records (`C05-02-BUILD-REPORT.md`, `C05-02-TEST-REPORT.md`, `PROGRESS.md`, `IMPLEMENTATION-LOG.md`)
- **Build report**: `docs/10-tasks/reports/C05-02-BUILD-REPORT.md` — Final status **`BLOCKED`**
- **Test report**: `docs/10-tasks/reports/C05-02-TEST-REPORT.md` — Final verdict **`BLOCKED`**
- **Mode**: Code Review only — no application source modified, no Human Approval granted
- **Final verdict**: **`BLOCKED`**

---

## 1. Review Scope

Independent review of `M05 / C05-02` against:

- `AGENTS.md` (governance, security, DB, testing rules)
- `docs/10-tasks/milestones/M05/M05-IMPLEMENTATION-PLAN.md` (approved plan, `DEC-M05-01`–`DEC-M05-05`, §5 acceptance criteria)
- `docs/10-tasks/milestones/M05/M05-PLAN-APPROVAL.md`, `C05-01-AUTHORIZATION.md`
- `docs/10-tasks/reports/C05-01-BUILD-REPORT.md`, `C05-01-TEST-REPORT.md`, `C05-01-CODE-REVIEW.md`
- `docs/10-tasks/reports/C05-02-BUILD-REPORT.md`, `C05-02-TEST-REPORT.md`
- `docs/04-api/API-SPEC.md` §4, `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md`
- `docs/02-architecture/adr/ADR-001` (modular monolith), `ADR-003` (RBAC)
- `docs/10-tasks/PROGRESS.md` §2F, `docs/10-tasks/IMPLEMENTATION-LOG.md`

Reviewed source surface (expected `C05-02` scope per `M05-IMPLEMENTATION-PLAN.md` §3):

- `src/app/(app)/teacher/modules/**` — **does not exist**
- `src/components/modules/**` — **does not exist**
- A `C05-02` module update/publish API route — **does not exist** (`DEC-M05-02` deferred)

Only the `C05-01` domain layer exists in the tree:

- `src/modules/curriculum/validation.ts`, `src/modules/curriculum/modules.ts`
- `src/app/api/v1/modules/route.ts`, `src/app/api/v1/modules/[moduleId]/materials/route.ts`
- `test/curriculum-c05-01.test.mjs`

Non-mutating verification executed: `.\node_modules\.bin\tsc.cmd --noEmit` (exit `0`), `git status --short`, `git log --oneline -3`, and `Test-Path` evidence checks.

## 2. Reviewed Artifacts and Precondition Check

| # | Precondition | Evidence | Result |
| :---: | :--- | :--- | :---: |
| 1 | Build Mode reports `READY FOR TEST` | `C05-02-BUILD-REPORT.md` §11 — **`BLOCKED`**; implementation not started | **FAIL** |
| 2 | Test Mode reports `PASS` | `C05-02-TEST-REPORT.md` §13 — **`BLOCKED`**; all four preconditions failed, no functional cases executed | **FAIL** |
| 3 | `C05-01` has formal Human Approval | `docs/10-tasks/reports/C05-01-APPROVAL.md` absent (`Test-Path` = `False`); `C05-01-TEST-REPORT.md` §13 `FAIL` (`DEF-C05-01-01` High); `C05-01-CODE-REVIEW.md` §11 `BLOCKED` (`CR-01` High) | **FAIL** |
| 4 | `C05-02` dependencies are satisfied | `C05-01` incomplete/unapproved; `DEC-M05-02` module update/publish endpoint decision + API-SPEC amendment absent; `M05-PLAN-APPROVAL.md:25` and `C05-01-AUTHORIZATION.md:16` → `C05-02` **NOT AUTHORIZED**; no `C05-02-AUTHORIZATION.md` | **FAIL** |
| 5 | `C05-02` specification / acceptance criteria exist | No `C05-02` spec document; only the title + chapter-map row in `M05-IMPLEMENTATION-PLAN.md` §3; no dedicated `C05-02` acceptance criteria | **MISSING** |
| 6 | `M05` risk register exists | `docs/10-tasks/milestones/M05/M05-RISKS-AND-BLOCKERS.md` absent (`Test-Path` = `False`); same gap recorded in `C05-01-CODE-REVIEW.md` §2 row 4 | **MISSING** |

All four mandatory preconditions fail and two required review inputs are missing → review verdict is **`BLOCKED`**. The review areas below are recorded in the required format with findings that explain why no acceptance verdict can be issued.

## 3. Architecture Findings

- No `C05-02` implementation exists to review: no `/teacher/modules` route segment, no module authoring components, no publish controls, no module update/publish API route. `Test-Path` for `src/app/(app)/teacher/modules` = `False`; `glob src/**/*module*` returns only `src/modules/curriculum/modules.ts`.
- The existing tree remains consistent with `ADR-001` (modular monolith: validation → domain service → route handlers) and reuses `src/components/ui/*`, `src/components/shared/state-feedback.tsx`, and the `classroom` component patterns from `M04`. There is no architectural drift introduced, because nothing was added.
- **CR2-01 (BLOCKER, Architecture / Governance)** — `C05-02` has no implementation and no approved specification. `M05-IMPLEMENTATION-PLAN.md` §3 describes the chapter only as "`/teacher/modules` authoring screens + module publish controls (requires `C05-01` + an approved module update/publish endpoint decision)". Server/client boundaries, data flow for authoring screens, and the material attach flow cannot be assessed.
- **CR2-02 (HIGH, Architecture)** — The publish/unpublish control contract required by `DEC-M05-02` ("publish/unpublish editing is deferred to `C05-02` pending an API-SPEC amendment") does not exist: no `PATCH /api/v1/modules/:moduleId` route, no API-SPEC amendment. `C05-02` cannot be implemented or reviewed against a non-existent contract.

## 4. Code Quality Findings

- No `C05-02` source files exist; type safety, error handling, naming, duplication, and complexity checks are **NOT APPLICABLE**.
- Baseline typecheck remains green: `tsc --noEmit` exit `0` (no code change since HEAD `cc9bd41`).
- No unnecessary complexity, dead code, or convention deviation introduced by this chapter (nothing added).
- Pre-existing informational `C05-01` notes (`CR-05` `sort_order` race, `CR-07` JSON body parse duplication, `CR-08` empty `?status=` → `400`, `CR-11` no pagination) are unchanged and not re-scoped to `C05-02`.

## 5. Security Findings

- No `C05-02` authentication/authorization surface exists to review (no routes, no pages, no server actions). Unauthenticated rejection, RBAC, ownership checks, IDOR prevention, and cross-user isolation for `C05-02` are **NOT APPLICABLE / UNTESTABLE**.
- **CR2-03 (HIGH, inherited, OPEN)** — `C05-01` High finding `CR-01` / `DEF-C05-01-01` remains un-remediated in committed `src/modules/curriculum/validation.ts`: `sanitizeMarkdown` fails to strip inline `on*` event handlers not preceded by whitespace (`<img src="x"onerror=...>`, `<img/src=x/onerror=...>`), and further bypasses were recorded in `C05-01-CODE-REVIEW.md` §5 (`<svg/onload>`, newline + `/`, entity-encoded `javascript:`, CSS `expression`). Impact: stored XSS risk for any future reader or authoring UI that renders raw Markdown; `C05-02` teacher authoring UI would become a write path for such payloads. Evidence: `C05-01-TEST-REPORT.md` §8, `C05-01-CODE-REVIEW.md` §5.
- **CR2-04 (MEDIUM, inherited, OPEN)** — `C05-01` `CR-02` / `DEF-C05-01-02`: `createMaterialSchema` accepts `mediaUrl` on `type: "text"` and `contentMarkdown` on media types. `C05-02` authoring UI would surface this over-permissive contract.
- **CR2-05 (MEDIUM, inherited, OPEN)** — `C05-01` `CR-10`: no document requires the `C05-03` (and by extension any `C05-02` preview) renderer to disable raw HTML or apply an allowlist sanitizer. Spec gap that must be closed before authoring UI exposes Markdown.
- **CR2-06 (LOW, inherited, OPEN)** — `C05-01` `CR-03` / `DEF-C05-01-03`: `isAllowedMediaUrl` accepts loopback/private-host `https` URLs (`https://localhost`, `127.0.0.1`, `[::1]`).
- Verified baseline controls (unchanged): `C05-01` routes enforce `assertTrustedOrigin` before session, require roles `["teacher","admin"]` on writes, derive `createdBy` from session, and apply SQL-level role scoping; no secrets or provider keys in client-reachable code. No `C05-02`-specific control verification possible.

## 6. Database and API Findings

- No `C05-02` schema, migration, query, or API route exists. Schema consistency and API contract consistency for `C05-02`: **NOT APPLICABLE**.
- **CR2-07 (HIGH, API contract gap)** — No module update/publish endpoint and no material listing endpoint exist (`DEC-M05-02`), so the authoring UI has no read-back surface for a module's materials nor a publish control backing API. Implementing the UI without the planned API-SPEC amendment would require inventing contracts, violating `AGENTS.md` §8/§10.
- `C05-01` committed API contracts remain as documented in `API-SPEC.md` §4; no `C05-02` amendment was made.
- Live DB remains **BLOCKED**: `BLK-M01-03` (`DATABASE_URL` unset, `src/db/migrations/meta/_journal.json` `entries: []`); no transaction/data-integrity verification possible.
- No duplicate or unapproved DDL; no `learning_modules`/`learning_materials` schema change.

## 7. Frontend Findings

- No frontend code delivered. Responsive layout, accessibility, state management, loading/empty/error/success states, and design-system compliance for `/teacher/modules`: **NOT APPLICABLE**.
- Available reusable UI components that `C05-02` would be expected to reuse exist in tree: `src/components/ui/{alert,badge,button,card,input,skeleton}.tsx`, `src/components/shared/state-feedback.tsx`, plus `src/components/classroom/*` patterns — recorded as the expected baseline, not reviewed for `C05-02` usage.
- Browser/a11y verification tooling absent (`DEP-M04-11`: Playwright/axe not installed), so even a delivered UI could not be accessibility-verified in this environment.
- **CR2-08 (TODO for future Build)** — When `C05-02` is authorized and implemented, the authoring form must not render submitted `contentMarkdown` as raw HTML (ties to `CR-10`/`CR2-05`); no authoring preview with `dangerouslySetInnerHTML` is acceptable without an allowlist sanitizer.

## 8. Testing Findings

- `C05-02` test suite: **absent** (no `test/*c05-02*` file). `test/test_C05-02.md` is the Test Mode prompt; its report records **BLOCKED** with all functional/auth/API/security/UI/E2E cases `NOT RUN` (`C05-02-TEST-REPORT.md` §4.3).
- Baseline executed in Test Mode (re-verified in this review as non-mutating): `tsc --noEmit` exit `0`; node tests `68/68 pass`, `fail 0` (53 baseline + 15 `C05-01`).
- **CR2-09 (HIGH, Testing gap)** — No functional, authorization, security, or UI coverage exists for `C05-02`; the code-review requirement "Implementation follows approved specification" (precondition 4) cannot be assessed without tests and without an implementation.
- **CR2-10 (MEDIUM, inherited)** — `C05-01` `CR-04`: regression tests for the sanitizer bypass payloads, mixed material fields, and loopback URLs are still missing; these would be prerequisites for authoring flows in `C05-02`.
- **CR2-11 (LOW, blocked)** — `C05-01` `CR-12`: DB-backed authorization cases `D-01`–`D-10` remain unexecuted (`BLK-M01-03`, `C01-03C`); `C05-02` would inherit the same constraint.
- `eslint` absent; lint cannot be run (`DEP-M04-11` practice).

## 9. Scope Compliance

- `C05-02` scope (`M05-IMPLEMENTATION-PLAN.md` §3): **NOT IMPLEMENTED**. No unauthorized features were introduced; equally, no authorized functionality exists.
- No unapproved business rules added; no schema changes; no new dependencies; no future chapter work (`C05-03` not started).
- Governance: `C05-02` remains **NOT AUTHORIZED** (`M05-PLAN-APPROVAL.md:25`, `C05-01-AUTHORIZATION.md:16`, `PROGRESS.md` §2F). `M04` remains `BLOCKED`/`NOT COMPLETE`; its closure waiver covered `M05`/`C05-01` only. `C05-01` has no Human Approval record.
- Existing `C05-01` code was not modified by this review; only documentation artifacts were added.

## 10. Finding Summary

| ID | Severity | Area | Location | Status |
| :---: | :---: | :--- | :--- | :---: |
| CR2-01 | **CRITICAL** | Governance / no implementation, no spec | `docs/10-tasks/milestones/M05/`; `src/app/(app)/teacher/modules` absent | BLOCKER |
| CR2-02 | **HIGH** | Architecture / publish endpoint contract missing (`DEC-M05-02`) | `API-SPEC.md` §4; no `PATCH /api/v1/modules/:moduleId` | OPEN |
| CR2-03 | **HIGH** | Security / inherited sanitizer bypass (`CR-01`/`DEF-C05-01-01`) | `src/modules/curriculum/validation.ts` | OPEN |
| CR2-07 | **HIGH** | API contract gap / no material listing or publish API | `src/app/api/v1/modules/**` | OPEN |
| CR2-09 | **HIGH** | Testing / no `C05-02` tests; precondition 4 unassessable | `test/` | OPEN |
| CR2-04 | MEDIUM | Security / inherited mixed material fields (`CR-02`) | `src/modules/curriculum/validation.ts` | OPEN |
| CR2-05 | MEDIUM | Security spec gap / renderer sanitization (`CR-10`) | `docs/10-tasks/milestones/M05/` | OPEN |
| CR2-10 | MEDIUM | Testing / inherited missing regression tests (`CR-04`) | `test/curriculum-c05-01.test.mjs` | OPEN |
| CR2-06 | LOW | Security / inherited loopback media URLs (`CR-03`) | `src/modules/curriculum/validation.ts` | OPEN |
| CR2-11 | LOW | Testing / DB cases blocked (`BLK-M01-03`) | Test report §4.3 | BLOCKED |
| CR2-08 | LOW | Frontend / future authoring preview must be sanitized | `src/app/(app)/teacher/modules` (future) | TODO |
| — | MISSING | Artifact / `C05-02` spec + acceptance criteria | `docs/10-tasks/milestones/M05/` | MISSING |
| — | MISSING | Artifact / `M05` risk register | `docs/10-tasks/milestones/M05/M05-RISKS-AND-BLOCKERS.md` | MISSING |
| — | MISSING | Artifact / `C05-02-AUTHORIZATION.md` | `docs/10-tasks/milestones/M05/` | MISSING |

No `C05-02` code findings exist beyond absence findings; all code-level findings are inherited open `C05-01` items carried into the review because `C05-02` is a declared dependent of `C05-01`.

## 11. Final Verdict

**`BLOCKED`**

Reasons:

1. **Precondition 1 fails** — Build Mode reports **`BLOCKED`**, not `READY FOR TEST` (`C05-02-BUILD-REPORT.md` §11).
2. **Precondition 2 fails** — Test Mode reports **`BLOCKED`**, not `PASS` (`C05-02-TEST-REPORT.md` §13); no `C05-02` functional case was executed.
3. **Precondition 3 fails** — `C05-01` has no formal Human Approval; its Test verdict is `FAIL` and Code Review verdict is `BLOCKED` with `CR-01` High open.
4. **Precondition 4 fails** — `C05-02` is `NOT AUTHORIZED`, has no specification or acceptance criteria, has no `DEC-M05-02` publish-endpoint decision, and has no implementation; the `M05` risk register is missing.
5. **No implementation exists to review** — `src/app/(app)/teacher/modules` absent; no authoring components; no publish/material-listing API. Architecture, code quality, frontend, and API review areas are therefore `NOT APPLICABLE`, not approved.
6. **Inherited High finding open** — `CR2-03` (`CR-01`/`DEF-C05-01-01`) sanitizer bypass remains in committed `C05-01` source.

This review cannot issue `APPROVED`, `APPROVED WITH MINOR ISSUES`, `CHANGES REQUIRED`, or `REJECTED`: there is no `C05-02` change set to approve, request changes on, or reject. Required remediation before `C05-02` can be implemented, tested, and reviewed:

1. Remediate `C05-01` (`CR-01` High fix + allowlist sanitizer or render-time escaping; decide `CR-02`/`CR-03`; add regression tests `CR-04`; define `CR-10` renderer requirement), re-run `test/test_C05-01.md` to `PASS`, re-run Code Review to `APPROVED`/`APPROVED WITH MINOR ISSUES`, and record `docs/10-tasks/reports/C05-01-APPROVAL.md`.
2. Author and human-approve `C05-02` specification + acceptance criteria and `C05-02-AUTHORIZATION.md`, including the `DEC-M05-02` module update/publish endpoint decision and `API-SPEC.md` amendment (module `PATCH`/publish + material listing).
3. Create `docs/10-tasks/milestones/M05/M05-RISKS-AND-BLOCKERS.md` (or record an explicit human waiver).
4. Implement `C05-02` in Build Mode to `READY FOR TEST`, then Test Mode, then re-review.

Not performed: application source modification, Human Approval, `C05-03`. Awaiting the formal approval stage and the next explicit instruction.
