# `C05-01` — Curriculum & Module Domain Service + APIs — Test Report

- **Milestone**: `M05` — Curriculum, Learning Objectives, Modules & Multimedia
- **Chapter**: `C05-01` — Curriculum & Module Domain Service + APIs (`T-M05-01`)
- **Test date**: 2027-01-02
- **Tester role**: Senior QA Engineer / Test Automation Engineer (Test Mode)
- **Repository baseline**: branch `main`, HEAD `5713643` (`up M03`); `C05-01` implementation uncommitted in worktree
- **Build report**: `docs/10-tasks/reports/C05-01-BUILD-REPORT.md` — Final status `READY FOR TEST`
- **Final verdict**: **`FAIL`** — one High security defect (`DEF-C05-01-01`, Markdown sanitizer bypass) and one Low defect (`DEF-C05-01-02`); DB-backed runtime cases `BLOCKED` (`BLK-M01-03`, `C01-03C`)

---

## 1. Test Objectives

1. Verify every approved `C05-01` acceptance criterion (`M05-IMPLEMENTATION-PLAN.md` §5) — `FR-LEARN-001`–`004`, `DEC-M05-01`–`DEC-M05-05`.
2. Verify server-side authentication/authorization on `GET`/`POST /api/v1/modules` and `POST /api/v1/modules/:moduleId/materials`.
3. Verify API contracts, Zod validation, `https` URL policy, and Markdown sanitization (`DEC-M05-04`).
4. Verify no regression to existing authentication, RBAC, and M04 classroom functionality.
5. Record exact executed evidence; do not modify source code.

## 2. Environment

