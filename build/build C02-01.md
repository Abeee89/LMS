

# BUILD MODE PROMPT — C02-01 Authentication Architecture and Database Compatibility

You are a Senior Technical Lead, Senior Software Architect, Authentication Engineer, and PostgreSQL Database Architect.

Your task is to implement **C02-01 — Authentication Architecture and Database Compatibility** for the AI-Powered Electrical Learning Platform.

## 1. Objective

Establish the approved authentication architecture and ensure compatibility between Better Auth, Drizzle ORM, Neon PostgreSQL, and the existing database schema.

This chapter must prepare the technical foundation for the subsequent authentication implementation chapters.

## 2. Required Context Review

Read and analyze:

- [`AGENTS.md`](http://AGENTS.md)
- All applicable agent instruction files
- Approved SDD
- [`TECH-STACK.md`](http://TECH-STACK.md)
- [`MODULE-MAP.md`](http://MODULE-MAP.md)
- Relevant ADRs
- Approved M01 closure report
- M02 [`IMPLEMENTATION-PLAN.md`](http://IMPLEMENTATION-PLAN.md)
- M02 [`CHAPTER-MAP.md`](http://CHAPTER-MAP.md)
- M02 [`TASK-BREAKDOWN.md`](http://TASK-BREAKDOWN.md)
- M02 [`TEST-PLAN.md`](http://TEST-PLAN.md)
- M02 [`DEPENDENCY-MAP.md`](http://DEPENDENCY-MAP.md)
- M02 [`ACCEPTANCE-CRITERIA.md`](http://ACCEPTANCE-CRITERIA.md)
- M02 [`SECURITY-PLAN.md`](http://SECURITY-PLAN.md)
- M02 [`AUTHENTICATION-FLOW.md`](http://AUTHENTICATION-FLOW.md)
- M02 [`AUTHORIZATION-MATRIX.md`](http://AUTHORIZATION-MATRIX.md)
- Existing Drizzle schema
- Existing migration workflow
- Existing database constraints
- Existing authentication-related documentation
- Current repository structure and dependencies

Inspect the actual codebase before making decisions.

If M01 closure is not approved, or M02 planning documents are incomplete, stop and report the blockers.

## 3. Authentication Architecture

Validate the approved Better Auth architecture.

Evaluate:

- Better Auth and Next.js App Router compatibility
- Better Auth and Drizzle ORM compatibility
- Neon PostgreSQL integration
- Existing user table mapping
- Authentication account table mapping
- Session table mapping
- Verification table mapping
- UUIDv7 compatibility, if required
- Naming conventions
- Database schema ownership
- Authentication module organization

Do not blindly create duplicate authentication tables.

Do not introduce an alternative authentication framework without approval.

## 4. Database Compatibility

Compare the existing database schema with the approved authentication architecture.

Identify:

- Missing authentication fields
- Missing authentication tables
- Incompatible column names
- Incompatible data types
- Incompatible primary keys
- Missing relationships
- Missing indexes
- Conflicting constraints
- Potential duplicate table definitions

If schema adjustments are required:

1. Document the incompatibility.
2. Explain the technical reason.
3. Propose the minimal required change.
4. Identify affected tables and relationships.
5. Create or update an ADR proposal if required.
6. Wait for approval before applying changes to approved schema definitions.

Do not silently modify the approved ERD or Data Dictionary.

## 5. Implementation Scope

Implement only the architecture compatibility components explicitly assigned to C02-01 in the approved M02 plan.

Potential deliverables include:

- Authentication architecture documentation
- Better Auth database mapping
- Authentication module structure
- Compatibility utilities
- Approved configuration foundations
- Required ADR documentation

Do not assume all potential deliverables are required. Follow the approved chapter plan.

## 6. Security Requirements

- Do not expose database credentials.
- Do not expose authentication secrets.
- Do not store plaintext passwords.
- Do not introduce insecure session handling.
- Do not weaken existing database constraints.
- Do not implement client-side-only security controls.
- Do not create unapproved authentication endpoints.
- Do not use real student data.
- Preserve existing security headers and environment validation.

## 7. Out of Scope

Do not implement:

- Login UI
- Registration UI
- Authentication workflows
- Session lifecycle implementation beyond the approved chapter scope
- Role-based access control
- Classroom registration codes
- Student enrollment
- Password reset workflows
- Email verification workflows
- API authorization
- AI Tutor
- Interactive simulations
- M03 features

These belong to subsequent chapters unless the approved M02 plan explicitly assigns a narrowly scoped prerequisite.

## 8. Validation

Execute the approved C02-01 testing requirements.

At minimum, where applicable:

- TypeScript validation
- Architecture consistency checks
- Drizzle schema compatibility checks
- Better Auth adapter compatibility checks
- Existing regression tests
- Configuration validation
- Dependency validation

Do not report unexecuted tests as PASS.

If external credentials or infrastructure are unavailable, mark the relevant tests as BLOCKED.

## 9. Documentation Updates

Create:

[`C02-01-IMPLEMENTATION-REPORT.md`](http://C02-01-IMPLEMENTATION-REPORT.md)

Update:

- Implementation log
- Project progress tracker
- Authentication architecture documentation
- Relevant ADRs, only if approved
- Known issues and blockers

Do not rewrite unrelated documentation.

## 10. Completion Criteria

C02-01 is complete when:

- Authentication architecture is consistent with approved decisions.
- Database compatibility has been verified.
- No unauthorized schema changes exist.
- Required implementation tasks are completed.
- Validation has been executed.
- Documentation has been updated.
- Implementation report is created.

## 11. Final Response

Provide:

1. Implementation summary
2. Files created or modified
3. Authentication architecture findings
4. Database compatibility findings
5. Validation commands executed
6. Test results
7. Documentation updated
8. Known issues and blockers
9. Deviations from approved scope
10. Confirmation that C02-02 has not started

Stop after C02-01 Build Mode.

Wait for explicit approval before Test Mode.

