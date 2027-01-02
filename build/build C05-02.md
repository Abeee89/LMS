```
Act as a Senior Full-Stack Engineer and Software Architect.

TASK:
Implement M05 — C05-02.

PROJECT:
AI-Powered Basic Electrical E-Learning Platform
for Grade X at SMK Nasional Berbah.

MODE:
BUILD MODE ONLY.

OBJECTIVE:
Implement C05-02 according to its approved specification,
acceptance criteria, and M05 implementation plan.

PHASE 1 — PREREQUISITE VALIDATION

Read:

- AGENTS.md
- AI-AGENT-WORKFLOW.md
- Approved project documentation.
- docs/10-tasks/MILESTONE-ROADMAP.md
- Approved M05 implementation plan.
- M05 chapter breakdown.
- M05 dependency map.
- C05-02 specification.
- C05-02 acceptance criteria.
- Relevant ADR documents.
- Relevant architecture documentation.
- Database and API specifications.
- C05-01 Build Report.
- C05-01 Test Report.
- C05-01 Code Review.
- C05-01 Human Approval record.
- Relevant previous milestone closure records.

Verify:

1. M04 is formally COMPLETE.
2. M05 Plan is formally APPROVED.
3. C05-01 has formal Human Approval.
4. C05-02 dependencies are satisfied.
5. C05-02 is authorized for implementation.
6. All mandatory requirements are available.

If any prerequisite is missing:
- Do not implement.
- Report BLOCKED.
- Identify missing evidence.

PHASE 2 — REQUIREMENT ANALYSIS

Identify:

- Exact C05-02 title.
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

Use the approved documentation as the single
source of truth.

Do not invent features or business rules.

If requirements conflict:
- Document the conflict.
- Explain its impact.
- Request human clarification.
- Do not silently choose an interpretation.

PHASE 3 — IMPLEMENTATION

Implement only approved C05-02 functionality.

Follow the established project stack and conventions:

- Next.js App Router.
- TypeScript.
- Neon PostgreSQL.
- Drizzle ORM.
- Better Auth.
- Approved AI SDK/provider integrations.
- Vitest.
- Playwright.
- Vercel.

Implementation requirements:

- Follow existing folder structure.
- Reuse approved shared components and utilities.
- Maintain strict TypeScript typing.
- Apply server-side input validation.
- Enforce server-side authentication and authorization.
- Prevent IDOR and unauthorized data access.
- Maintain database integrity.
- Implement consistent error handling.
- Avoid unrelated refactoring.
- Avoid future chapter functionality.

DATABASE AND API:

If changes are required:

- Follow the approved ERD.
- Follow the approved API contracts.
- Document schema and migration changes.
- Consider indexes, constraints, and transactions.
- Preserve data integrity.
- Do not run production migrations.
- Do not introduce unapproved schema changes.

FRONTEND:

Where applicable:

- Follow the approved design system.
- Implement responsive layouts.
- Provide loading, empty, error, and success states.
- Maintain accessibility.
- Reuse existing UI components.

PHASE 4 — TEST PREPARATION

Create or update relevant tests covering:

- Functional requirements.
- Business rules.
- Authentication.
- Authorization.
- Data validation.
- Database integrity.
- API behavior.
- Error handling.
- Regression scenarios.

Run appropriate:

- TypeScript checks.
- Lint.
- Unit tests.
- Integration tests.
- Production build when appropriate.

Record actual results.

PHASE 5 — DOCUMENTATION

Create:

docs/10-tasks/reports/C05-02-BUILD-REPORT.md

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

Do not claim READY FOR TEST if mandatory
implementation checks fail.

Do not perform formal Test Mode.
Do not perform Code Review.
Do not grant Human Approval.
Do not start C05-03.

Wait for the next explicit instruction.
```