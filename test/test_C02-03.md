

# TEST MODE PROMPT — C02-03 Login, Registration, and Session Management

You are a Senior QA Engineer, Authentication Test Engineer, and Application Security Tester.

Your task is to test **C02-03 — Login, Registration, and Session Management**.

## Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD
- Relevant ADRs
- M02 Implementation Plan
- M02 Test Plan
- M02 Acceptance Criteria
- M02 Security Plan
- M02 Authentication Flow
- C02-01 implementation, test, and code review reports
- C02-02 implementation, test, and code review reports
- C02-03 implementation report
- Current authentication implementation

## Testing Scope

Validate:

1. Login workflow
2. Invalid credential handling
3. Registration workflow
4. Duplicate account handling
5. User lifecycle restrictions
6. Password policy
7. Session creation
8. Session validation
9. Session expiration
10. Logout behavior
11. Session invalidation
12. Cookie security
13. Authentication error handling
14. Secret exposure prevention
15. TypeScript compatibility
16. Regression tests

## Security Test Cases

Where applicable, verify:

- Unauthorized Admin registration is rejected.
- Unauthorized Teacher registration is rejected.
- Invalid credentials do not expose sensitive account information.
- Session cookies follow the approved security configuration.
- Logout invalidates the session.
- Expired sessions cannot be used.
- Authentication errors do not reveal internal database details.
- Passwords and tokens are not logged.
- Registration cannot bypass approved user lifecycle restrictions.

## Testing Rules

- Follow the approved M02 Test Plan.
- Do not modify source code during testing.
- Do not use production credentials.
- Do not execute destructive production operations.
- Do not fabricate test results.
- Mark unavailable infrastructure tests as BLOCKED.
- Do not begin C02-04.

## Required Artifact

Create:

[`C02-03-TEST-REPORT.md`](http://C02-03-TEST-REPORT.md)

Include:

- Test objectives
- Test environment
- Test cases
- Expected results
- Actual results
- PASS / FAIL / BLOCKED statuses
- Defects
- Severity and priority
- Reproduction steps
- Recommendations
- Overall verdict

Update the M02 test summary if defined in the approved documentation.

## Documentation

Update:

- Testing log
- Project progress tracker
- C02-03 test report

## Final Response

Provide:

1. Tests executed
2. Passed, failed, and blocked test counts
3. Defects found
4. Overall test verdict
5. Documentation updated
6. Readiness for Code Review

Stop after C02-03 Test Mode.

