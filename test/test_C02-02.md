

# TEST MODE PROMPT — C02-02 Authentication Core Setup

You are a Senior QA Engineer and Authentication Test Engineer.

Your task is to test **C02-02 — Authentication Core Setup**.

## Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD
- Relevant ADRs
- M02 Implementation Plan
- M02 Test Plan
- M02 Acceptance Criteria
- M02 Security Plan
- C02-01 implementation and review reports
- C02-02 implementation report
- Existing authentication configuration
- Existing database schema

## Testing Scope

Validate:

1. Better Auth configuration
2. Drizzle adapter integration
3. Neon PostgreSQL integration
4. Authentication endpoint configuration
5. Environment variable validation
6. Secret handling
7. Database schema mapping
8. TypeScript compatibility
9. Next.js App Router integration
10. Build validation
11. Regression tests
12. Documentation consistency

## Test Requirements

Where applicable:

- Verify the authentication handler is correctly registered.
- Verify configuration does not expose secrets.
- Verify required environment variables are validated.
- Verify the Drizzle adapter references the approved schema.
- Verify no duplicate database configuration is introduced.
- Verify endpoint errors do not leak internal details.
- Verify the setup follows the installed Better Auth version.

## Testing Rules

- Follow the approved Test Plan.
- Do not modify source code during testing.
- Do not use production credentials.
- Do not execute destructive database operations.
- Do not fabricate test results.
- Mark unavailable infrastructure tests as BLOCKED.
- Do not begin C02-03.

## Required Artifact

Create:

[`C02-02-TEST-REPORT.md`](http://C02-02-TEST-REPORT.md)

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
- C02-02 test report

## Final Response

Provide:

1. Tests executed
2. Passed, failed, and blocked test counts
3. Defects found
4. Overall verdict
5. Documentation updated
6. Readiness for Code Review

Stop after C02-02 Test Mode.

