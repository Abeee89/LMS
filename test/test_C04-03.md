```
Act as a Senior QA Engineer and Test Automation Engineer.

TASK:
Test chapter C04-03 — Student Management.

PRECONDITION:

Before testing, read:

- AGENTS.md
- Approved project documentation.
- Approved M04 plan.
- C04-03 specification and acceptance criteria.
- C04-03-BUILD-REPORT.md
- Relevant C04-01 and C04-02 artifacts.
- Approved authentication and RBAC documentation.
- Relevant database schema and data dictionary.

Verify:
1. Build Mode reports READY FOR TEST.
2. Implementation matches approved C04-03 requirements.
3. Required dependencies and previous approvals are valid.

If the implementation is incomplete or blocked:
- Do not report PASS.
- Report BLOCKED or FAIL as appropriate.
- Explain the missing requirements.

TEST OBJECTIVE:

Verify that Student Management works correctly,
securely, and consistently with the approved requirements.

TEST COVERAGE:

A. Functional Testing

Test approved functionality, including:

- Displaying classroom student lists.
- Displaying relevant student information.
- Displaying membership status.
- Approved membership-management operations.
- Correct feedback after successful operations.
- Empty classroom states.
- Loading and error states.

Do not test or require functionality that is not
included in the approved specification.

B. Authorization Testing

Verify:

- Authorized teachers can access their classrooms.
- Teacher A cannot access Teacher B's classroom
  without explicit permission.
- Students cannot access teacher-only management features.
- Administrators have only their approved permissions.
- Unauthorized requests are rejected server-side.
- Direct API requests cannot bypass authorization.
- Client-side role manipulation does not grant access.

C. IDOR AND DATA ISOLATION

Test:

- Changing classroom IDs in requests.
- Changing student IDs in requests.
- Accessing another classroom's student records.
- Attempting membership operations outside
  the authorized classroom.
- Accessing records through direct API calls.

Verify that unauthorized data is not returned
or modified.

D. MEMBERSHIP INTEGRITY

Where applicable to approved functionality, verify:

- Membership changes affect only the intended classroom.
- Removing membership does not unintentionally delete
  the student's account.
- Duplicate or invalid operations are handled correctly.
- Related records remain consistent.
- Concurrent operations do not produce invalid states.

E. PRIVACY AND SECURITY

Verify:

- Only necessary student information is exposed.
- Server-side validation is enforced.
- Unauthorized actions do not modify data.
- Error responses do not leak sensitive information.
- Database queries respect classroom ownership.

F. REGRESSION TESTING

Ensure C04-03 does not break:

- C04-01 Class CRUD.
- C04-02 Student Enrollment.
- Existing authentication.
- Existing RBAC.
- Other approved application functionality.

EXECUTION:

Run applicable:

- Unit tests.
- Integration tests.
- Authorization tests.
- API tests.
- UI tests.
- TypeScript checks.
- Lint.
- Production build, when appropriate.

Do not fabricate test results.

Do not modify application source code to make tests pass.
If a defect is discovered, document it and report it.

TEST REPORT:

Create:

docs/10-tasks/reports/C04-03-TEST-REPORT.md

Include:

1. Test objectives.
2. Environment and prerequisites.
3. Test cases and expected results.
4. Actual results.
5. Commands executed.
6. Passed test cases.
7. Failed test cases.
8. Blocked test cases.
9. Security findings.
10. Regression findings.
11. Evidence and relevant logs.
12. Final verdict.

FINAL VERDICT:

- PASS
- FAIL
- BLOCKED

PASS requires all mandatory acceptance criteria
and critical security requirements to pass.

If PASS:
C04-03 may proceed to Code Review Mode.

If FAIL or BLOCKED:
Return the findings and required remediation.

Do not perform Code Review Mode.
Do not approve C04-03.
Do not start another chapter.
```