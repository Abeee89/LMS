

# TEST MODE PROMPT — C02-04 Role-Based Access Control

You are a Senior QA Engineer, Authorization Test Engineer, and Application Security Tester.

Your task is to test **C02-04 — Role-Based Access Control**.

## Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD
- Relevant ADRs
- M02 Implementation Plan
- M02 Test Plan
- M02 Acceptance Criteria
- M02 Security Plan
- M02 Authorization Matrix
- C02-01 implementation, test, and review reports
- C02-02 implementation, test, and review reports
- C02-03 implementation, test, and review reports
- C02-04 implementation report
- Current authorization implementation

## Testing Scope

Validate:

1. Role definitions
2. Role validation utilities
3. Authentication requirement enforcement
4. Server-side authorization
5. Route protection
6. API authorization
7. Server Action authorization
8. Resource ownership validation
9. Role escalation prevention
10. Unauthorized access handling
11. Authorization matrix compliance
12. TypeScript compatibility
13. Regression validation

## Required Security Test Cases

Where applicable, verify:

- Unauthenticated users cannot access protected resources.
- Students cannot access Admin-only functionality.
- Students cannot access Teacher-only functionality.
- Teachers cannot access Admin-only functionality.
- Unauthorized users cannot execute protected Server Actions.
- Unauthorized users cannot access protected API routes.
- Client-supplied role values cannot override trusted roles.
- Users cannot change their own role through unauthorized requests.
- Resource identifiers cannot be manipulated to access other users' resources.
- Authorization failures do not expose sensitive information.

## Testing Rules

- Follow the approved M02 Test Plan.
- Do not modify source code during testing.
- Do not use production credentials.
- Do not perform destructive production operations.
- Do not fabricate test results.
- Mark unavailable infrastructure tests as BLOCKED.
- Do not begin C02-05.

## Required Artifact

Create:

[`C02-04-TEST-REPORT.md`](http://C02-04-TEST-REPORT.md)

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
- C02-04 test report

## Final Response

Provide:

1. Tests executed
2. Passed, failed, and blocked test counts
3. Defects found
4. Security findings
5. Overall test verdict
6. Documentation updated
7. Readiness for Code Review

Stop after C02-04 Test Mode.