| Item | Value |
| :--- | :--- |
| OS / Shell | win32, Windows PowerShell 5.1 |
| Node | v24.13.1 |
| Test runner | `node --experimental-strip-types --test` (node:test) + `vitest run` |
| `pnpm` | Not on PATH; binaries run from `.\node_modules\.bin\` |
| TypeScript | `.\node_modules\.bin\tsc.cmd --noEmit` |
| Build | `.\node_modules\.bin\next.cmd build` |
| `DATABASE_URL` | **unset** (`False`) |
| Migration journal | `src/db/migrations/meta/_journal.json` → `entries: []` |
| Playwright / axe / eslint | `False` / `False` / `False` (absent) |

## 3. Prerequisites

| # | Prerequisite | Evidence | Result |
| :---: | :--- | :--- | :---: |
| 1 | Build Mode reports `READY FOR TEST` | `C05-01-BUILD-REPORT.md` — Final status `READY FOR TEST`; approved scope `T-M05-01` implemented | **PASS** |
| 2 | Implementation matches approved requirements | `M05-IMPLEMENTATION-PLAN.md` §3/§5; `C05-01-AUTHORIZATION.md`; scope limited to service + 3 endpoints | **PASS** |
| 3 | Chapter prerequisites / authorization | `M05-PLAN-APPROVAL.md` (human owner "approved", 2027-01-02; `M04` closure waived for `M05`/`C05-01` only); `C05-01-AUTHORIZATION.md` | **PASS (with recorded waiver)** |
| 4 | Live DB available for integration cases | `BLK-M01-03`: no isolated Neon branch, `_journal.json` `entries: []`, `DATABASE_URL` unset | **FAIL → BLOCKED cases** |
| 5 | `audit_logs` present | `C01-03C` not implemented; `recordAuditEvent` no-op (waived for audit evidence) | **BLOCKED** |

## 4. Test Cases

### 4.1 Executed suites (node:test)

| Suite | Tests | Result |
| :--- | :---: | :---: |
| `test/curriculum-c05-01.test.mjs` (`T-C05-01-01`–`-14`, incl. `-01b`) | 15 | **15/15 PASS** |
| Baseline suites (`env`, `schema`, `auth`, `rbac`, `auth-security`, `classroom-c04-01/02/03`) | 53 | **53/53 PASS** |
| Vitest (`test/ui/navigation.test.ts`) | 2 | **2/2 PASS** |
| **Total node** | **68** | **68/68 PASS** |

### 4.2 Independent probes (executed, no DB)

| ID | Case | Expected | Actual | Result |
| :---: | :--- | :--- | :--- | :---: |
| `Q-01` | `createModuleSchema.parse` minimal body | Defaults `estimatedMinutes: 30`, `status: "draft"`; `createdBy`/`sortOrder` stripped | Match | **PASS** |
| `Q-02` | `createModuleSchema` invalid `subjectId`, `learningObjectiveId`, short/long title, `estimatedMinutes` 0/1.5, `status: "archived"`, summary 2001 chars | All rejected | All rejected | **PASS** |
| `Q-03` | `moduleListQuerySchema` with `{}`, valid `subjectId`, valid `status`, extra `role`; invalid `status: "deleted"`, `subjectId: "nope"`, `subjectId: ""` | Valid accepted, extras stripped, invalid rejected | Match | **PASS** |
| `Q-04` | `decideModuleStatusFilter` — student with `undefined`/`draft`/`published`/`archived`; teacher `undefined`/`draft`; admin `archived` | Student always `"published"`; teacher/admin honor request | Match | **PASS** |
| `Q-05` | `assertModuleOwner` — owner teacher, admin, other teacher, student | Owner/admin pass; other teacher/student `ForbiddenError` | Match | **PASS** |
| `Q-06` | `isAllowedMediaUrl` — `https://` ok; `http://`, `javascript:`, `data:text/html`, `ftp://`, credentials, non-URL rejected | Match | Match | **PASS** |
| `Q-07` | `isAllowedMediaUrl` with `https://localhost/a.png`, `https://127.0.0.1/a.png`, `https://[::1]/a.png`, `HTTPS://EXAMPLE.COM/a.png`, `https://example.com:8443/a`, padded URL | Loopback/private hosts **should** be rejected if policy intends external-only; spec only says `https://` | All returned `true` | **PASS (Low note `DEF-C05-01-03`)** |
| `Q-08` | `sanitizeMarkdown` block `<script>`, `<iframe>`, `<style>`, inline ` on*` with leading space, newline-separated `onerror=`, `data:text/html` | Dangerous markup removed | `<script>`/`<iframe>`/`<style>` blocks removed; `<b onmouseover=alert(1)>` → `<b>`; `\nonerror=` → removed; `data:text/html` stripped | **PASS** |
| `Q-09` | `sanitizeMarkdown('<img src="x"onerror="alert(1)">')` — `on*` immediately after closing quote | `onerror` removed | **Unchanged** — `onerror="alert(1)"` persists | **FAIL → `DEF-C05-01-01`** |
| `Q-10` | `sanitizeMarkdown('<img/src=x/onerror=alert(1)>')` — `on*` after `/` | `onerror` removed | **Unchanged** — `onerror=alert(1)` persists | **FAIL → `DEF-C05-01-01`** |
| `Q-11` | `sanitizeMarkdown('<a href="javascript:alert(1)">klik</a>')`; `'<p style="background:url(javascript:alert(1))">x</p>'` | `javascript:` neutralized | `href="alert(1)"` (dead relative href), `url(alert(1))` | **PASS (mutated, non-executable; Info)** |
| `Q-12` | `sanitizeMarkdown` on `<svg onload=alert(1)>`, `<details open ontoggle=alert(1)>`, nested `<scr<script>ipt>` | Handlers removed | `onload`/`ontoggle` removed; nested script payload collapsed to empty | **PASS** |
| `Q-13` | `createMaterialSchema` — `text` missing/whitespace-only `contentMarkdown`; `diagram`/`video`/`pdf` missing `mediaUrl`; `http://` or credential URL; `title` 2/201 chars; `sortOrder` 0/10000/10001; `contentMarkdown` 20001 chars | Rejected/limits | All match | **PASS** |
| `Q-14` | `createMaterialSchema` — `type: "text"` **with** `mediaUrl`; `type: "diagram"` with `contentMarkdown`; `type: "audio"` | Mixed fields rejected or dropped; unknown type rejected | Mixed fields **accepted and persisted**; `audio` rejected | **FAIL → `DEF-C05-01-02` (Low)** |
| `Q-15` | `POST /api/v1/modules` untrusted `Origin` and missing `Origin` | `403 FORBIDDEN` | `403 FORBIDDEN` both | **PASS** |
| `Q-16` | `POST /api/v1/modules` trusted `Origin`, no session | `401 UNAUTHORIZED` | `401 UNAUTHORIZED` | **PASS** |
| `Q-17` | `GET /api/v1/modules` no session | `401 UNAUTHORIZED` | `401 UNAUTHORIZED` | **PASS** |
| `Q-18` | `POST /api/v1/modules/:moduleId/materials` untrusted origin / no session | `403` then `401` | `403 FORBIDDEN`; `401 UNAUTHORIZED` | **PASS** |
| `Q-19` | Route export surface | Module route: `GET`,`POST`,`runtime`; material route: `POST`,`runtime`; no `PATCH`/`DELETE`/`PUT` | Match | **PASS** |
| `Q-20` | Static guard order in both `POST` handlers | `assertTrustedOrigin` → `getRequestSession` → `requireRoleSession` → rate limit → Zod → DB | Confirmed `modules/route.ts:47-68`, `materials/route.ts:31-52` | **PASS** |
| `Q-21` | `createdBy`/`studentId` from request body | Ignored/stripped (`Q-01`) | Match | **PASS** |
| `Q-22` | `recordAuditEvent` calls `MODULE_CREATED`/`MATERIAL_CREATED` | Called once after successful insert; metadata `subjectId`/`status` / `moduleId`/`type`; secrets stripped | `modules.ts:47-55`, `materials`: `recordAuditEvent` + `buildAuditRecord` test `T-C05-01-08` | **PASS (static; no-op until `C01-03C`)** |

