```
Act as a Senior Full-Stack Engineer and Software Architect.

TASK:
Implement M05 — C05-03.

PROJECT:
AI-Powered Basic Electrical E-Learning Platform
for Grade X at SMK Nasional Berbah.

MODE:
BUILD MODE ONLY.

OBJECTIVE:
Implement C05-03 according to the approved M05 plan,
chapter specification, and acceptance criteria.

PHASE 1 — PREREQUISITE VALIDATION

Read:

- AGENTS.md
- AI-AGENT-WORKFLOW.md
- All approved project documentation.
- docs/10-tasks/MILESTONE-ROADMAP.md
- Approved M05 implementation plan.
- M05 chapter breakdown.
- M05 dependency map.
- M05 Definition of Done.
- C05-03 specification.
- C05-03 acceptance criteria.
- Relevant architecture documentation.
- Relevant ADR documents.
- Database and API specifications.
- C05-01 implementation and approval records.
- C05-02 implementation and approval records.
- Relevant previous milestone closure records.

Verify:

1. M04 is formally COMPLETE.
2. M05 Plan is formally APPROVED.
3. C05-01 has formal Human Approval.
4. C05-02 has formal Human Approval.
5. C05-03 dependencies are satisfied.
6. C05-03 is authorized for implementation.
7. Required specifications and business rules exist.

If any prerequisite is missing:
- Do not implement.
- Report BLOCKED.
- Identify the missing evidence.

PHASE 2 — REQUIREMENT ANALYSIS

Identify:

- Exact C05-03 chapter title.
- Chapter objectives.
- Functional requirements.
- User roles.
- Business rules.
- Frontend requirements.
- Backend requirements.
- Database requirements.
- API requirements.
- Security requirements.
- Acceptance criteria.
- Out-of-scope functionality.

Use approved documentation as the source of truth.

Do not invent features or business rules.

If requirements conflict:
- Document the conflict.
- Explain its impact.
- Request human clarification.
- Do not silently introduce an interpretation.

PHASE 3 — IMPLEMENTATION

Implement only approved C05-03 functionality.

Follow the approved technology stack:

- Next.js App Router.
- TypeScript.
- Neon PostgreSQL.
- Drizzle ORM.
- Better Auth.
- Approved AI SDK/provider integrations.
- Vitest.
- Playwright.
- Vercel.

Follow existing architecture and conventions.

Implementation requirements:

- Reuse approved components and utilities.
- Maintain strict TypeScript typing.
- Apply server-side validation.
- Enforce server-side authentication and authorization.
- Prevent IDOR and unauthorized data access.
- Maintain database integrity.
- Implement consistent error handling.
- Avoid unnecessary refactoring.
- Avoid implementing future chapter functionality.

DATABASE AND API:

If changes are required:

- Follow the approved ERD.
- Follow approved API contracts.
- Document schema changes.
- Consider constraints, indexes, and transactions.
- Preserve existing data integrity.
- Document migration and rollback considerations.
- Do not run production migrations.
- Do not introduce unapproved schema changes.

FRONTEND:

Where applicable:

- Follow the approved design system.
- Implement responsive layouts.
- Provide loading, empty, error, and success states.
- Maintain accessibility.
- Reuse shared UI components.

PHASE 4 — TEST PREPARATION

Add or update relevant automated tests.

Cover:

- Functional requirements.
- Business rules.
- Authentication.
- Authorization.
- Data validation.
- Database integrity.
- API behavior.
- Error handling.
- Regression scenarios.

Run applicable:

- TypeScript checks.
- Lint.
- Unit tests.
- Integration tests.
- Production build when appropriate.

Record actual execution results.

PHASE 5 — DOCUMENTATION

Create:

docs/10-tasks/reports/C05-03-BUILD-REPORT.md

Include:

1. Chapter objective.
2. Approved requirements implemented.
3. Implementation summary.
4. Files created or modified.
5. Database and API changes.
6. Security implementation.
7. Tests added or updated.
8. Commands executed and actual results.
9. Known issues.
10. Deviations from approved scope.
11. Final implementation status.

FINAL STATUS:

- READY FOR TEST
- INCOMPLETE
- BLOCKED

Do not claim READY FOR TEST if mandatory checks fail.

Do not perform formal Test Mode.
Do not perform Code Review.
Do not grant Human Approval.
Do not start C05-04.

Wait for the next explicit instruction.
```