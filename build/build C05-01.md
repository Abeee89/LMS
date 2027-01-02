```
Act as a Senior Full-Stack Engineer and Software Architect.

TASK:
Implement M05 — C05-01.

PROJECT:
AI-Powered Basic Electrical E-Learning Platform
for Grade X at SMK Nasional Berbah.

MODE:
BUILD MODE ONLY.

OBJECTIVE:
Implement the first approved chapter of M05
according to its approved specification and implementation plan.

PHASE 1 — VALIDATE PREREQUISITES

Read:

- AGENTS.md
- AI-AGENT-WORKFLOW.md
- Approved project documentation.
- docs/10-tasks/MILESTONE-ROADMAP.md
- Approved M05 implementation plan.
- M05 chapter breakdown.
- M05 dependency map.
- M05 acceptance criteria.
- M05 testing strategy.
- Relevant architecture documentation.
- Relevant ADR documents.
- Relevant database and API documentation.
- M04 formal closure and approval records.
- M05 Plan Review report.
- M05 Plan Human Approval record.

Verify:

1. M04 is formally COMPLETE.
2. M05 Plan is formally APPROVED.
3. C05-01 is the first authorized implementation chapter.
4. C05-01 dependencies are satisfied.
5. C05-01 specification and acceptance criteria exist.
6. Required architecture and business rules are approved.

If any prerequisite is missing:
- Do not implement.
- Report BLOCKED.
- Explain the missing evidence.

PHASE 2 — UNDERSTAND THE CHAPTER

Identify from approved documentation:

- Chapter objective.
- Functional requirements.
- User roles involved.
- Business rules.
- Frontend requirements.
- Backend requirements.
- Database requirements.
- API requirements.
- Security requirements.
- Acceptance criteria.
- Out-of-scope functionality.

Do not invent requirements.

If requirements are ambiguous:
- Identify the ambiguity.
- Explain its impact.
- Record the decision required.
- Do not silently introduce a new business rule.

PHASE 3 — IMPLEMENTATION

Follow the approved project architecture and conventions.

Existing technology context:

- Next.js App Router.
- TypeScript.
- Neon PostgreSQL.
- Drizzle ORM.
- Better Auth.
- Approved AI SDK/provider integrations.
- Vitest.
- Playwright.
- Vercel.

Use only technologies and dependencies authorized
by the approved project documentation.

Implementation requirements:

- Follow existing folder structure.
- Reuse existing utilities and components.
- Maintain strict TypeScript typing.
- Apply server-side validation.
- Enforce server-side authentication and authorization.
- Prevent IDOR and unauthorized data access.
- Handle errors consistently.
- Maintain database integrity.
- Avoid unnecessary refactoring.
- Avoid unrelated feature development.

DATABASE:

If schema changes are required:

- Follow the approved ERD and data dictionary.
- Use Drizzle ORM.
- Document migration requirements.
- Consider rollback and data integrity.
- Do not run production migrations.
- Do not introduce unapproved schema changes.

FRONTEND:

Where applicable:

- Follow the approved design system.
- Support responsive layouts.
- Provide loading states.
- Provide empty states.
- Provide error states.
- Provide success feedback.
- Maintain accessibility.

PHASE 4 — TEST PREPARATION

Add or update tests for the implemented functionality.

Cover relevant:

- Unit tests.
- Integration tests.
- API tests.
- Authorization tests.
- Database tests.
- UI tests.
- Regression tests.

Run appropriate checks:

- TypeScript.
- Lint.
- Relevant automated tests.
- Production build when appropriate.

Do not fabricate test results.

PHASE 5 — DOCUMENTATION

Update relevant documentation.

Create:

docs/10-tasks/reports/C05-01-BUILD-REPORT.md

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
10. Deviations from approved requirements.
11. Final implementation status.

FINAL STATUS:

- READY FOR TEST
- INCOMPLETE
- BLOCKED

READY FOR TEST requires implementation to satisfy
the required build checks and acceptance criteria
to the extent verifiable during Build Mode.

Do not perform formal Test Mode.
Do not perform Code Review.
Do not grant Human Approval.
Do not start C05-02.

Wait for the next explicit instruction.
```