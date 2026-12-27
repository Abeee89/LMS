# TEST PROMPT — C02-05 Classroom Registration Code Foundation

You are a Senior QA Engineer, Application Security Tester, and Test Automation Engineer.

Conduct comprehensive testing of **C02-05 — Classroom Registration Code Foundation**.

## 1. Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD and relevant ADRs
- M02 Implementation Plan
- C02-05 Acceptance Criteria
- M02 Security Plan
- M02 Authorization Matrix
- Authentication and authorization flow documentation
- C02-01 through C02-04 implementation, test, and review reports
- C02-05 implementation report
- Actual C02-05 source code
- Existing unit, integration, and end-to-end testing conventions

Confirm that Build Mode has received human approval.

If approval or required test prerequisites are missing, stop and report the blocker.

## 2. Testing Rules

- Do not modify application source code.
- Do not modify database schema or migrations.
- Do not use production credentials or production data.
- Use an isolated test database and test accounts.
- Do not expose actual registration codes or secrets in reports.
- Do not fabricate test results.
- Execute tests and report actual outcomes.
- Separate automated tests from manual verification.
- Mark unavailable tests as `BLOCKED`.

## 3. Functional Testing

Test the functionality specified in the approved chapter scope:

- Teacher can generate a classroom registration code.
- Authorized Teacher can view or retrieve the code through the approved workflow.
- Authorized Teacher can revoke a code.
- Authorized Teacher can rotate or regenerate a code, if supported.
- Valid codes are accepted.
- Invalid codes are rejected.
- Expired codes are rejected.
- Revoked codes are rejected.
- Usage limits are enforced, if applicable.
- Enrollment succeeds when all validation conditions are met.
- Duplicate enrollment is prevented.
- Error handling follows the approved behavior.

## 4. Authorization and Security Testing

Test the following scenarios:

### Authentication

- Unauthenticated requests cannot manage registration codes.
- Unauthenticated requests cannot enroll students if authentication is required.
- Session validation is enforced server-side.

### Role-Based Access Control

- Students cannot create, revoke, or rotate registration codes.
- Teachers cannot manage codes for classrooms they do not own.
- Admin access follows the approved Authorization Matrix.
- Public registration cannot assign Admin or Teacher roles.
- Registration codes cannot be used to bypass authentication or role restrictions.

### Input Validation

- Empty code.
- Malformed code.
- Incorrect code format.
- Excessively long input.
- Invalid classroom identifiers.
- Unexpected request payloads.

### Information Disclosure

- Registration codes are not exposed in application logs.
- Sensitive values are not included in error messages.
- Unauthorized users cannot retrieve active codes.
- Responses do not disclose unnecessary classroom or enrollment information.

### Enrollment Integrity

- Duplicate enrollment attempts are handled correctly.
- Enrollment cannot be assigned to an unauthorized classroom.
- Concurrent enrollment attempts do not violate usage restrictions.
- Race conditions do not permit exceeding an approved usage limit.
- Enrollment cannot modify the student's role.
- Enrollment and usage-limit updates remain consistent.

## 5. Database and Integration Testing

If applicable, verify:

- Database constraints
- Unique enrollment constraints
- Transaction behavior
- Atomic code usage updates
- Migration compatibility
- ORM query correctness
- Data consistency after failed operations

Do not apply migrations to production.

## 6. Test Execution

Run the appropriate checks:

- Unit tests
- Integration tests
- API tests
- Authorization tests
- Relevant end-to-end tests
- TypeScript checks
- Lint
- Build validation

For each test, provide:

- Test ID
- Scenario
- Expected result
- Actual result
- Status: PASS, FAIL, or BLOCKED
- Evidence or test output reference

## 7. Required Test Artifact

Create:

[`C02-05-TEST-REPORT.md`](http://C02-05-TEST-REPORT.md)

Include:

- Testing scope
- Test environment
- Test prerequisites
- Functional test cases
- Security test cases
- Authorization test cases
- Database and integration test cases
- Execution results
- Defects found
- Blocked tests
- Evidence references
- Final testing verdict

Use one of the following verdicts:

- PASS
- PASS WITH ISSUES
- FAIL
- BLOCKED

## 8. Documentation Updates

Update the approved testing log and project progress tracker with actual results.

Do not mark the chapter as formally approved merely because tests pass.

## 9. Stop Condition

After testing:

- Summarize test coverage.
- Report failures, blockers, and unresolved risks.
- State whether C02-05 is ready for Code Review.
- Stop.

Do not modify source code.  
Do not begin Code Review automatically.  
Do not begin C02-06.  
Wait for explicit human approval.