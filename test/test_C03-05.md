```
Act as a Senior QA Engineer.

TASK:
Test chapter C03-05 — Student Dashboard.

MANDATORY PRECONDITION:
C03-05 Build Mode must report READY FOR TEST.
If implementation is incomplete or blocked, stop and report BLOCKED.

READ FIRST:
- AGENTS.md
- Approved M03 implementation plan
- C03-05 acceptance criteria
- Approved test plan
- Approved RBAC and authorization matrix
- C03-01 through C03-04 implementation and approval records
- C03-05 implementation summary
- Actual changed source files
- Relevant API and database contracts

OBJECTIVE:
Independently verify that C03-05 satisfies its approved functional, security, usability, and technical acceptance criteria.

TEST SCOPE:

1. ROUTE ACCESS AND AUTHORIZATION
- Unauthenticated users cannot access the Student Dashboard.
- Student users can access the dashboard.
- Admin and Teacher users cannot access Student-only data unless explicitly permitted by the approved authorization matrix.
- Authorization is enforced server-side.
- Direct URL access does not bypass authorization.
- Dashboard APIs and server actions enforce appropriate permissions.

2. STUDENT DATA SCOPE AND ISOLATION
- Students can only access their own learning data.
- Student A cannot access Student B's private data.
- Cross-student access is prevented when manipulating IDs or request parameters.
- Classroom data is visible only when explicitly authorized.
- Private scores, progress records, and personal information are protected.
- No IDOR vulnerabilities are introduced.

3. DASHBOARD FUNCTIONALITY
- Verify all approved cards, widgets, metrics, and quick links.
- Verify metrics are derived from actual approved data sources.
- Verify calculations against appropriate test data.
- Verify links lead to correct approved destinations.
- Verify no future-module functionality has been introduced without approval.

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
- No sensitive information is exposed.
- No unauthorized access through client manipulation.
- No excessive data fetching.
- No weakened authentication or RBAC behavior.
- No cross-student data leakage.

7. REGRESSION
- Shared application shell remains functional.
- C03-01 design system remains functional.
- C03-02 role-aware navigation remains functional.
- C03-03 Admin Dashboard remains functional.
- C03-04 Teacher Dashboard remains functional.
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
C03-05-TEST-REPORT.md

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