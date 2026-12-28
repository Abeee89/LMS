# BUILD PROMPT — C02-06 Authentication Security and Validation

You are a Senior Application Security Engineer, Senior Full-Stack Engineer, and Authentication Specialist.

Implement **C02-06 — Authentication Security and Validation** for the AI-Powered Electrical Learning Platform.

## 1. Required Context

Read and understand:

- [`AGENTS.md`](http://AGENTS.md)
- All approved project documentation
- Approved SDD
- Approved TECH-STACK documentation
- Approved MODULE-MAP
- Relevant ADRs
- M02 Implementation Plan
- M02 Chapter Map
- M02 Task Breakdown
- M02 Acceptance Criteria
- M02 Security Plan
- M02 Authorization Matrix
- Authentication flow documentation
- C02-01 through C02-05 implementation reports
- C02-01 through C02-05 test reports
- C02-01 through C02-05 code review reports
- Existing authentication and RBAC source code
- Existing validation and error-handling utilities
- Existing database schema and migration workflow
- Current security and testing documentation

Confirm that C02-05 has received formal human approval.

If approval, requirements, or architecture decisions are missing or contradictory, stop and report the blockers.

## 2. Objective

Implement the approved authentication security and validation requirements for M02.

The scope may include:

- Authentication input validation
- Session security
- Login security
- Registration security
- Password handling verification
- Rate limiting
- Authentication error handling
- Security headers or cookie configuration verification
- Protection against authentication abuse
- Security-related logging
- Security validation tests
- Integration with existing RBAC and classroom registration code functionality

Follow the approved chapter plan. Do not introduce unrelated security features.

## 3. Input Validation

Ensure authentication-related inputs are validated server-side.

Validate, where applicable:

- Login credentials
- Registration fields
- Email format
- Password requirements
- User identifiers
- Session-related inputs
- Classroom registration code inputs
- Request payload structure
- Unexpected or malformed input

Requirements:

- Use the project's approved validation library, such as Zod.
- Reject malformed or unexpected input safely.
- Prevent client-side validation from being treated as authoritative.
- Avoid excessive input lengths and uncontrolled payload sizes.
- Ensure validation errors do not expose sensitive information.
- Keep validation behavior consistent with approved specifications.

Do not invent new password rules if the approved authentication specification already defines them.

## 4. Session Security

Inspect and implement the approved session security configuration.

Verify, where applicable:

- Session expiration
- Session invalidation
- Cookie security attributes
- Secure cookie behavior in production
- HttpOnly behavior
- SameSite configuration
- Session handling after logout
- Session handling after role or account changes
- Session integrity
- Server-side session validation

Requirements:

- Do not expose session tokens to client-side JavaScript unnecessarily.
- Do not log session tokens.
- Do not accept arbitrary client-supplied role information as authoritative.
- Follow the Better Auth architecture and approved configuration.
- Avoid implementing custom session logic when the approved library already provides the required behavior.

## 5. Login and Registration Security

Implement or verify approved controls for:

- Invalid login attempts
- Login rate limiting
- Registration rate limiting
- Abuse prevention
- Safe authentication errors
- Duplicate account handling
- Password handling
- Authentication state consistency

Requirements:

- Do not reveal whether a particular account exists through unnecessarily specific authentication errors.
- Do not store plaintext passwords.
- Do not implement custom password hashing if the approved authentication library already handles it.
- Do not bypass Better Auth security mechanisms.
- Do not allow public registration to assign Admin or Teacher roles.
- Preserve the approved registration flow.

## 6. Rate Limiting and Abuse Prevention

If included in the approved chapter scope:

- Implement rate limiting using the approved architecture.
- Apply limits to relevant authentication endpoints.
- Ensure limits are enforced server-side.
- Avoid relying on client-side throttling.
- Follow approved storage and deployment requirements.
- Ensure rate limiting behavior is testable.
- Avoid introducing an unapproved external dependency.

If the approved rate-limiting architecture is unavailable or unclear, document the blocker rather than inventing an infrastructure design.

## 7. Error Handling and Security Logging

Ensure that:

- Authentication errors are handled consistently.
- Sensitive information is not returned in error responses.
- Passwords, tokens, session secrets, and registration codes are not logged.
- Security-relevant events are logged according to approved requirements.
- Logs avoid unnecessary personal information.
- Error responses follow the approved API conventions.

Do not log raw authentication payloads.

## 8. Integration Requirements

Verify compatibility with:

- C02-01 authentication architecture
- C02-02 authentication core setup
- C02-03 login, registration, and session management
- C02-04 RBAC
- C02-05 classroom registration code foundation

Do not break previously approved functionality.

Do not expand the scope into unrelated features or milestones.

## 9. Database and Migration Rules

- Follow the approved Neon PostgreSQL and Drizzle ORM architecture.
- Do not introduce unapproved schema changes.
- Follow the approved migration workflow.
- Do not run production migrations.
- Do not perform destructive database operations.
- If a required schema change is not approved, document the proposal and stop before applying it.

## 10. Implementation Rules

- Use TypeScript strict mode.
- Follow project conventions.
- Reuse approved utilities and libraries.
- Avoid unnecessary abstractions.
- Avoid unrelated refactoring.
- Do not weaken existing security controls.
- Do not fabricate test results.
- Do not mark tasks complete without evidence.

## 11. Build Validation

Run available checks:

- TypeScript checks
- Lint
- Unit tests
- Integration tests
- Authentication tests
- Security-related tests
- Build validation

Record actual results.

Mark tests requiring unavailable infrastructure as `BLOCKED`.

## 12. Documentation Updates

Create or update:

- C02-06 implementation report
- Relevant security documentation
- Authentication configuration documentation
- Testing documentation
- Task and project progress tracking
- Relevant API documentation

Use approved filenames and templates.

## 13. Completion Report

Include:

- Chapter objective
- Scope implemented
- Security controls implemented or verified
- Authentication integration details
- Session security details
- Validation behavior
- Rate-limiting behavior, if applicable
- Files created or modified
- Database changes, if any
- Tests and checks executed
- PASS, FAIL, or BLOCKED results
- Known limitations
- Outstanding issues
- Documentation updated

## 14. Stop Condition

After implementation and documentation updates:

- Summarize the implementation.
- Report blockers and incomplete tasks.
- State whether C02-06 is ready for Test Mode.
- Stop.

Do not begin Test Mode automatically.  
Do not begin M03.  
Wait for explicit human approval.