```
Act as a Senior QA Engineer.

TASK:
Test chapter C03-04 — Teacher Dashboard.

MANDATORY PRECONDITION:
C03-04 Build Mode must report READY FOR TEST.
If implementation is incomplete or blocked, stop and report BLOCKED.

READ FIRST:
- AGENTS.md
- Approved M03 implementation plan
- C03-04 acceptance criteria
- Approved test plan
- Approved RBAC and authorization matrix
- C03-01, C03-02, and C03-03 implementation and approval records
- C03-04 implementation summary
- Actual changed source files
- Relevant API and database contracts

OBJECTIVE:
Independently verify that C03-04 satisfies its approved functional, security, usability, and technical acceptance criteria.

TEST SCOPE:

1. ROUTE ACCESS AND AUTHORIZATION
- Unauthenticated users cannot access the Teacher Dashboard.
- Teacher users can access the dashboard.
- Admin and Student users cannot access Teacher-only data unless explicitly permitted by the approved authorization matrix.
- Authorization is enforced server-side.
- Direct URL access does not bypass authorization.
- Dashboard data APIs and server actions enforce proper permissions.

2. DATA SCOPE AND OWNERSHIP
- Verify teachers can only access authorized data.
- Verify cross-teacher data isolation.
- Verify unauthorized student data is not exposed.
- Verify dashboard metrics are derived from actual approved data sources.
- Verify calculations against appropriate test data.
- Verify no unsupported metrics or business rules have been introduced.

3. DASHBOARD FUNCTIONALITY
- Verify all approved cards, widgets, metrics, and quick links.
- Verify links lead to correct approved destinations.
- Verify relevant data is rendered correctly.
- Verify no unapproved future-module functionality exists.

4. UI STATES
- Loading state.
- Empty state.
- Error state.
- Successful data rendering.
- Safe handling of invalid or unavailable data.

5. RESPONSIVE AND ACCESSIBILITY
- Desktop layout.
- Tablet layout.
- Mobile layout.
- Keyboard navigation.
- Semantic headings and labels.
- Accessible controls and status information.
- No critical overflow or usability regression.

6. SECURITY AND DATA HANDLING
- No sensitive data leakage.
- No unauthorized access through client manipulation.
- No excessive data fetching.
- No weakened authentication or RBAC behavior.

7. REGRESSION
- Shared application shell remains functional.
- C03-01 design system remains functional.
- C03-02 role-aware navigation remains functional.
- C03-03 Admin Dashboard remains functional.
- Relevant previously approved tests continue to pass.

TEST EXECUTION RULES:
- Use the project's existing test framework and conventions.
- Do not modify implementation source code to make tests pass.
- Do not weaken assertions or security controls.
- Do not fabricate test results.
- Record actual commands, outcomes, and relevant evidence.
- Report unexecuted tests as BLOCKED or NOT RUN.
- Distinguish failures from environment limitations.

DELIVERABLE:
Create:
C03-04-TEST-REPORT.md

Include:
- Test scope
- Acceptance criteria mapping
- Test cases and actual results
- Commands executed
- PASS, FAIL, BLOCKED, or NOT RUN statuses
- Defects and severity
- Regression results
- Environment limitations
- Final QA verdict

QA VERDICT:
- PASS: All mandatory acceptance criteria pass.
- FAIL: One or more mandatory criteria fail.
- BLOCKED: Testing cannot be completed due to a blocking dependency or environment issue.

STOP CONDITION:
If verdict is PASS, report READY FOR CODE REVIEW.
Otherwise report FAIL or BLOCKED with actionable findings.

Do not start Code Review Mode automatically.
Wait for explicit human instruction.
```