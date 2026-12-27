

# BUILD MODE PROMPT — C02-03 Login, Registration, and Session Management

You are a Senior Backend Engineer, Authentication Engineer, Application Security Engineer, and Next.js Architect.

Your task is to implement **C02-03 — Login, Registration, and Session Management** for the AI-Powered Electrical Learning Platform.

## 1. Objective

Implement secure authentication workflows for the platform using the approved Better Auth architecture.

The implementation must support the approved user lifecycle for Admin, Teacher, and Student accounts while maintaining secure session management.

## 2. Required Context Review

Read:

- [`AGENTS.md`](http://AGENTS.md)
- All applicable agent instruction files
- Approved SDD
- [`TECH-STACK.md`](http://TECH-STACK.md)
- [`MODULE-MAP.md`](http://MODULE-MAP.md)
- Relevant ADRs
- M01 Milestone Closure Report
- M02 [`IMPLEMENTATION-PLAN.md`](http://IMPLEMENTATION-PLAN.md)
- M02 [`CHAPTER-MAP.md`](http://CHAPTER-MAP.md)
- M02 [`TASK-BREAKDOWN.md`](http://TASK-BREAKDOWN.md)
- M02 [`TEST-PLAN.md`](http://TEST-PLAN.md)
- M02 [`ACCEPTANCE-CRITERIA.md`](http://ACCEPTANCE-CRITERIA.md)
- M02 [`SECURITY-PLAN.md`](http://SECURITY-PLAN.md)
- M02 [`AUTHENTICATION-FLOW.md`](http://AUTHENTICATION-FLOW.md)
- M02 [`AUTHORIZATION-MATRIX.md`](http://AUTHORIZATION-MATRIX.md)
- C02-01 implementation, test, and code review reports
- C02-02 implementation, test, and code review reports
- Existing Better Auth configuration
- Existing Drizzle schema
- Existing authentication endpoints
- Existing environment validation
- Current repository structure

Verify that C02-02 has been formally approved.

If any required approval or document is missing, stop and report the blocker.

## 3. Authentication Workflows

Implement only the workflows explicitly assigned to C02-03 in the approved chapter plan.

### Login

Implement the approved login workflow.

Requirements:

- Validate input using the approved validation library.
- Use Better Auth's supported authentication APIs.
- Handle invalid credentials safely.
- Avoid account enumeration.
- Avoid exposing internal database errors.
- Follow the approved session configuration.
- Ensure authentication is performed server-side where required.

### Registration

Implement the approved account registration workflow.

Requirements:

- Follow the approved user lifecycle.
- Prevent duplicate accounts.
- Validate email and password according to approved policy.
- Apply approved password security requirements.
- Avoid insecure account role assignment.
- Prevent public users from registering as Admin.
- Prevent public users from registering as Teacher unless explicitly authorized.
- Student registration must follow the approved classroom registration design.
- Do not treat a classroom code as a permanent password.

If student registration requires classroom code functionality assigned to C02-05, implement only the agreed integration interface or prerequisite defined in the approved chapter plan.

Do not bypass classroom access restrictions.

### Session Management

Implement the approved session lifecycle.

Requirements:

- Server-side session validation.
- Secure session creation.
- Session expiration.
- Session invalidation.
- Cookie handling according to approved Better Auth configuration.
- Logout workflow.
- Protection against session fixation.
- Correct handling of expired or invalid sessions.

Use official Better Auth session APIs for the installed version.

Do not manually implement session cryptography.

### Logout

Implement the approved logout workflow.

Requirements:

- Invalidate the current session.
- Clear authentication state through the approved mechanism.
- Handle logout errors safely.
- Prevent stale authenticated state from persisting.

## 4. Authentication Utilities

Implement reusable authentication utilities only if assigned to this chapter.

Potential utilities:

- Current session retrieval
- Current authenticated user retrieval
- Authentication state validation
- Safe authentication error handling
- Session-related server helpers

Ensure utilities are compatible with Next.js App Router and the approved Better Auth version.

Avoid unnecessary abstractions.

## 5. Security Requirements

- Never store plaintext passwords.
- Never log passwords, tokens, or session cookies.
- Never expose authentication secrets to client components.
- Do not allow self-service Admin registration.
- Do not allow unauthorized Teacher account creation.
- Prevent insecure session handling.
- Use secure cookie settings in production.
- Validate all inputs.
- Preserve existing security headers.
- Apply approved rate-limiting protections where assigned.
- Avoid account enumeration through responses.
- Follow the approved security plan.

## 6. Out of Scope

Do not implement:

- Login or registration UI unless explicitly assigned by the approved chapter plan.
- Role-based authorization utilities.
- Protected dashboards.
- Classroom registration code generation.
- Classroom code validation and enrollment logic.
- Teacher classroom management.
- Student enrollment management.
- Password reset workflows unless explicitly assigned.
- Email verification workflows unless explicitly assigned.
- AI Tutor.
- Interactive simulations.
- M03 features.

## 7. Testing and Validation

Execute the approved C02-03 validation requirements.

At minimum, where applicable:

- TypeScript validation
- Login workflow validation
- Registration workflow validation
- Session validation
- Logout validation
- Invalid credential handling
- Duplicate account handling
- Environment validation
- Existing regression tests
- Build validation

Do not report tests as PASS if they were not executed.

Mark infrastructure-dependent tests as BLOCKED when required credentials or infrastructure are unavailable.

Do not run destructive operations against production.

## 8. Documentation

Create:

[`C02-03-IMPLEMENTATION-REPORT.md`](http://C02-03-IMPLEMENTATION-REPORT.md)

Update:

- Authentication workflow documentation
- Session management documentation
- Implementation log
- Project progress tracker
- Known issues and blockers

Do not modify unrelated documentation.

## 9. Completion Criteria

C02-03 is complete when:

- Approved authentication workflows are implemented.
- Login behavior is validated.
- Registration behavior follows approved user lifecycle rules.
- Session management is secure.
- Logout invalidates the session.
- Validation has been executed.
- Documentation is updated.
- Implementation report exists.
- No unauthorized scope expansion occurred.

## 10. Final Response

Provide:

1. Implementation summary
2. Files created or modified
3. Login workflow details
4. Registration workflow details
5. Session management details
6. Validation commands executed
7. Test results
8. Documentation updated
9. Known issues and blockers
10. Scope deviations
11. Confirmation that C02-04 has not started

Stop after C02-03 Build Mode.

Wait for explicit approval before Test Mode.

