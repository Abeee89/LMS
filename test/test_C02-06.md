# TEST PROMPT — C02-06 Authentication Security and Validation

You are a Senior QA Engineer, Security Test Engineer, and Authentication Test Specialist.

Conduct comprehensive testing of **C02-06 — Authentication Security and Validation**.

## 1. Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD and relevant ADRs
- M02 Implementation Plan
- M02 Acceptance Criteria
- M02 Security Plan
- M02 Authorization Matrix
- Authentication flow documentation
- C02-01 through C02-05 implementation, test, and code review reports
- C02-06 implementation report
- Actual authentication implementation
- Existing test conventions and test infrastructure

Confirm that C02-06 Build Mode has received human approval.

If approval or required prerequisites are missing, stop and report the blocker.

## 2. Testing Rules

- Do not modify application source code.
- Do not modify database schema or migrations.
- Use isolated test accounts and test databases.
- Do not use production credentials or production data.
- Do not expose secrets, passwords, session tokens, or registration codes in test reports.
- Execute tests and report actual results.
- Separate automated tests from manual verification.
- Mark unavailable tests as `BLOCKED`.

## 3. Authentication Functional Testing

Test the approved authentication flows:

- Valid login.
- Invalid login credentials.
- Valid registration.
- Invalid registration payload.
- Missing required fields.
- Malformed email or identifier.
- Invalid password according to approved policy.
- Duplicate account registration.
- Logout.
- Session creation.
- Session expiration.
- Session invalidation.
- Access after logout.
- Authentication state consistency.

Verify that actual behavior matches the approved specifications.

## 4. Input Validation Testing

Test:

- Empty values.
- Missing fields.
- Malformed values.
- Unexpected request properties.
- Excessively long inputs.
- Invalid data types.
- Invalid session-related input.
- Invalid registration code input.
- Malformed request payloads.

Verify that:

- Server-side validation is enforced.
- Invalid requests are rejected safely.
- Validation errors do not expose sensitive information.
- Client-side validation is not treated as authoritative.

## 5. Session Security Testing

Verify, where applicable:

- Session expiration behavior.
- Logout invalidates the session.
- Expired sessions cannot access protected resources.
- Cookie security attributes follow approved configuration.
- Session tokens are not unnecessarily exposed.
- Session tokens are not logged.
- Role changes and account status changes follow the approved session invalidation policy.
- Unauthorized session manipulation is rejected.

## 6. Security Testing

Test the following scenarios:

### Authentication Abuse

- Repeated invalid login attempts.
- Login rate limit enforcement.
- Registration rate limit enforcement.
- Abuse prevention controls.
- Safe handling of invalid authentication requests.

### Account Enumeration

- Compare authentication error behavior for valid and invalid account identifiers.
- Verify that responses do not unnecessarily reveal account existence.

### Role Escalation

- Public registration cannot assign Admin.
- Public registration cannot assign Teacher.
- Client-supplied role values are ignored or rejected according to approved behavior.
- Unauthorized role changes are prevented.

### Sensitive Information Disclosure

- Passwords are not logged.
- Session tokens are not logged.
- Authentication secrets are not exposed.
- Registration codes are not exposed through inappropriate responses.
- Stack traces and internal implementation details are not exposed to users.

### Authorization Integration

- Authentication security controls remain compatible with C02-04 RBAC.
- Protected routes still enforce authorization.
- Session validation cannot bypass role restrictions.
- C02-05 classroom registration code functionality remains secure.

## 7. Database and Integration Testing

Verify, where applicable:

- Authentication data integrity.
- Session persistence.
- Database constraints.
- ORM integration.
- Transaction behavior.
- Migration compatibility.
- Error handling during database failures.

Do not run tests against production.

## 8. Test Execution

Run available:

- Unit tests
- Integration tests
- API tests
- Authentication tests
- Security tests
- Authorization regression tests
- End-to-end tests
- TypeScript checks
- Lint
- Build validation

For each test case, provide:

- Test ID
- Scenario
- Expected result
- Actual result
- Status: PASS, FAIL, or BLOCKED
- Evidence reference

## 9. Required Test Artifact

Create:

[`C02-06-TEST-REPORT.md`](http://C02-06-TEST-REPORT.md)

Include:

- Test scope
- Environment
- Prerequisites
- Functional test cases
- Input validation tests
- Session security tests
- Authentication abuse tests
- Authorization regression tests
- Database and integration tests
- Execution results
- Defects
- Blocked tests
- Evidence references
- Final verdict

Choose one:

- PASS
- PASS WITH ISSUES
- FAIL
- BLOCKED

## 10. Documentation Updates

Update approved testing logs and project progress trackers with actual results.

Do not mark M02 as formally closed merely because tests pass.

## 11. Stop Condition

After testing:

- Summarize test coverage.
- Report failures, blockers, and unresolved risks.
- State whether C02-06 is ready for Code Review.
- Stop.

Do not modify source code.  
Do not begin Code Review automatically.  
Do not begin M03.  
Wait for explicit human approval.