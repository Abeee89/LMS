# Chapter C03-02 Test & Validation Report — Application Layout

- **Milestone**: `M03` — Dashboard & UI Foundation (requested scope; roadmap correspondence unresolved — `PREREQUISITE-VALIDATION.md` §3)
- **Chapter**: `C03-02` — Application Layout
- **Test Date**: 2026-12-29 (re-run against the populated `test/test_C03-02.md`; supersedes the earlier 0-byte-prompt record from the same date)
- **Test Prompt**: `test/test_C03-02.md` — present, 210 lines / 5,077 bytes (uncommitted modification at `HEAD` `218c3b0`; previously 0 bytes); §1 entry gate: confirm `C03-02` Build Mode received human approval, else stop and report
- **Test Plan**: `docs/10-tasks/milestones/M03/M03-TEST-PLAN.md` — **ABSENT**; test IDs below are assigned locally (`T-C03-02-nn`) from `test/test_C03-02.md` §3–§9 and are not traceable to an approved plan
- **Tested Baseline**: branch `main`, HEAD `218c3b0` (`test  M03 C02`); worktree holds the user-modified `test/test_C03-02.md` plus this report's tracker edits (`IMPLEMENTATION-LOG.md`, `PROGRESS.md`); no source, dependency, or config change (`git diff --name-only -- src package.json tsconfig.json` → 0 lines)
- **Final Status**: **`BLOCKED`** — entry gate unmet: `test/test_C03-02.md` §1 requires confirmed `C03-02` Build Mode human approval. None exists — `C03-02` Build Mode stopped at its §1 entry gate (`build/build C03-02.md:34-36`; `IMPLEMENTATION-LOG.md` row 63; `PREREQUISITE-VALIDATION.md` §7), no `C03-02` implementation or `C03-02-IMPLEMENTATION-REPORT.md` exists, `C03-01` is `REJECTED` for closure (`C03-01-APPROVAL.md` §3, §5, §6 → `C03-02` `NOT AUTHORIZED`), and `M02/MILESTONE-CLOSURE.md:131` records `M03` `NOT AUTHORIZED`.

## 1. Testing Scope

Per `test/test_C03-02.md` §3–§9:

1. Application shell (§3): shell, sidebar, header, main content area, user profile area, integration of shared Design System components, consistency across protected pages, loading and error states
2. Role-aware navigation (§4): Admin, Teacher, Student navigation per `AUTHORIZATION-MATRIX.md`; restricted items hidden; authorization regression (hiding items ≠ authorization; unauthorized access rejected; client-side role manipulation fails; existing RBAC intact)
3. Authentication and session (§5): authenticated access, unauthenticated handling, invalid sessions, logout via existing flow and session invalidation, no token exposure, profile data from the session
4. Responsive (§6): desktop, tablet, mobile; sidebar/header/content adaptation; mobile navigation open/close; touch and keyboard; no horizontal overflow; no clipped items; readability
5. Accessibility (§7): navigation landmarks, semantic HTML, keyboard navigation, visible focus, accessible labels, drawer focus management, ARIA, screen reader behavior, heading hierarchy, Escape-key behavior
6. Integration and regression (§8): `C03-01` components within the layout, existing auth pages, protected routes, RBAC behavior, public routes, route conflicts/redirects
7. Test execution (§9): unit, component, integration, E2E, authorization, accessibility, responsive tests, TypeScript checks, lint, build validation; report fields: Test ID, Scenario, Expected result, Actual result, Status, Evidence reference

No item can be exercised: `C03-02` has no implementation and `C03-01` has no Design System components.

## 2. Test Environment