### 4.3 Blocked (require live DB)

| ID | Case | Blocker |
| :---: | :--- | :--- |
| `D-01` | `POST /api/v1/modules` persistence: valid teacher request → `201` with `{id,title,status}`, `created_by = session.user.id` | `BLK-M01-03` |
| `D-02` | `createModule` subject missing `→ 404`; LO missing `→ 404`; LO belongs to another subject `→ 400 VALIDATION_ERROR` | `BLK-M01-03` |
| `D-03` | `sort_order` assigned as `max+1` per subject / per module | `BLK-M01-03` |
| `D-04` | `GET /api/v1/modules` teacher scope: only own modules | `BLK-M01-03` |
| `D-05` | `GET /api/v1/modules` student scope: only `published` modules in subjects of active classes with active membership; removed/archived excluded | `BLK-M01-03` |
| `D-06` | `GET` admin sees all statuses; `?status=`/`?subjectId=` filtering | `BLK-M01-03` |
| `D-07` | `POST /materials` owner teacher `201`; admin `201`; cross-owner teacher `403`; student `403`; missing module `404` | `BLK-M01-03` |
| `D-08` | Sanitized `contentMarkdown` persisted sanitized (severity depends on `DEF-C05-01-01` fix) | `BLK-M01-03` |
| `D-09` | `audit_logs` rows for `MODULE_CREATED`/`MATERIAL_CREATED` | `C01-03C` |
| `D-10` | 401/403 for inactive/suspended session user on both routes | `BLK-M01-03` |

### 4.4 Not run (out of chapter scope or tooling absent)

| ID | Case | Reason |
| :---: | :--- | :--- |
| `N-01` | UI/loading/empty/error states, E2E study flow | `C05-02`/`C05-03` not authorized; Playwright/axe absent |
| `N-02` | `eslint` | Not installed (`DEP-M04-11` practice) |

## 5. Expected Results

- Schema validators reject malformed input and strip unknown fields.
- Student module listing is forced to `published` and restricted to enrolled subjects.
- Only the owner teacher or admin can attach materials; cross-owner `403`, missing `404`.
- Media URLs limited to `https://` without credentials; Markdown sanitized of script/iframe/dangerous handlers.
- All mutations enforce CSRF origin, role, and rate limit before any DB access.
- Local checks pass (`tsc`, node tests, vitest, production build).

## 6. Actual Results

