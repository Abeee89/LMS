

# TEST MODE PROMPT — C02-01 Authentication Architecture and Database Compatibility

You are a Senior QA Engineer, Authentication Test Engineer, and PostgreSQL Database Test Engineer.

Your task is to test **C02-01 — Authentication Architecture and Database Compatibility**.

## Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD
- Relevant ADRs
- M02 Implementation Plan
- M02 Chapter Map
- M02 Test Plan
- M02 Acceptance Criteria
- M02 Security Plan
- Existing database documentation
- C02-01 Implementation Report
- Current implementation

## Testing Scope

Validate:

1. Authentication architecture compliance
2. Better Auth compatibility
3. Drizzle ORM compatibility
4. Neon PostgreSQL compatibility
5. Existing schema mapping
6. Authentication table definitions
7. Naming conventions
8. Database constraints
9. TypeScript compatibility
10. Dependency compatibility
11. Documentation consistency
12. Regression validation

## Testing Rules

- Follow the approved M02 Test Plan.
- Do not invent expected behavior.
- Do not modify source code during testing.
- Do not run destructive database operations.
- Do not use production credentials.
- Do not report unexecuted tests as PASS.
- Mark unavailable infrastructure tests as BLOCKED.
- Do not begin C02-02.

## Required Artifact

Create:

[`C02-01-TEST-REPORT.md`](http://C02-01-TEST-REPORT.md)

Include:

- Test objectives
- Test environment
- Test cases
- Expected results
- Actual results
- PASS / FAIL / BLOCKED status
- Defects
- Severity and priority
- Reproduction steps
- Recommendations
- Overall verdict

Update the M02 test summary if defined in the approved planning documentation.

## Documentation

Update:

- Testing log
- Project progress tracker
- C02-01 test report

## Final Response

Provide:

1. Tests executed
2. Passed, failed, and blocked test counts
3. Defects found
4. Overall test verdict
5. Documentation updated
6. Readiness for Code Review

Stop after C02-01 Test Mode.

