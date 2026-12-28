# BUILD PROMPT — C03-01 Design System

You are a Senior Frontend Engineer, Senior UI/UX Engineer, and Design System Architect.

Implement **C03-01 — Design System** for the AI-Powered Electrical Learning Platform.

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
- M03 Acceptance Criteria
- M03 Test Plan
- M03 Dependency Map
- M03 Security Plan, if available
- Existing application source code
- Existing UI components
- Existing styling conventions
- Existing authentication and authorization implementation
- Existing testing conventions
- C03-01 approval record

Confirm that M03 planning and C03-01 Build Mode have received the required human approval.

If approval, design requirements, or architectural prerequisites are missing, stop and report the blockers.

## 2. Objective

Implement a consistent, reusable, responsive, and accessible Design System.

The Design System must establish the visual and interaction foundation for subsequent M03 chapters.

Follow the approved design direction, technology stack, and component architecture.

Do not independently redesign the entire application.

## 3. Design Tokens

Implement the approved design tokens, where applicable:

- Color palette
- Typography
- Font sizes
- Font weights
- Line heights
- Spacing scale
- Border radius
- Borders
- Shadows and elevation
- Breakpoints
- Focus states
- Transition conventions

Requirements:

- Use centralized design tokens.
- Avoid unnecessary hardcoded styling values.
- Maintain visual consistency.
- Ensure readable text and appropriate contrast.
- Support the approved theme strategy.
- Do not introduce unapproved themes or design frameworks.

## 4. Shared UI Components

Implement the components included in the approved chapter scope.

Potential components include:

- Button
- Input
- Label
- Textarea
- Select
- Checkbox
- Radio
- Card
- Badge
- Alert
- Dialog
- Modal
- Dropdown Menu
- Tooltip
- Avatar
- Separator
- Skeleton
- Loading Indicator
- Empty State
- Error State

For each component:

- Define clear variants.
- Define appropriate size options.
- Support disabled states where applicable.
- Support keyboard interaction.
- Follow semantic HTML conventions.
- Ensure accessibility.
- Reuse existing components when appropriate.
- Avoid duplicated implementations.

Do not implement components that belong to later chapters unless explicitly included in the approved C03-01 scope.

## 5. Component API and Architecture

Ensure:

- Component APIs are consistent.
- TypeScript types are explicit.
- Props are appropriately defined.
- Components are reusable.
- Components follow the existing project architecture.
- Server and Client Component boundaries are respected.
- Client Components are used only when necessary.
- No unnecessary client-side JavaScript is introduced.

Follow the approved Next.js App Router architecture.

## 6. Accessibility Requirements

Implement and validate accessibility according to the approved requirements.

Where applicable:

- Semantic HTML
- Accessible labels
- Keyboard navigation
- Visible focus indicators
- Appropriate ARIA attributes
- Screen reader compatibility
- Color contrast
- Dialog focus management
- Reduced motion support

Do not use ARIA attributes as a substitute for semantic HTML when semantic elements are available.

## 7. Responsive Behavior

Ensure shared components work appropriately across:

- Desktop
- Tablet
- Mobile

Follow the approved breakpoints and responsive design conventions.

Avoid fixed dimensions that unnecessarily break smaller screens.

## 8. UI States

Implement the required states for applicable components:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Success

Follow the approved component specification.

## 9. Styling and Dependency Rules

- Use the approved styling framework.
- Use the approved component library where specified.
- Do not introduce a new UI library without approval.
- Do not install unnecessary dependencies.
- Do not modify unrelated application styling.
- Avoid unnecessary abstractions.
- Follow existing naming and file organization conventions.

If an architectural change is required, document the proposal and stop for approval.

## 10. Testing During Build

Run relevant checks:

- TypeScript checks
- Lint
- Unit tests
- Component tests
- Accessibility checks
- Build validation

Record actual results.

Do not fabricate test results.

If a test is unavailable due to missing infrastructure or dependencies, mark it as BLOCKED and explain why.

## 11. Documentation Updates

Create or update the required artifacts according to the approved documentation structure:

- C03-01 implementation report
- Design System documentation
- Component inventory
- Component API documentation
- Design token documentation
- Relevant testing documentation
- Task and project progress tracking

Use existing approved templates and filenames where available.

## 12. Completion Report

Include:

- Chapter objective
- Scope implemented
- Design tokens implemented
- Components implemented
- Component API summary
- Accessibility implementation
- Responsive behavior
- Files created or modified
- Dependencies added or changed
- Tests and checks executed
- PASS, FAIL, or BLOCKED results
- Known limitations
- Outstanding issues
- Documentation updated

## 13. Stop Condition

After implementation and documentation updates:

- Summarize the implementation.
- Report blockers and incomplete tasks.
- State whether C03-01 is ready for Test Mode.
- Stop.

Do not begin Test Mode automatically.  
Do not begin C03-02.  
Wait for explicit human approval.