| Area | Outcome |
| :--- | :--- |
| Schema validation (`Q-01`–`Q-03`, `Q-13`) | PASS |
| Student status forcing (`Q-04`) | PASS (pure helper) |
| Ownership helper (`Q-05`) | PASS (pure helper) |
| Media URL policy (`Q-06`, `Q-07`) | PASS with Low note (`DEF-C05-01-03`) |
| Markdown sanitizer (`Q-08`, `Q-09`, `Q-10`, `Q-11`, `Q-12`) | **FAIL** — `Q-09`, `Q-10` bypass (`DEF-C05-01-01`) |
| Material type/field rules (`Q-14`) | **FAIL (Low)** — mixed fields accepted (`DEF-C05-01-02`) |
| Route auth/CSRF/exports (`Q-15`–`Q-21`) | PASS |
| Audit wiring (`Q-22`) | PASS (static) |
| TS typecheck | exit `0` |
| Node tests | `tests 68 / pass 68 / fail 0` |
| Vitest | `2 passed (2)` |
| Production build | exit `0`; manifest includes `/api/v1/modules`, `/api/v1/modules/[moduleId]/materials` |
| DB runtime (`D-01`–`D-10`) | BLOCKED |

## 7. Passed Cases

`T-C05-01-01`–`-14` (15 node tests), baseline 53 node tests, 2 vitest, `Q-01`–`Q-08`, `Q-11`–`Q-13`, `Q-15`–`Q-22`, `tsc --noEmit`, `next build`.

## 8. Failed Cases

| Defect | Severity | Case | Description | Evidence |
| :---: | :---: | :---: | :--- | :--- |
| `DEF-C05-01-01` | **High** | `Q-09`, `Q-10` | Markdown sanitizer (`sanitizeMarkdown`, `src/modules/curriculum/validation.ts:23-38`) fails to remove inline event handlers that do not have a preceding whitespace character: `/\son[a-z]+\s*=/` matches only ` on…`. Payloads `<img src="x"onerror="alert(1)">` and `<img/src=x/onerror=alert(1)>` pass through unchanged; `createMaterialSchema` therefore persists executable `onerror` attributes. Impact: stored XSS in the future reader (`C05-03`) when sanitized Markdown is rendered as HTML; violates `DEC-M05-04` / acceptance criterion 8. | Probe output: `"<img src=\"x\"onerror=\"alert(1)\">" => "<img src=\"x\"onerror=\"alert(1)\">"`; `"<img/src=x/onerror=alert(1)>" => "<img/src=x/onerror=alert(1)>"` |
| `DEF-C05-01-02` | Low | `Q-14` | `createMaterialSchema` accepts `mediaUrl` on `type: "text"` and `contentMarkdown` on media types; both fields are stored (`createMaterial` persists whatever is present). Spec (`API-SPEC.md` §4) ties each field to its type; mixed payloads are not rejected. | Probe: `OK ["title","type","contentMarkdown","mediaUrl"]` / `OK ["title","type","mediaUrl"]` |
| `DEF-C05-01-03` | Low | `Q-07` | `isAllowedMediaUrl` accepts loopback/private hosts (`https://localhost`, `127.0.0.1`, `[::1]`). Server does not fetch URLs, but student browsers would load them. No explicit policy in `M05-IMPLEMENTATION-PLAN.md` §4 `DEC-M05-04`. | Probe output: all `true` |
| `DEF-C05-01-04` | Info | Doc | The 2027-01-02 morning `C05-01-BUILD-REPORT.md` (`BLOCKED` gate-check) was overwritten by the Build report; its content is retained in `IMPLEMENTATION-LOG.md` / `PROGRESS.md` §2F. | `PROGRESS.md` §2F |

## 9. Blocked Cases

`D-01`–`D-10` — blocked by `BLK-M01-03` (no isolated Neon branch, `_journal.json` `entries: []`, `DATABASE_URL` unset) and `C01-03C` (`audit_logs` absent). Required remediation: provision isolated Neon branch, generate/apply migration (`drizzle-kit generate`), seed subjects/LOs/users/classes/memberships, execute `D-01`–`D-10`.

## 10. Security Findings

