# BUILD PROMPT — C03-02 Application Layout

You are a Senior Frontend Engineer, Senior Full-Stack Engineer, and Application Layout Architect.

Implement **C03-02 — Application Layout** for the AI-Powered Electrical Learning Platform.

## 1. Required Context

Before implementation, read:

- [`AGENTS.md`](http://AGENTS.md)
- All approved project documentation
- Approved SDD
- Approved TECH-STACK documentation
- Approved MODULE-MAP
- Relevant ADRs
- Approved M03 Implementation Plan
- M03 Chapter Map
- M03 Task Breakdown
- M03 Dependency Map
- M03 Acceptance Criteria
- M03 Test Plan
- M03 Security Plan, if available
- C03-01 implementation report
- C03-01 test report
- C03-01 code review report
- C03-01 formal approval record
- Existing application routes and layouts
- Existing authentication and RBAC implementation
- Existing Design System components
- Existing UI conventions
- Existing testing architecture

Confirm that C03-01 has received formal human approval.

If approval, architecture decisions, or required prerequisites are missing, stop and report the blockers.

## 2. Objective

Implement the shared Application Layout foundation.

The layout must provide a consistent, responsive, accessible application shell for the platform's authenticated users:

- Admin
- Teacher
- Student

Follow the approved application architecture and existing project conventions.

## 3. Application Shell

Implement the components specified in the approved chapter plan.

Potential components include:

- Application Shell
- Sidebar Navigation
- Header / Top Navigation
- Main Content Area
- Navigation Menu
- User Profile Menu
- Mobile Navigation
- Breadcrumbs, if approved
- Page Container
- Layout Loading State

Requirements:

- Reuse C03-01 Design System components.
- Maintain consistent spacing and visual hierarchy.
- Support responsive layout behavior.
- Avoid duplicated layout implementations.
- Follow the approved component organization.
- Avoid unrelated UI features.

## 4. Role-Aware Navigation

Integrate the approved roles:

- Admin
- Teacher
- Student

Requirements:

- Navigation items must reflect the approved Authorization Matrix.
- Admin navigation must not expose Teacher-only or Student-only navigation unnecessarily.
- Teacher navigation must reflect the approved Teacher capabilities.
- Student navigation must reflect the approved Student capabilities.
- Navigation must be derived from the authenticated session and approved role definitions.
- Do not hardcode role values that conflict with the approved role model.
- Avoid exposing unauthorized navigation destinations.

Important:

Client-side navigation visibility is not an authorization mechanism.

All protected routes and server-side operations must continue to enforce the existing C02-04 RBAC implementation.

Do not implement a new authorization system.

## 5. Authentication and Session Integration

Integrate with the existing M02 authentication implementation.

Requirements:

- Retrieve authenticated user information using the approved authentication utilities.
- Display the appropriate user information in the application shell.
- Handle authenticated and unauthenticated states according to the approved architecture.
- Handle missing or invalid sessions safely.
- Preserve existing logout behavior.
- Do not expose session tokens or secrets to the UI.
- Do not introduce custom session handling that duplicates Better Auth behavior.

## 6. Route and Layout Integration

Implement the application layout according to the approved Next.js App Router structure.

Requirements:

- Integrate with existing protected route groups.
- Respect the approved route structure.
- Avoid duplicating authentication checks unnecessarily.
- Ensure layout-level authentication behavior is consistent.
- Preserve existing public routes.
- Avoid route conflicts.
- Ensure protected routes remain protected server-side.

If route structure changes are required beyond the approved plan, document the proposal and stop for approval.

## 7. Responsive Navigation

Implement responsive behavior for:

### Desktop

- Persistent or collapsible sidebar according to the approved design.
- Appropriate header layout.
- Readable navigation labels.
- Main content area adapts to the sidebar.

### Tablet

- Sidebar behavior follows approved responsive rules.
- Navigation remains accessible.
- Content does not overflow.

### Mobile

- Appropriate mobile navigation pattern.
- Sidebar may use a drawer or approved alternative.
- Navigation can be opened and closed using keyboard and touch.
- Focus behavior is correct.
- Main content remains readable.
- No unintended horizontal overflow.

Use the approved breakpoint system from C03-01.

## 8. User Profile Area

Implement the user profile area included in the approved chapter scope.

Potential functionality:

- User display name
- User role
- Avatar or fallback initials
- Profile menu
- Logout action

Requirements:

- Use authenticated user data.
- Avoid exposing sensitive user information.
- Logout must use the existing approved authentication flow.
- Do not implement profile editing unless explicitly included in C03-02.

## 9. UI States

Implement the required states:

- Loading
- Authenticated
- Unauthenticated
- Unauthorized
- Error
- Mobile navigation open
- Mobile navigation closed

Follow the approved design and error-handling conventions.

## 10. Accessibility

Ensure:

- Semantic HTML.
- Accessible navigation landmarks.
- Keyboard navigation.
- Visible focus indicators.
- Appropriate ARIA attributes.
- Accessible mobile navigation.
- Proper focus management for drawers or dialogs.
- Appropriate heading hierarchy.
- Screen reader compatibility.

Reuse accessible C03-01 components.

## 11. Technical Requirements

Follow the approved stack:

- Next.js App Router
- TypeScript strict mode
- Approved styling framework
- Approved Design System
- Approved authentication and RBAC architecture

Requirements:

- Use Server Components where appropriate.
- Use Client Components only when necessary.
- Avoid unnecessary client-side JavaScript.
- Avoid unnecessary dependencies.
- Follow project conventions.
- Avoid unrelated refactoring.

## 12. Testing During Build

Run applicable:

- TypeScript checks
- Lint
- Unit tests
- Component tests
- Integration tests
- Accessibility checks
- Build validation

Record actual results.

Do not fabricate test results.

Mark unavailable tests as BLOCKED and explain why.

## 13. Documentation Updates

Create or update:

- C03-02 implementation report
- Application Layout documentation
- Navigation structure documentation
- Relevant route documentation
- Relevant accessibility documentation
- Testing documentation
- Task and project progress tracking

Use approved filenames and templates.

## 14. Completion Report

Include:

- Chapter objective
- Scope implemented
- Application shell components
- Role-aware navigation behavior
- Authentication integration
- Route integration
- Responsive behavior
- Accessibility implementation
- Files created or modified
- Dependencies added or changed
- Tests and checks executed
- PASS, FAIL, or BLOCKED results
- Known limitations
- Outstanding issues
- Documentation updated

## 15. Stop Condition

After implementation and documentation updates:

- Summarize the implementation.
- Report blockers and incomplete tasks.
- State whether C03-02 is ready for Test Mode.
- Stop.

Do not begin Test Mode automatically.  
Do not begin C03-03.  
Wait for explicit human approval.