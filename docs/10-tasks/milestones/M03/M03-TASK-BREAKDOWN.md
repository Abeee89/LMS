# M03 Task Breakdown

| Task ID | Chapter | Task | Expected Files | Acceptance Criteria | Test |
| :--- | :---: | :--- | :--- | :--- | :--- |
| `T-C03-01-01` | `C03-01` | Define design tokens | `src/app/globals.css` | Palette, radius, motion tokens match `DESIGN-SYSTEM.md` | build succeeds |
| `T-C03-01-02` | `C03-01` | Base primitives | `src/components/ui/{button,card,badge,alert,input,skeleton}.tsx` | Focus ring, disabled state, variants | typecheck |
| `T-C03-01-03` | `C03-01` | Shared dashboard helpers | `src/components/shared/state-feedback.tsx`, `src/components/dashboard/metric-card.tsx` | Empty/error states and metric card render | typecheck |
| `T-C03-02-01` | `C03-02` | Navigation map | `src/components/layout/navigation.ts` | Role → dashboard path; scoped items | `test/ui/navigation.test.ts` |
| `T-C03-02-02` | `C03-02` | Sidebar navigation | `src/components/layout/sidebar-nav.tsx` | Mobile toggle, active state, `aria-current` | build |
| `T-C03-02-03` | `C03-02` | Protected shell | `src/app/(app)/protected-shell.tsx`, role layouts | Redirect when unauthenticated/cross-role | build |
| `T-C03-02-04` | `C03-02` | Entry routes | `src/app/page.tsx`, `src/app/login/page.tsx`, `src/app/forbidden/page.tsx` | Role-based redirect and safe denial page | build |
| `T-C03-03-01` | `C03-03` | Admin summary query | `src/modules/analytics/queries.ts` (`getAdminSummary`) | Counts only from approved tables | typecheck |
| `T-C03-03-02` | `C03-03` | Admin dashboard page | `src/app/(app)/admin/dashboard/{page,loading,error}.tsx` | Metrics, loading, error states | build |
| `T-C03-04-01` | `C03-04` | Teacher dashboard query | `src/modules/analytics/queries.ts` (`getTeacherDashboard`, `getTeacherClasses`) | Scoped by `classes.teacherId` | typecheck |
| `T-C03-04-02` | `C03-04` | Teacher dashboard page | `src/app/(app)/teacher/dashboard/{page,loading,error}.tsx` | Class cards, codes, empty state | build |
| `T-C03-04-03` | `C03-04` | Teacher classes page | `src/app/(app)/teacher/classes/page.tsx` | Owned classes list | build |
| `T-C03-05-01` | `C03-05` | Student dashboard | — | NOT STARTED | — |
