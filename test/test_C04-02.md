```
Act as a Senior QA Engineer.

TASK:
Test chapter C04-02 — Student Enrollment.

MANDATORY PRECONDITION:
C04-02 Build Mode must report READY FOR TEST.
If implementation is incomplete or blocked, stop and report BLOCKED.

READ FIRST:
- AGENTS.md
- Approved M04 implementation plan
- C04-02 specification and acceptance criteria
- Approved test plan
- Approved RBAC and authorization matrix
- Database schema and data dictionary
- API specifications
- Approved classroom and enrollment business rules
- C04-01 implementation and formal approval records
- C04-02 implementation summary
- Actual changed source files

OBJECTIVE:
Independently verify that C04-02 satisfies all approved functional, security, usability, and technical acceptance criteria.

TEST SCOPE:

1. STUDENT ENROLLMENT
- An authenticated Student can submit a valid classroom code.
- A valid and eligible classroom allows enrollment.
- Successful enrollment creates the correct membership record.
- The enrolled student is associated with the correct classroom.
- Enrollment feedback is accurate.
- Unauthorized roles cannot use student enrollment operations.

2. CLASSROOM CODE VALIDATION
- Valid codes are accepted.
- Invalid codes are rejected.
- Empty or malformed codes are rejected.
- Expired or revoked codes are handled according to approved rules.
- Inactive or archived classrooms are handled according to approved rules.
- Error responses do not expose unnecessary classroom information.
- Code validation is enforced server-side.

3. DUPLICATE AND REPEATED ENROLLMENT
- A student cannot create duplicate active memberships.
- Repeated requests are handled safely.
- Concurrent enrollment attempts do not create duplicate records.
- Rejoining after leaving follows approved business rules.
- Database constraints and transaction behavior are verified.

4. ENROLLMENT BUSINESS RULES
Test only the rules approved in C04-02:
- Classroom capacity.
- Teacher approval requirement.
- Multiple-class enrollment.
- Enrollment status lifecycle.
- Class code expiration or revocation.
- Rejoining behavior.

Do not treat unapproved behavior as a mandatory requirement.

5. AUTHENTICATION AND AUTHORIZATION
- Unauthenticated users cannot enroll.
- Student users can perform permitted enrollment operations.
- Teacher and Admin permissions follow the approved authorization matrix.
- Direct API and server-action access cannot bypass authorization.
- Client-side manipulation cannot bypass server validation.
- Students cannot enroll on behalf of other students.

6. DATA INTEGRITY AND SECURITY
- Membership records reference valid students and classrooms.
- Foreign key constraints behave correctly.
- Transaction failures do not leave partial or inconsistent records.
- IDOR attempts are rejected.
- Classroom enumeration and code guessing protections follow the approved security design.
- Sensitive code data is not exposed.
- Rate limiting is tested if implemented and approved.

7. UI AND ACCESSIBILITY
- Enrollment form renders correctly.
- Input validation feedback is clear.
- Loading state works.
- Success state works.
- Error state works.
- Mobile, tablet, and desktop layouts work.
- Keyboard navigation and accessible labels are appropriate.

8. REGRESSION
- C03 dashboards remain functional.
- C04-01 Class CRUD remains functional.
- Authentication and RBAC remain functional.
- Existing approved tests continue to pass.

TEST EXECUTION RULES:
- Use the project's existing test framework and conventions.
- Do not modify implementation source code to make tests pass.
- Do not weaken assertions or security controls.
- Do not fabricate test results.
- Record actual commands, outcomes, and relevant evidence.
- Report unexecuted tests as BLOCKED or NOT RUN.
- Distinguish implementation failures from environment limitations.

DELIVERABLE:
Create:
C04-02-TEST-REPORT.md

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