| Item | Value |
| :--- | :--- |
| Repository | `D:/Skripsi/V3`, branch `main`, HEAD `218c3b0` (`test  M03 C02`) |
| Runtime | Node `v24.13.1`; `pnpm` not on shell PATH (commands run via `./node_modules/.bin/*`) |
| Database | No isolated Neon dev/test branch (`BLK-M01-03`); no `.env`; no DB-dependent UI test applicable |
| Test accounts | None exist — no auth flow (`C02-03` unimplemented); no test DB; no fixtures for Admin/Teacher/Student |
| Dependencies installed | `better-auth@1.7.32`, `@better-auth/drizzle-adapter@1.7.32`, `@neondatabase/serverless`, `drizzle-orm`, `next 16.5.3`, `react 19.3.1`, `react-dom 19.3.1`, `zod`; dev: `@types/node`, `drizzle-kit`, `typescript` |
| Frontend/test/lint packages | **ABSENT** — `tailwindcss`, `@tailwindcss/postcss`, `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`, `motion`, `@radix-ui/react-dialog`, `@types/react`, `@types/react-dom`, `vitest`, `@playwright/test`, `@axe-core/playwright`, `eslint` |
| Scripts | `typecheck`, `test`, `db:generate`, `db:migrate`, `db:check` — no `dev`, `build`, `lint` |
| TypeScript config | no `jsx`; `lib: ["ES2022"]`; `types: ["node"]`; `include: ["src/**/*.ts", "drizzle.config.ts"]` (no `.tsx`) |
| Test runner (existing) | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs` — 20 tests |
| Application source baseline | `find src -type f` → 11 files (auth route, `src/db/**`, `src/lib/{auth,env}.ts`); `src/components/`, `src/modules/`, `src/lib/rbac.ts` absent; 0 `*.tsx`, 0 `*.css`; `src/app/` only `api/auth/[...all]/route.ts` |

## 3. Entry Gate Check (`test/test_C03-02.md` §1)

| # | Requirement | Observed state | Result |
| :---: | :--- | :--- | :---: |
| 1 | `C03-02` Build Mode human approval (`:26`) | None recorded; `C03-02` Build stopped at `build/build C03-02.md:34-36` (`IMPLEMENTATION-LOG.md` row 63); `C03-01-APPROVAL.md` §6 `C03-02` `NOT AUTHORIZED` | **BLOCKED** |
| 2 | Approved M03 Implementation Plan, Chapter Map, Acceptance Criteria, Test Plan, Dependency Map (`:13-17`) | All 7 M03 plan artifacts absent; `docs/10-tasks/milestones/M03/` holds `PREREQUISITE-VALIDATION.md`, `C03-01-{TEST-REPORT,CODE-REVIEW,APPROVAL}.md`, `C03-02-TEST-REPORT.md` | **BLOCKED** |
| 3 | `C03-01` implementation, test, review, approval artifacts (`:18`) | `C03-01-IMPLEMENTATION-REPORT.md` absent; Test `BLOCKED`; Code Review `REJECTED`; Approval `REJECTED` (human approval NOT GRANTED) | **FAIL** |
| 4 | `C03-02` implementation report and layout/navigation docs (`:19-21`) | `C03-02-IMPLEMENTATION-REPORT.md` absent; no Application Layout or navigation structure documentation | **BLOCKED** |
| 5 | Actual application layout source (`:22`) | `src/app/` only `api/auth/[...all]/route.ts`; no `layout.tsx`, `page.tsx`, route groups; `src/components/` absent; 0 `*.tsx` | **BLOCKED** |
| 6 | Existing authentication and RBAC implementation (`:23`) | `rg "getServerSession\|requireRole\|requireSession\|SessionUser" src` → no matches; `src/modules/`, `src/lib/rbac.ts` absent; `C02-03`–`C02-06` unimplemented | **BLOCKED** |
| 7 | Existing test conventions for §9 checks (`:24`, §9) | `vitest`, `@playwright/test`, `@axe-core/playwright`, `eslint` absent; no `lint`/`build` scripts; `test/*.mjs` = `env`, `schema`, `auth` only | **BLOCKED** |
| 8 | `M03` / M02 prerequisites (`M03.md` §2) | `M02/MILESTONE-CLOSURE.md:7-8,131` — M02 `REJECTED`/`NOT COMPLETE`; `M03` `NOT AUTHORIZED` | **FAIL** |

## 4. Application Shell Tests (`test/test_C03-02.md` §3)

| Test ID | Scenario | Expected result | Actual result | Status | Evidence reference |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `T-C03-02-01` | Application shell renders | Shell with sidebar, header, main content for authenticated users | No shell exists; `src/app/` has only `api/auth/[...all]/route.ts`; `find src -type f` → 11 files | **BLOCKED** | `ls src/app` → `api`; `src/components/` absent |
| `T-C03-02-02` | Sidebar renders | Sidebar navigation visible on desktop | No sidebar component; 0 `*.tsx` under `src/` | **BLOCKED** | `find src -name "*.tsx"` → 0 |
| `T-C03-02-03` | Header renders | Top header rendered | No header component | **BLOCKED** | 0 `*.tsx`; `rg -c "className\|use client\|design-token\|--color-\|tokens\." src` → exit 1 |
| `T-C03-02-04` | Main content area renders | Main area adapts to sidebar | No layout component | **BLOCKED** | `src/app/layout.tsx` absent |
| `T-C03-02-05` | User profile area renders | Display name, role, avatar/initials, profile menu | No profile component; no session source | **BLOCKED** | `rg "getServerSession\|requireRole\|SessionUser" src` → no matches |
| `T-C03-02-06` | Shared Design System components integrated | Shell uses `C03-01` primitives (Button, etc.) | `C03-01` not implemented; `src/components/` absent; 0 `*.css` | **BLOCKED** | `C03-01-APPROVAL.md` `REJECTED`; 0 `*.tsx`/`*.css` |
| `T-C03-02-07` | Layout consistent across protected pages | Same shell on all protected routes | No protected route groups or pages exist | **BLOCKED** | `src/app/` only `api/auth/[...all]/route.ts` |
| `T-C03-02-08` | Loading and error states behave correctly | Loading/error boundaries render per design | No components or states; no `error.tsx`/`loading.tsx` | **BLOCKED** | `src/app/` contains only `api` |

## 5. Role-Aware Navigation Tests (`test/test_C03-02.md` §4)

| Test ID | Scenario | Expected result | Actual result | Status | Evidence reference |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `T-C03-02-09` | Admin sees approved Admin navigation; destinations match `AUTHORIZATION-MATRIX.md` | Admin nav items only; each destination exists as a route | No navigation component, no route table, no test account | **BLOCKED** | `src/components/` absent; `src/app/` only auth route |
| `T-C03-02-10` | Teacher sees approved Teacher navigation; no Admin-only items | Teacher nav items per matrix; Admin items hidden | No navigation, no role source in `src/` | **BLOCKED** | `src/modules/` absent; `src/lib/rbac.ts` absent |
| `T-C03-02-11` | Student sees approved Student navigation; no Admin/Teacher items | Student nav items per matrix; restricted items hidden | No navigation, no role source | **BLOCKED** | `src/lib/rbac.ts` absent |
| `T-C03-02-12` | Authorization regression: hiding items does not replace server-side authorization | Direct URL access to unauthorized route rejected server-side (`403`/redirect) | No protected routes exist to attempt; no RBAC helpers | **BLOCKED** | `src/app/api/v1/` absent; `requireRole`/`requireSession` absent |
| `T-C03-02-13` | Client-side role manipulation does not grant access | Tampered client state still rejected by server checks | No client role state; no routes; untestable | **BLOCKED** | 0 `*.tsx`; no `use client` usage |
| `T-C03-02-14` | Existing RBAC behavior remains intact | `C02-04` RBAC helpers and tests unchanged and passing | `C02-04` implementation absent (`C02-04-CODE-REVIEW.md` `CHANGES REQUIRED`); no `test/rbac.test.mjs` | **BLOCKED** | `src/lib/rbac.ts` absent; `ls test/*.mjs` → `auth`, `env`, `schema` |

## 6. Authentication and Session Tests (`test/test_C03-02.md` §5)

| Test ID | Scenario | Expected result | Actual result | Status | Evidence reference |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `T-C03-02-15` | Authenticated user accesses the application layout | User reaches shell; session user displayed | No layout, no auth pages, no session helper (`getServerSession` absent) | **BLOCKED** | `src/modules/auth/` absent; `src/app/` only auth route |
| `T-C03-02-16` | Unauthenticated user redirected/handled per architecture | Redirect to login or unauthenticated state | No login route, no middleware, no `layout.tsx` | **BLOCKED** | `src/app/` only `api/auth/[...all]/route.ts`; no `middleware.ts` |
| `T-C03-02-17` | Invalid sessions handled safely | Missing/expired/invalid session → safe handling, no crash | No session-reading code exists | **BLOCKED** | `rg "getServerSession" src` → no matches |
| `T-C03-02-18` | Logout uses existing authentication flow; invalidates session | Logout calls existing Better Auth flow; session invalid after | Existing auth handler `src/app/api/auth/[...all]/route.ts` only; no logout caller/UI; invalidation untestable | **BLOCKED** | `find src -type f` → 11 baseline files |
| `T-C03-02-19` | Session secrets/tokens not exposed in UI | No token/secret in rendered output or client props | No UI output exists; nothing rendered | **BLOCKED** | 0 `*.tsx` |
| `T-C03-02-20` | User profile info comes from the authenticated session | Name/role derived from session, not hardcoded | No profile component; no session source | **BLOCKED** | `rg "SessionUser" src` → no matches |

## 7. Responsive Tests (`test/test_C03-02.md` §6)

| Test ID | Scenario | Expected result | Actual result | Status | Evidence reference |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `T-C03-02-21` | Desktop viewport (§6): sidebar, header, main adaptation | Persistent/collapsible sidebar; header; content adapts | No styles, no layout, no browser runner | **BLOCKED** | 0 `*.css`; no Tailwind config; `@playwright/test` ABSENT |
| `T-C03-02-22` | Tablet viewport: sidebar behavior, no overflow | Sidebar follows approved rules; no overflow | No styles, no layout | **BLOCKED** | no `tailwind.config.*`/`postcss.config.*`; no Playwright |
| `T-C03-02-23` | Mobile viewport: drawer opens/closes via touch and keyboard; focus correct; no horizontal overflow | Drawer with focus management; no horizontal scroll; readable content | No mobile navigation; `@radix-ui/react-dialog` ABSENT; no viewport test runner | **BLOCKED** | `node_modules/@radix-ui/react-dialog` ABSENT; `@playwright/test` ABSENT |
| `T-C03-02-24` | No clipped navigation items; content readable | Labels readable at all approved breakpoints | No navigation, no styles | **BLOCKED** | 0 `*.tsx`/`*.css` |

## 8. Accessibility Tests (`test/test_C03-02.md` §7)

| Test ID | Scenario | Expected result | Actual result | Status | Evidence reference |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `T-C03-02-25` | Navigation landmarks and semantic HTML (`<nav>`, `<header>`, `<main>`) | Landmarks present and labelled | No markup exists | **BLOCKED** | 0 `*.tsx`; `src/app/` only API route |
| `T-C03-02-26` | Keyboard navigation and visible focus indicators | All nav controls reachable and operable by keyboard; focus visible | No interactive elements; no focus tokens/CSS | **BLOCKED** | `rg -c "design-token\|--color-\|tokens\." src` → exit 1 |
| `T-C03-02-27` | Accessible labels, ARIA attributes, heading hierarchy | Labels/ARIA correct; single `<h1>` per page, ordered hierarchy | No UI | **BLOCKED** | 0 `*.tsx` |
| `T-C03-02-28` | Mobile drawer focus management and Escape-key behavior | Focus trapped in drawer, restored on close; Escape closes | No drawer; `@radix-ui/react-dialog` ABSENT | **BLOCKED** | `node_modules/@radix-ui/react-dialog` ABSENT |
| `T-C03-02-29` | Automated accessibility checks (axe) and screen reader behavior | axe run passes at approved viewports; manual SR check recorded | `@axe-core/playwright` ABSENT; `@testing-library/react`/`jsdom` ABSENT; no rendered DOM to scan | **BLOCKED** | `node_modules` probes |

## 9. Integration and Regression Tests (`test/test_C03-02.md` §8)

| Test ID | Scenario | Expected result | Actual result | Status | Evidence reference |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `T-C03-02-30` | `C03-01` Design System components work within the layout | Components consume tokens; render inside shell | `C03-01` has no implementation (`C03-01-CODE-REVIEW.md` `REJECTED`); `src/components/` absent | **BLOCKED** | `C03-01-APPROVAL.md` §3; `ls src/components` fails |
| `T-C03-02-31` | Existing authentication pages remain functional | Login/register pages render and operate | No auth pages exist (`C02-03` unimplemented, `C02-03-CODE-REVIEW.md` `REJECTED`) | **BLOCKED** | `src/app/` only `api/auth/[...all]/route.ts` |
| `T-C03-02-32` | Existing protected routes remain functional | Protected routes render and enforce auth | No protected routes or `src/app/api/v1/` exist | **BLOCKED** | `src/app/` contains only `api/auth/[...all]/route.ts` |
| `T-C03-02-33` | Existing RBAC behavior remains unchanged | RBAC helpers and tests pass as before | `C02-04` RBAC absent (`C02-04-CODE-REVIEW.md` `CHANGES REQUIRED`); `test/rbac.test.mjs` absent | **BLOCKED** | `src/lib/rbac.ts` absent; `ls test/*.mjs` |
| `T-C03-02-34` | Public routes remain accessible as intended | Public routes load without auth | Only the auth API catch-all route exists; no public pages exist | **BLOCKED** | `src/app/` only `api/auth/[...all]/route.ts` |
| `T-C03-02-35` | No route conflicts or unexpected redirects | Route tree resolves; no conflicts | No UI routes and no middleware exist to exercise | **BLOCKED** | `src/app/` layout; no `middleware.ts` |

## 10. Test Execution (`test/test_C03-02.md` §9)

| Check | Command | Observed result | Status |
| :--- | :--- | :--- | :---: |
| TypeScript checks | `./node_modules/.bin/tsc --noEmit` | exit `0` (baseline `.ts` only; no `jsx` in `tsconfig.json`, no `*.tsx` compiled) | **PASS (baseline only)** |
| Existing unit tests | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs` | `tests 20`, `pass 20`, `fail 0` | **PASS (baseline only)** |
| Unit tests (C03-02) | — | No `C03-02` test file exists; no `vitest` | **BLOCKED** |
| Component tests | — | `@testing-library/react`, `jsdom` absent; no components | **BLOCKED** |
| Integration tests | — | No routes/pages; no Playwright | **BLOCKED** |
| End-to-end tests | — | `@playwright/test` absent; no app pages | **BLOCKED** |
| Authorization tests | — | No RBAC implementation (`C02-04` absent) | **BLOCKED** |
| Accessibility tests | — | `@axe-core/playwright` absent; no markup | **BLOCKED** |
| Responsive tests | — | No styles, no Playwright, no baseline screenshots | **BLOCKED** |
| Lint | — | No `eslint`, no `lint` script | **BLOCKED** |
| Build validation | — | No `build` script, no `dev` script | **BLOCKED** |
| Live database | — | Not attempted — `BLK-M01-03`; no `.env` | **BLOCKED** |

### Observed Evidence (Commands / Output)

| Command | Observed result |
| :--- | :--- |
| `git status --short --untracked-files=all` | `M docs/10-tasks/IMPLEMENTATION-LOG.md`, `M docs/10-tasks/PROGRESS.md`, `M test/test_C03-02.md`, `?? docs/10-tasks/milestones/M03/C03-02-TEST-REPORT.md` |
| `git log -1 --oneline` | `218c3b0 test  M03 C02` |
| `wc -lc test/test_C03-02.md` | `210 5077` — populated test prompt (previously 0 bytes) |
| `find src -type f` | 11 files: `src/app/api/auth/[...all]/route.ts`, `src/db/index.ts`, `src/db/migrations/meta/_journal.json`, `src/db/schema/{classroom,curriculum,enums,identity,index,simulation}.ts`, `src/lib/{auth,env}.ts` |
| `ls src/components src/modules` | both No such file or directory; `src/lib/` → `auth.ts`, `env.ts` (`rbac.ts` absent) |
| `ls src/app`; `find src -name '*.tsx' -o -name '*.css' \| wc -l` | `api` only; `0` |
| `rg -c "className\|use client\|design-token\|--color-\|tokens\." src` | exit 1, no matches |
| `rg "getServerSession\|requireRole\|requireSession\|SessionUser" src` | no matches |
| `node_modules/<pkg>` probes (14) | all ABSENT: `tailwindcss`, `@tailwindcss/postcss`, `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`, `motion`, `@radix-ui/react-dialog`, `@types/react`, `@types/react-dom`, `vitest`, `@playwright/test`, `@axe-core/playwright`, `eslint` |
| `node -e "console.log(Object.keys(require('./package.json').scripts))"` | `typecheck,test,db:generate,db:migrate,db:check` |
| `ls docs/10-tasks/milestones/M03/` | `C03-01-APPROVAL.md`, `C03-01-CODE-REVIEW.md`, `C03-01-TEST-REPORT.md`, `C03-02-TEST-REPORT.md`, `PREREQUISITE-VALIDATION.md`; all 7 M03 plan artifacts absent; `C03-02-IMPLEMENTATION-REPORT.md` absent |
| `sed -n '7,8p;131p' docs/10-tasks/milestones/M02/MILESTONE-CLOSURE.md` | M02 `REJECTED`; M02 `NOT COMPLETE`; `M03 authorization status: NOT AUTHORIZED — neither M03 Plan Mode nor M03 Build Mode` |
| `git diff --name-only -- src package.json tsconfig.json` | 0 lines |

## 11. Defects Found

| Defect ID | Description | Severity | State |
| :--- | :--- | :---: | :---: |
| `DEF-C03-02-01` | No `C03-02` implementation or `C03-02-IMPLEMENTATION-REPORT.md`; Build Mode stopped at the §1 entry gate | Critical | OPEN |
| `DEF-C03-02-02` | Entry approval gate unresolved: no `C03-02` Build approval; `C03-01` closure `REJECTED`; `C03-02` `NOT AUTHORIZED`; `M03` `NOT AUTHORIZED`; M02 `REJECTED`/`NOT COMPLETE` | High | OPEN |
| `DEF-C03-02-03` | All 7 M03 plan artifacts absent; `M03-TEST-PLAN.md` absent — no approved scope, criteria, or test cases | High | OPEN |
| `DEF-C03-02-04` | `C03-01` Design System absent (`src/components/`, tokens, styles); nothing to reuse per §3/§8 | High | OPEN |
| `DEF-C03-02-05` | Auth/RBAC utilities and route groups absent; no session source for role-aware navigation or profile; no auth/protected pages | High | OPEN |
| `DEF-C03-02-06` | Frontend/test/lint toolchain absent (`vitest`, `@playwright/test`, `@axe-core/playwright`, `@testing-library/react`, `jsdom`, `eslint`; no `dev`/`build`/`lint` scripts; `tsconfig.json` no `jsx`) | High | OPEN |
| `DEF-C03-02-07` | Baseline checks pass but validate only the pre-existing `C02-02` baseline | Informational | ACKNOWLEDGED |

## 12. Blocked Tests

All of `T-C03-02-01`–`T-C03-02-35` are `BLOCKED` (35 cases, 0 executed): the entry gate is unmet (no `C03-02` Build approval; `C03-01` rejected), no implementation exists, no test accounts or test database exist, and none of the required test tooling is installed. Baseline-only checks (`tsc --noEmit`, 20 existing tests) are not chapter evidence. Unblocking conditions: approved M03 plan set including `M03-TEST-PLAN.md` and viewport definitions → M02 closure `COMPLETE` and `M03` authorization → `C03-01` Build/Test/Review/approval → frontend baseline installed → `C03-02` Build approved and implemented → `C03-02-TEST-REPORT.md` re-run.

## 13. Final Verdict

**`BLOCKED`** (one of the four allowed by `test/test_C03-02.md` §10: PASS, PASS WITH ISSUES, FAIL, BLOCKED). Entry gate at `test/test_C03-02.md` §1 unmet; no `C03-02` implementation; 0 of 35 test cases (`T-C03-02-01`–`35`) executed — all 35 `BLOCKED`. Only the two baseline checks (`tsc --noEmit` exit 0; 20 existing tests pass) ran, and they are baseline-only, not chapter evidence. `test/test_C03-02.md` is now a real 210-line prompt; the earlier evaluation ran against a 0-byte file and is superseded by this report.

## 14. Readiness for Code Review

**Not ready.** No implementation, no implementation report, no executed C03-02 tests. Stop before Code Review; do not begin `C03-03`. Wait for explicit human approval after the prerequisites in §12 are resolved and `C03-02` is built and tested.