- **`DEF-C05-01-01` (High, open)** — sanitizer bypass as above. Suggested fix scope (for Build Mode, not applied in Test Mode): anchor the handler pattern on any attribute boundary (`[^\w-]on[a-z]+\s*=`, or better: allowlist-based stripping / defensive escaping at render time), and add regression tests for `Q-09`/`Q-10` payloads.
- **`DEF-C05-01-02` (Low)** — over-permissive material fields.
- **`DEF-C05-01-03` (Low)** — loopback/private-host media URLs allowed.
- Verified controls: `401` unauthenticated (both routes), `403` untrusted/missing `Origin` before session (mutation routes), role guard `["teacher","admin"]` on writes, ownership helper (`Q-05`), session-derived `createdBy` (`Q-01`), unknown-field stripping (`Q-01`, `Q-03`), Standard rate limit on mutations, generic error envelopes, no secrets in audit metadata (`T-C05-01-08`). No IDOR path found in code (`assertModuleOwner` precedes insert; `listModules` scopes in SQL). Runtime cross-owner/student-scope verification remains BLOCKED (`D-05`, `D-07`).

## 11. Regression Findings

- Node tests: 68/68 PASS (53 pre-existing suites unchanged, 15 new).
- Vitest: 2/2 PASS.
- `tsc --noEmit`: exit 0 (current branch).
- `next build`: exit 0; route manifest unchanged except the two new module routes (21 routes).
- No regression observed in authentication, RBAC, or M04 classroom endpoints. `src/modules/auth/audit.ts` change is additive (two new union members).

## 12. Evidence and Logs

| # | Command | Result |
| :---: | :--- | :--- |
| 1 | `.\node_modules\.bin\tsc.cmd --noEmit` | exit `0` |
| 2 | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs test/classroom-c04-02.test.mjs test/classroom-c04-03.test.mjs test/curriculum-c05-01.test.mjs` | `tests 68`, `pass 68`, `fail 0` |
| 3 | `.\node_modules\.bin\vitest.cmd run` | `Test Files 1 passed (1)`, `Tests 2 passed (2)` |
| 4 | `.\node_modules\.bin\next.cmd build` | exit `0`; `/api/v1/modules`, `/api/v1/modules/[moduleId]/materials` in manifest |
| 5 | Temp probe `probe_c05.mjs` (outside repo) — sanitizer/URL/schema probes | `Q-05`–`Q-14` output recorded in §4.2; `moduleListQuerySchema` with `subjectId: ""` throws `ZodError` (expected) |
| 6 | Temp probe `probe_c05b.mjs` (outside repo) — material schema boundaries | 8/10 OK, 2 expected rejections; mixed fields accepted (`DEF-C05-01-02`) |
| 7 | `_journal.json` / `DATABASE_URL` / tool checks | `entries: []`; `DATABASE_URL` unset; Playwright/axe/eslint absent |

No application source, schema, migration, dependency, or test code was modified during Test Mode.

## 13. Final Verdict

**`FAIL`** — `C05-01` does not pass Test Mode: mandatory security requirement `DEC-M05-04` (Markdown sanitization) is violated by `DEF-C05-01-01` (High); `DEF-C05-01-02` (Low) additionally blocks strict material type/field separation. Local checks otherwise pass (68/68 node, 2/2 vitest, `tsc` 0, build 0), and no mandatory criterion failed other than criterion 8.

Acceptance criteria status (`M05-IMPLEMENTATION-PLAN.md` §5): 1–4, 6 `PARTIAL` (logic verified by unit/static probes; DB runtime `BLOCKED`); 5, 7, 9 `PASS`; **8 `FAIL`**; 10 `PASS`.

Required remediation before re-test: fix `DEF-C05-01-01` (High), decide and fix `DEF-C05-01-02`/`DEF-C05-01-03` (Low), add regression tests, then re-run Test Mode. Live DB cases remain `BLOCKED` until `BLK-M01-03` is resolved.

Not performed: Code Review, Human Approval, `C05-02`. Per `test/test_C05-01.md`: `C05-01` may not proceed to Code Review until Test Mode reports `PASS`.
