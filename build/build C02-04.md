

# BUILD MODE PROMPT — C02-04 Role-Based Access Control

You are a Senior Software Architect, Backend Security Engineer, Next.js Engineer, and Application Security Specialist.

Your task is to implement **C02-04 — Role-Based Access Control (RBAC)** for the AI-Powered Electrical Learning Platform.

## 1. Objective

Implement a secure, reusable, server-side authorization foundation for the platform.

The authorization system must support the following roles:

- `ADMIN`
- `TEACHER`
- `STUDENT`

The implementation must follow the approved Authorization Matrix, SDD, and security architecture.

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
- M02 [`AUTHORIZATION-MATRIX.md`](http://AUTHORIZATION-MATRIX.md)
- M02 [`AUTHENTICATION-FLOW.md`](http://AUTHENTICATION-FLOW.md)
- C02-01 implementation, test, and code review reports
- C02-02 implementation, test, and code review reports
- C02-03 implementation, test, and code review reports
- Existing Better Auth configuration
- Existing session management implementation
- Existing database schema
- Current Next.js route structure

Verify that C02-03 has been formally approved.

If required documentation or approvals are missing, stop and report the blockers.

## 3. Role Definitions

Implement role definitions according to the approved authorization matrix.

### ADMIN

Admin permissions must follow the approved project authorization matrix.

Potential responsibilities may include:

- Platform administration
- User management
- System configuration
- Curriculum management

Do not assume permissions that are not approved.

### TEACHER

Teacher permissions must follow the approved authorization matrix.

Potential responsibilities may include:

- Classroom management
- Student enrollment management
- Learning material management
- Assessment management
- Student learning progress review

### STUDENT

Student permissions must follow the approved authorization matrix.

Potential responsibilities may include:

- Accessing assigned learning materials
- Participating in assessments
- Accessing permitted learning simulations
- Viewing personal learning progress

Do not grant permissions beyond the approved matrix.

## 4. Server-Side Authorization Utilities

Implement reusable server-side authorization utilities according to the approved architecture.

Potential utilities include:

- Current authenticated user retrieval
- Current session retrieval
- Role validation
- Required-role validation
- Permission validation
- Protected resource access validation
- Unauthorized access handling

Use official Better Auth APIs appropriate to the installed version.

Ensure authorization utilities are compatible with Next.js App Router.

Avoid redundant abstractions.

## 5. Route Protection

Implement the route protection foundations assigned to C02-04.

Requirements:

- Protect restricted routes.
- Validate the authenticated session.
- Validate the user's role.
- Apply authorization on the server.
- Prevent unauthorized role access.
- Follow approved redirect and error handling.
- Avoid infinite redirects.
- Avoid exposing protected information before authorization.

Do not rely exclusively on client-side checks.

If middleware or proxy-level checks are used, ensure sensitive operations still perform authoritative server-side authorization.

## 6. API and Server Action Authorization

Implement authorization foundations for API routes and Server Actions where assigned.

Requirements:

- Validate authentication before protected operations.
- Validate required role or permission.
- Prevent unauthorized resource access.
- Return appropriate HTTP status codes.
- Avoid exposing internal implementation details.
- Validate input using the approved validation library.
- Keep authorization logic reusable and consistent.

Authentication alone must not be treated as sufficient authorization.

## 7. Resource Ownership

Implement resource ownership validation only for resources assigned to C02-04.

Requirements:

- Validate access to user-owned resources.
- Prevent unauthorized cross-user access.
- Follow approved classroom boundaries.
- Do not trust user-supplied ownership identifiers.
- Validate resource access on the server.
- Prevent insecure direct object reference (IDOR) vulnerabilities.

Do not implement complete classroom enrollment logic in this chapter unless explicitly assigned.

## 8. Role Assignment Security

Ensure:

- Public registration cannot assign arbitrary roles.
- Users cannot change their own role through client input.
- Role assignment follows the approved user lifecycle.
- Admin privileges cannot be escalated through request manipulation.
- Teacher privileges cannot be acquired through unauthorized registration.
- Authorization decisions use trusted server-side data.

Do not implement a role management UI unless explicitly assigned.

## 9. Security Requirements

- Server-side authorization is mandatory.
- Do not rely exclusively on client-side role checks.
- Do not trust role values from request bodies, query parameters, or client state.
- Do not expose authorization secrets.
- Prevent role escalation.
- Prevent IDOR vulnerabilities.
- Prevent unauthorized API access.
- Preserve existing security headers.
- Follow the approved security plan.
- Avoid logging sensitive session data.

## 10. Out of Scope

Do not implement:

- Classroom registration code generation
- Classroom code validation
- Student enrollment workflow
- Role management UI
- Dashboard UI
- AI Tutor
- Interactive simulations
- Assessment business logic
- M03 features

These belong to subsequent chapters unless explicitly assigned in the approved M02 plan.

## 11. Validation

Execute the approved C02-04 Test Plan.

At minimum, where applicable:

- Role validation
- Authorization utility validation
- Route protection validation
- API authorization validation
- Server Action authorization validation
- Resource ownership validation
- Unauthorized access validation
- Role escalation validation
- TypeScript validation
- Regression tests
- Build validation

Do not report tests as PASS if they were not executed.

Mark infrastructure-dependent tests as BLOCKED where necessary.

## 12. Documentation

Create:

[`C02-04-IMPLEMENTATION-REPORT.md`](http://C02-04-IMPLEMENTATION-REPORT.md)

Update:

- Authorization documentation
- Role definitions
- Authorization utility documentation
- Implementation log
- Project progress tracker
- Known issues and blockers

Do not modify unrelated documentation.

## 13. Completion Criteria

C02-04 is complete when:

- Approved roles are implemented.
- Authorization utilities are implemented.
- Server-side authorization is enforced.
- Route protection follows the approved architecture.
- API and Server Action authorization is implemented where assigned.
- Role escalation protections are implemented.
- Validation has been executed.
- Documentation is updated.
- Implementation report exists.
- No unauthorized scope expansion occurred.

## 14. Final Response

Provide:

1. Implementation summary
2. Files created or modified
3. Roles and permissions implemented
4. Authorization utilities implemented
5. Route protection details
6. API and Server Action protection details
7. Validation commands executed
8. Test results
9. Documentation updated
10. Known issues and blockers
11. Scope deviations
12. Confirmation that C02-05 has not started

Stop after C02-04 Build Mode.

Wait for explicit approval before Test Mode.

