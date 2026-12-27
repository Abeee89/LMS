# BUILD PROMPT — C02-05 Classroom Registration Code Foundation

You are a Senior Full-Stack Engineer, Authentication Engineer, and Application Security Engineer.

Implement **C02-05 — Classroom Registration Code Foundation** for the AI-Powered Electrical Learning Platform.

## 1. Required Context

Before implementation, read and understand:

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
- Authentication and authorization flow documentation
- C02-01 implementation, test, and code review reports
- C02-02 implementation, test, and code review reports
- C02-03 implementation, test, and code review reports
- C02-04 implementation, test, and code review reports
- Current database schema and migration workflow
- Current authentication and RBAC implementation
- Project progress and task tracking documents

Confirm that the previous chapter has received the required formal approval.

If required approvals, architecture decisions, or specifications are missing or contradictory, stop and report the blockers before implementation.

## 2. Objective

Implement the secure foundation for classroom registration codes.

The authorized scope may include:

- Teacher-authorized registration code generation
- Registration code validation
- Code expiration
- Code revocation
- Code rotation or regeneration
- Usage restrictions
- Student enrollment integration
- Duplicate enrollment prevention
- Secure database persistence
- Relevant UI, API, Server Actions, and services specified in the approved chapter plan

Follow the approved specification. Do not independently expand the chapter scope.

## 3. Classroom Registration Code Security

Implement the following requirements according to the approved architecture:

### Code Generation

- Generate codes using cryptographically secure server-side randomness.
- Do not use predictable values, timestamps, sequential identifiers, or `Math.random()` for security-sensitive code generation.
- Ensure generated codes meet the approved format and entropy requirements.
- Avoid accidental code collisions.
- Do not expose code-generation internals to unauthorized users.

### Code Storage and Exposure

- Follow the approved storage strategy.
- If the approved design requires hashed codes, store only the hash and validate against it.
- Never write plaintext registration codes to application logs.
- Avoid exposing codes through error messages, debug output, or unauthorized API responses.
- Return or display the plaintext code only through the authorized workflow defined in the approved design.

### Expiration, Revocation, and Usage Restrictions

- Enforce expiration server-side.
- Enforce revocation server-side.
- Enforce usage limits if included in the approved specification.
- Validate code status before enrollment.
- Handle code rotation and invalidation according to the approved requirements.
- Do not rely on UI state to enforce code validity.

## 4. Authorization Requirements

Integrate with the existing C02-04 RBAC implementation.

- Only authenticated and authorized Teachers may manage registration codes for their own classrooms.
- Enforce classroom ownership and access permissions server-side.
- Prevent Teachers from managing registration codes belonging to other Teachers.
- Students must not be able to create, modify, revoke, or rotate classroom registration codes.
- Public registration must never allow arbitrary assignment of Admin or Teacher roles.
- A classroom registration code must not function as a permanent password or substitute for authentication.
- The student's authenticated identity must be separately verified.
- Never trust a classroom ID submitted by the client without server-side authorization and validation.

## 5. Student Enrollment Integration

If enrollment integration is included in the approved chapter scope:

- Validate the registration code before enrollment.
- Verify that the code is valid, active, and not expired or revoked.
- Enforce usage restrictions.
- Prevent duplicate enrollment into the same classroom.
- Apply enrollment changes using appropriate transaction or atomicity mechanisms.
- Handle concurrent enrollment attempts safely.
- Ensure the enrollment operation cannot be used to change a student's role.
- Follow the approved enrollment and classroom relationship schema.

Do not invent enrollment rules that are not defined in approved documentation.

## 6. Database and Migration Rules

- Follow the approved Neon PostgreSQL and Drizzle ORM architecture.
- Reuse existing schema structures when appropriate.
- Do not introduce unapproved tables, columns, indexes, or constraints.
- If a schema change is required but not approved, document the proposed change and stop before applying it.
- Follow the approved migration workflow.
- Do not run production migrations or destructive database operations.
- Use isolated development or test databases.

## 7. Implementation Rules

- Use TypeScript strict mode.
- Follow existing project conventions.
- Reuse approved authentication, authorization, validation, and error-handling utilities.
- Use Zod or the project's approved validation approach.
- Keep security-sensitive operations on the server.
- Avoid unnecessary abstractions.
- Avoid unrelated refactoring.
- Do not modify unrelated milestone chapters.
- Do not fabricate test results.
- Do not mark tasks complete without evidence.

## 8. Testing During Build

Run the relevant checks available in the project:

- TypeScript checks
- Lint
- Unit tests
- Relevant integration tests
- Database schema validation
- Build checks

Record actual results. If a test cannot be run due to missing credentials, environment configuration, or infrastructure, mark it as `BLOCKED` and explain why.

## 9. Documentation Updates

Create or update the required chapter artifacts, following the approved documentation structure:

- C02-05 implementation report
- Relevant task and progress tracking
- Relevant API or service documentation
- Relevant security documentation
- Relevant database documentation, if applicable
- Build validation evidence

Use the approved filenames and templates when they exist.

## 10. Completion Report

The implementation report must include:

- Chapter objective
- Scope implemented
- Architecture and design decisions used
- Files created or modified
- Database changes, if any
- Registration code lifecycle behavior
- Authorization enforcement
- Student enrollment behavior, if applicable
- Tests and checks executed
- Results: PASS, FAIL, or BLOCKED
- Known limitations
- Documentation updated
- Outstanding issues

## 11. Stop Condition

After completing the implementation and updating documentation:

- Summarize the implementation.
- Report any blockers or incomplete tasks.
- State whether C02-05 is ready for Test Mode.
- Stop.

Do not begin Test Mode automatically.  
Do not begin C02-06.  
Wait for explicit human approval.