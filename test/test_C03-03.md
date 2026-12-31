```text
Act as a Senior QA Engineer.

TASK:
Test chapter C03-03 — Admin Dashboard.

MANDATORY PRECONDITION:
C03-03 Build Mode must report READY FOR TEST.
If implementation is incomplete or blocked, stop and report BLOCKED.

READ FIRST:
- AGENTS.md
- Approved M03 implementation plan
- C03-03 acceptance criteria
- Approved test plan
- Approved RBAC and authorization matrix
- C03-01 and C03-02 implementation and approval records
- C03-03 implementation summary
- Actual code changes and relevant API/database contracts
- Existing testing conventions

OBJECTIVE:
Independently verify that C03-03 meets its approved functional, security, usability, and technical acceptance criteria.

TEST SCOPE:

1. ROUTE ACCESS AND AUTHORIZATION
- Unauthenticated users cannot access the Admin Dashboard.
- Admin users can access the dashboard.
- Teacher users cannot access Admin Dashboard.
- Student users cannot access Admin Dashboard.
- Authorization is enforced server-side.
- Direct URL access does not bypass authorization.
- Dashboard data endpoints or server actions enforce appropriate permissions.
- Unauthorized access does not disclose protected dashboard data.

2. DASHBOARD FUNCTIONALITY
- Verify each approved dashboard card, widget, metric, and quick link.
- Verify data is obtained from the actual approved data sources.
- Verify metric calculations against appropriate test data.
- Verify the dashboard does not display invented or unsupported metrics.
- Verify links lead to the correct approved destinations.
- Verify no out-of-scope functionality has been introduced.

3. UI STATES
- Loading states render correctly.
- Empty states render correctly.
- Error states render correctly.
- Successful data rendering works.
- Invalid or unavailable data is handled safely.

4. RESPONSIVE AND ACCESSIBILITY
- Desktop layout.
- Tablet layout.
- Mobile layout.
- Keyboard navigation.
- Semantic headings and labels.
- Accessible controls and status information.
- No critical layout overflow or usability regression.

5. SECURITY AND DATA HANDLING
- No sensitive information is exposed in dashboard responses.
- No unauthorized data access is possible through client-side manipulation.
- No excessive data fetching is performed.
- Existing authentication and authorization behavior remains intact.

6. REGRESSION
- Shared application layout remains functional.
- Existing C03-01 design system behavior remains intact.
- Existing C03-02 navigation and role-specific behavior remain intact.
- Relevant previously approved tests continue to pass.

TEST EXECUTION RULES:
- Use the project's existing test framework and conventions.
- Do not modify implementation source code to make tests pass.
- Do not weaken assertions or security controls.
- Do not fabricate test results.
- Record actual commands, outcomes, and relevant evidence.
- Report any test that could not be executed as BLOCKED or NOT RUN.
- Distinguish test failures from environment limitations.

DELIVERABLE:
Create:
C03-03-TEST-REPORT.md

The report must contain:
- Test scope
- Acceptance criteria mapping
- Test cases and results
- Commands executed
- Actual PASS, FAIL, BLOCKED, or NOT RUN statuses
- Defects and severity
- Regression results
- Environment limitations
- Final QA verdict

QA VERDICT:
- PASS: All mandatory acceptance criteria pass.
- FAIL: One or more mandatory criteria fail.
- BLOCKED: Testing cannot be completed because of a blocking dependency or environment issue.

STOP CONDITION:
If the verdict is PASS, report READY FOR CODE REVIEW.
Otherwise report FAIL or BLOCKED with actionable findings.

Do not start Code Review Mode automatically.
Wait for explicit human instruction.
```