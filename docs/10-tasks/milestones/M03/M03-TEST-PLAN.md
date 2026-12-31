# M03 Test Plan

## 1. Unit

| Test | Scope | Command |
| :--- | :--- | :--- |
| `T-M03-01` | RBAC role matrix, ownership, membership isolation | `test/rbac.test.mjs` |
| `T-M03-02` | CSRF origin allowlist, error envelope, rate-limit boundaries, audit sanitization, session resolution | `test/auth-security.test.mjs` |
| `T-M03-03` | Role navigation map and role boundaries | `test/ui/navigation.test.ts` |
| `T-M03-04` | Existing baseline (env, schema, auth) | `test/{env,schema,auth}.test.mjs` |

Commands: `pnpm test` (node test runner), `pnpm test:ui` (vitest).

## 2. Static Verification

- `pnpm typecheck` — `tsc --noEmit` must exit 0.
- `pnpm build` — Next.js production build must succeed and list all routes.

## 3. Integration / E2E / Accessibility

- **NOT RUN** — no isolated database (`BLK-M01-03`), no test accounts, Playwright not installed.
- Accessibility verification limited to semantic markup inspection (`lang="id"`, landmarks, `aria-current`, focus styles); `@axe-core/playwright` not installed.

## 4. Honest Status Vocabulary

`PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, `DEFERRED` — applied in `C03-*-TEST-REPORT.md` per chapter.
