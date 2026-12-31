# M03 Acceptance Criteria

| # | Criterion | Result 2026-12-30 | Evidence |
| :---: | :--- | :---: | :--- |
| 1 | Design tokens exist and match the approved palette/radii | PASS | `src/app/globals.css`, `@theme` block |
| 2 | Base primitives exist with focus and disabled states | PASS | `src/components/ui/*` |
| 3 | Role-aware navigation is scoped per role | PASS | `src/components/layout/navigation.ts`, `test/ui/navigation.test.ts` |
| 4 | Unauthenticated access redirects to `/login`; cross-role to `/forbidden` | PASS (code inspection) | `src/app/(app)/protected-shell.tsx` |
| 5 | Admin dashboard uses only approved tables, no invented metrics | PASS | `src/modules/analytics/queries.ts` (`getAdminSummary`) |
| 6 | Teacher dashboard shows only own classes; codes in monospace | PASS (code inspection) | `queries.ts` (`getTeacherDashboard`), `teacher/dashboard/page.tsx` |
| 7 | Loading, empty, and error states exist for both dashboards | PASS | `loading.tsx`, `error.tsx`, `StateFeedback`, `Alert` |
| 8 | Server-side authorization remains authoritative | PASS | `requireRoleSession` in `protected-shell.tsx`; queries scoped by session user id |
| 9 | Student dashboard | DEFERRED | `/dashboard` placeholder; `C03-05` not started |
| 10 | Responsive layout | PARTIAL — Tailwind breakpoints implemented, not verified on devices | `grid gap-4 sm:grid-cols-2 lg:grid-cols-*` |
| 11 | Accessibility (WCAG AA) | PARTIAL — semantic markup and focus styles present; automated axe checks NOT RUN | `lang="id"`, `aria-current`, `role="alert"` |
| 12 | Type checking passes | PASS | `pnpm typecheck` exit 0 |
| 13 | Test suites pass | PASS | node tests 31/31; vitest 2/2 |
| 14 | Production build succeeds | PASS | `next build` exit 0, 16 routes |
| 15 | Live database behaviour verified | BLOCKED | `BLK-M01-03` — no isolated Neon branch |
| 16 | No unresolved Critical/High findings | OPEN | No independent review conducted in this session; no verdict recorded |
