# M03 Chapter Map — Dashboard & UI Foundation

## `C03-01`: Design System

- **Objective**: Provide design tokens and base UI primitives matching `docs/05-ux/DESIGN-SYSTEM.md`.
- **Scope**: CSS variables (`globals.css`), `Button`, `Card`, `Badge`, `Input`/`Label`, `Alert`, `Skeleton`, `StateFeedback`, `MetricCard`, `cn` helper.
- **Out of Scope**: Page-level composition, data fetching, auth.
- **Expected Files**: `src/app/globals.css`, `src/components/ui/*`, `src/components/shared/state-feedback.tsx`, `src/components/dashboard/metric-card.tsx`, `src/lib/cn.ts`.
- **Acceptance Criteria**: tokens match the approved palette and radii; components expose accessible focus styles and minimum 44px touch targets; typecheck and build pass.
- **Status**: implemented 2026-12-30.

## `C03-02`: Application Layout

- **Objective**: Role-aware protected shell with sidebar navigation and header identity.
- **Scope**: `ProtectedShell`, `SidebarNav` (client), role navigation map, `/login`, `/forbidden`, role route groups `(app)/admin`, `(app)/teacher`, `(app)/dashboard`, root `/` redirect by role.
- **Dependencies**: `C03-01`, `getServerSession`, `requireRoleSession`.
- **Acceptance Criteria**: unauthenticated requests redirect to `/login`; cross-role access redirects to `/forbidden`; navigation is scoped per role; single `<main>` and one `<h1>` per page.
- **Status**: implemented 2026-12-30.

## `C03-03`: Admin Dashboard

- **Objective**: Admin overview backed by real aggregates from approved tables only.
- **Scope**: `/admin/dashboard` server component with counts of students, teachers, classes, modules, materials; loading/error/empty states. Audit and RAG sections explicitly marked as later-milestone.
- **Acceptance Criteria**: no invented metrics; unavailable data is stated rather than fabricated; loading skeleton and error alert exist.
- **Status**: implemented 2026-12-30.

## `C03-04`: Teacher Dashboard

- **Objective**: Teacher overview with owned-class summaries and active class codes.
- **Scope**: `/teacher/dashboard`, `/teacher/classes`, `getTeacherDashboard`/`getTeacherClasses` scoped by `classes.teacherId`; loading/error/empty states.
- **Acceptance Criteria**: teacher only sees own classes; class codes shown in monospace; empty state offers creating the first class; no cross-teacher data.
- **Status**: implemented 2026-12-30.

## `C03-05`: Student Dashboard

- **Objective**: Student overview (planned only).
- **Status**: NOT STARTED — deferred; placeholder page explains the dashboard is not yet available. Requires its own acceptance criteria and explicit authorization.
