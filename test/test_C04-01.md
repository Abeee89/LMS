```
Act as a Senior QA Engineer.

TASK:
Test chapter C04-01 — Class CRUD.

MANDATORY PRECONDITION:
C04-01 Build Mode must report READY FOR TEST.
If implementation is incomplete or blocked, stop and report BLOCKED.

READ FIRST:
- AGENTS.md
- Approved M04 implementation plan
- C04-01 specification and acceptance criteria
- Approved test plan
- Approved RBAC and authorization matrix
- Database schema and data dictionary
- API specifications
- M03 closure and M04 plan approval records
- C04-01 implementation summary
- Actual changed source files

OBJECTIVE:
Independently verify that C04-01 satisfies all approved functional, security, usability, and technical acceptance criteria.

TEST SCOPE:

1. CLASS LISTING
- Authorized users can view classrooms within their permitted scope.
- Classroom records are displayed correctly.
- Empty states are handled correctly.
- Pagination, filtering, or sorting are tested only if approved.
- Unauthorized classroom records are not disclosed.

2. CLASS CREATION
- Authorized users can create a classroom.
- Required fields are validated.
- Invalid input is rejected safely.
- Duplicate handling follows approved business rules.
- Successful creation persists correct data.
- Unauthorized users cannot create classrooms.

3. CLASS DETAIL AND UPDATE
- Authorized users can view classroom details.
- Authorized owners can update classroom information.
- Invalid updates are rejected.
- Unauthorized users cannot update another teacher's classroom.
- Server-side ownership checks are enforced.
- Data remains consistent after updates.

4. DELETE, ARCHIVE, OR CLASS CODE
- Test only if explicitly included in approved C04-01 scope.
- Verify authorization and lifecycle rules.
- Verify relevant edge cases.
- Do not test unapproved functionality as a mandatory acceptance criterion.

5. AUTHENTICATION AND AUTHORIZATION
- Unauthenticated users cannot access protected operations.
- Admin and Teacher permissions match the approved authorization matrix.
- Student permissions match the approved authorization matrix.
- Direct URL and direct API/server-action access are tested.
- Client-side manipulation does not bypass server authorization.

6. DATA OWNERSHIP AND SECURITY
- Classroom ownership is enforced.
- IDOR attempts are rejected.
- Unauthorized record IDs cannot expose or modify records.
- Input validation is enforced server-side.
- Sensitive data is not exposed.
- No privilege escalation is possible.

7. UI AND ACCESSIBILITY
- Form validation messages are clear.
- Loading, error, empty, and success states work.
- Responsive layout works on desktop, tablet, and mobile.
- Keyboard navigation and semantic labels are appropriate.
- No critical usability regression exists.

8. REGRESSION
- Existing authentication remains functional.
- C03 application shell remains functional.
- Admin, Teacher, and Student dashboards remain functional.
- Existing approved tests continue to pass.

TEST EXECUTION RULES:
- Use the existing test framework and conventions.
- Do not modify implementation source code to make tests pass.
- Do not weaken assertions or security controls.
- Do not fabricate test results.
- Record actual commands, outcomes, and relevant evidence.
- Report unexecuted tests as BLOCKED or NOT RUN.
- Distinguish failures from environment limitations.

DELIVERABLE:
Create:
C04-01-TEST-REPORT.md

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
- BLOCKED: Testing cannot be completed because of a blocking dependency or environment issue.

STOP CONDITION:
If verdict is PASS, report READY FOR CODE REVIEW.
Otherwise report FAIL or BLOCKED with actionable findings.

Do not start Code Review Mode automatically.
Wait for explicit human instruction.
```