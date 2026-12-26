

# BUILD MODE PROMPT — C02-02 Authentication Core Setup

You are a Senior Backend Engineer, Authentication Engineer, and Next.js Architect.

Your task is to implement **C02-02 — Authentication Core Setup** for the AI-Powered Electrical Learning Platform.

## 1. Objective

Implement the core authentication infrastructure using the approved Better Auth architecture, Drizzle ORM, Neon PostgreSQL, and Next.js App Router.

The implementation must establish a secure, maintainable, and testable authentication foundation.

## 2. Required Context Review

Read:

- [`AGENTS.md`](http://AGENTS.md)
- All applicable agent instruction files
- Approved SDD
- [`TECH-STACK.md`](http://TECH-STACK.md)
- [`MODULE-MAP.md`](http://MODULE-MAP.md)
- Relevant ADRs
- M01 closure report
- M02 [`IMPLEMENTATION-PLAN.md`](http://IMPLEMENTATION-PLAN.md)
- M02 [`CHAPTER-MAP.md`](http://CHAPTER-MAP.md)
- M02 [`TASK-BREAKDOWN.md`](http://TASK-BREAKDOWN.md)
- M02 [`TEST-PLAN.md`](http://TEST-PLAN.md)
- M02 [`ACCEPTANCE-CRITERIA.md`](http://ACCEPTANCE-CRITERIA.md)
- M02 [`SECURITY-PLAN.md`](http://SECURITY-PLAN.md)
- M02 [`AUTHENTICATION-FLOW.md`](http://AUTHENTICATION-FLOW.md)
- M02 [`AUTHORIZATION-MATRIX.md`](http://AUTHORIZATION-MATRIX.md)
- C02-01 implementation report
- C02-01 test report
- C02-01 code review report
- Existing Drizzle schema
- Existing database configuration
- Existing environment validation
- Current dependencies and repository structure

Verify that C02-01 has been formally approved.

If required approvals or documentation are missing, stop and report the blockers.

## 3. Better Auth Core Setup

Implement the approved Better Auth configuration.

Requirements:

- Use the approved Better Auth version.
- Use the approved Drizzle adapter.
- Use Neon PostgreSQL.
- Follow the approved authentication module structure.
- Configure the authentication server.
- Configure the Next.js App Router integration.
- Implement the approved authentication endpoint handler.
- Configure the required database mappings.
- Follow the approved user and session schema.
- Maintain strict TypeScript compatibility.

Use the official Better Auth APIs appropriate to the installed version.

Do not use outdated APIs or undocumented configuration options.

## 4. Environment Configuration

Integrate authentication environment variables with the existing environment validation system.

Use the exact variable names approved in the project documentation.

Potential variables may include:

- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `DATABASE_URL`

Requirements:

- Authentication secrets must remain server-side.
- Never expose secrets through `NEXT_PUBLIC_` variables.
- Never hardcode secrets.
- Never commit `.env` files.
- Validate required environment variables.
- Provide safe example placeholders in `.env.example`.
- Document local setup requirements.
- Ensure production secrets are not logged.

Do not generate or expose actual secret values in source code.

## 5. Database Integration

Ensure Better Auth is correctly connected to the existing Drizzle schema.

Requirements:

- Use the approved schema mapping.
- Avoid duplicate authentication tables.
- Preserve existing database constraints.
- Ensure session storage follows the approved architecture.
- Ensure the adapter is configured correctly.
- Maintain server-side database access.

Do not modify the approved ERD or Data Dictionary without authorization.

If database migration changes are required:

1. Document the requirement.
2. Identify affected tables.
3. Explain the reason.
4. Create an ADR proposal if needed.
5. Stop and request approval before modifying approved schema definitions or executing migrations.

## 6. Authentication Endpoint

Implement the approved authentication endpoint foundation.

Requirements:

- Follow Next.js App Router conventions.
- Use the correct Better Auth handler integration.
- Ensure request handling is server-side.
- Preserve existing middleware and security headers.
- Avoid duplicate authentication handlers.
- Ensure errors do not expose internal secrets or database details.

## 7. Configuration Quality

Ensure:

- Authentication configuration is centralized.
- Database configuration is reused where appropriate.
- No redundant connection pools are created.
- No unnecessary dependencies are installed.
- Existing package versions are not upgraded without justification.
- Configuration is compatible with the existing project structure.

## 8. Out of Scope

Do not implement:

- Login UI
- Registration UI
- Password reset UI
- Email verification workflows
- Role-based access control
- Admin, Teacher, or Student authorization utilities
- Classroom registration codes
- Student enrollment
- Dashboard pages
- AI Tutor
- Interactive simulations
- M03 features

Do not implement authentication workflows beyond the core infrastructure explicitly assigned to C02-02.

## 9. Validation

Execute the approved C02-02 Test Plan.

At minimum, where applicable:

- TypeScript validation
- Better Auth configuration validation
- Drizzle adapter validation
- Authentication endpoint validation
- Environment validation
- Existing regression tests
- Build validation

If database credentials or external infrastructure are unavailable, mark the corresponding tests as BLOCKED.

Do not claim tests passed if they were not executed.

## 10. Documentation

Create:

[`C02-02-IMPLEMENTATION-REPORT.md`](http://C02-02-IMPLEMENTATION-REPORT.md)

Update:

- Authentication setup documentation
- Environment setup documentation
- Implementation log
- Project progress tracker
- Known issues and blockers

Do not modify unrelated documentation.

## 11. Completion Criteria

C02-02 is complete when:

- Better Auth core configuration is implemented.
- Drizzle integration is correct.
- Authentication endpoint foundation is implemented.
- Environment configuration is secure.
- Validation has been executed.
- Documentation is updated.
- Implementation report exists.
- No unauthorized scope expansion occurred.

## 12. Final Response

Provide:

1. Implementation summary
2. Files created or modified
3. Dependencies installed or changed
4. Authentication configuration details
5. Database integration details
6. Validation commands executed
7. Test results
8. Documentation updated
9. Known issues and blockers
10. Scope deviations
11. Confirmation that C02-03 has not started

Stop after C02-02 Build Mode.

Wait for explicit approval before Test Mode.

