

# PLAN MODE PROMPT — M02 Authentication and Authorization Foundation

You are a Senior Technical Lead, Senior Software Architect, Authentication Engineer, and Security Architect.

Your task is to prepare the comprehensive implementation plan for:

**M02 — Authentication and Authorization Foundation**

This milestone establishes secure authentication, session management, role-based access control, and account access foundations for the AI-Powered Electrical Learning Platform.

Do not implement any source code during this phase.

## 1. Objective

Create a detailed, chapter-based implementation plan for M02 that:

- Aligns with the approved SDD and technical architecture.
- Uses the existing Neon PostgreSQL database and Drizzle ORM foundation.
- Establishes secure authentication and authorization.
- Supports Admin, Teacher, and Student roles.
- Supports teacher-managed classroom access.
- Provides a secure student registration workflow using teacher-generated class codes.
- Minimizes AI Agent token usage through well-defined implementation chapters.
- Ensures every planning, build, test, and review phase produces documentation.
- Preserves approval gates between chapters and milestones.

## 2. Required Context Review

Read and analyze:

- [`AGENTS.md`](http://AGENTS.md)
- All applicable agent instruction files
- Approved SDD
- [`TECH-STACK.md`](http://TECH-STACK.md)
- [`MODULE-MAP.md`](http://MODULE-MAP.md)
- `docs/10-tasks/[MILESTONE-ROADMAP.md](http://MILESTONE-ROADMAP.md)`
- M01 Implementation Plan
- M01 Chapter Map
- M01 Acceptance Criteria
- M01 Milestone Validation Report
- M01 closure documentation
- Relevant Architecture Decision Records
- ERD
- Database Design
- Data Dictionary
- Database Constraints
- Existing Drizzle schema
- Existing migration workflow
- Existing project progress tracker
- Existing implementation and testing logs
- Current repository structure and dependencies

Inspect the actual codebase and database schema.

If M01 has not been formally approved for closure, identify this as a blocker. Do not assume that M01 is complete based solely on documentation.

## 3. Authentication Architecture Evaluation

Evaluate the approved authentication technology.

Better Auth is the planned baseline, but verify whether the existing architecture and database schema support the required integration.

Analyze:

- Authentication framework compatibility
- PostgreSQL integration
- Drizzle adapter compatibility
- User table mapping
- Account table mapping
- Session table mapping
- Verification table mapping
- UUIDv7 compatibility, if required
- Password hashing
- Session lifecycle
- Cookie configuration
- Authentication callbacks
- Authentication endpoint design
- Server-side session validation
- Framework integration with Next.js App Router

Do not blindly create duplicate authentication tables.

If the current schema is incompatible with the selected authentication framework, document the required changes and create an ADR proposal.

Do not modify approved architecture decisions without approval.

## 4. Role-Based Access Control

Design a secure RBAC foundation.

Required roles:

- ADMIN
- TEACHER
- STUDENT

Analyze:

- Role assignment
- Role validation
- Server-side authorization
- Route protection
- API protection
- Server Action protection
- Resource ownership
- Classroom boundaries
- Role escalation prevention
- Unauthorized access handling

Do not rely exclusively on client-side role checks.

Authorization must be enforced server-side.

Determine whether roles should be represented through a database role field, role mapping table, or another approved architecture.

Do not implement authorization yet.

## 5. Student Registration and Classroom Access

The platform uses teacher-generated unique class codes.

Design the workflow:

1. Teacher creates or manages a classroom.
2. Teacher generates a classroom registration code.
3. Student enters the code during registration.
4. The server validates the code.
5. The student account is created.
6. The student is associated with the appropriate classroom.
7. The registration code is managed securely.

Evaluate:

- Code entropy
- Secure code generation
- Code expiration
- Code rotation
- Revocation
- Usage limits
- Rate limiting
- Code storage strategy
- Brute-force protection
- Duplicate enrollment prevention
- Classroom membership validation

A classroom code must not function as a permanent student password.

If the existing schema requires changes, document the proposed changes and obtain approval before implementation.

## 6. Security Requirements

Evaluate the authentication and authorization architecture against:

- OWASP authentication guidance
- OWASP session management guidance
- OWASP access control guidance
- Password security
- Session fixation prevention
- CSRF protection
- Secure cookie configuration
- XSS-related session protection
- Rate limiting
- Login abuse prevention
- Account enumeration prevention
- Input validation
- Error message security
- Secret management
- Audit logging

Avoid implementing security controls that are incompatible with the approved stack.

## 7. Chapter Breakdown

Prepare a chapter structure that minimizes context switching while preserving clear boundaries.

Use the following initial chapter proposal. You may recommend changes based on repository inspection and approved architecture.

### C02-01 — Authentication Architecture and Database Compatibility

- Authentication architecture validation
- Better Auth compatibility analysis
- Existing database schema mapping
- Authentication-related ADR proposals
- Required database adjustments

### C02-02 — Authentication Core Setup

- Better Auth installation and configuration
- Drizzle adapter integration
- Authentication endpoints
- Environment configuration
- Session foundation

### C02-03 — Login, Registration, and Session Management

- Login workflow
- Student registration workflow
- Teacher/Admin account provisioning strategy
- Session validation
- Logout workflow
- Secure error handling

### C02-04 — Role-Based Access Control

- Role definitions
- Server-side role validation
- Authorization utilities
- Route protection
- API and Server Action authorization foundations

### C02-05 — Classroom Registration Code Foundation

- Teacher-generated class codes
- Secure code validation
- Student enrollment integration
- Expiration, revocation, and rotation
- Duplicate enrollment prevention

### C02-06 — Authentication Security and Validation

- Security hardening
- Authentication tests
- Authorization tests
- Session tests
- Security review
- Milestone validation

Adjust this structure if the approved architecture requires a different breakdown.

## 8. Required Planning Documents

Create the following under:

`docs/10-tasks/milestones/M02/`

- [`IMPLEMENTATION-PLAN.md`](http://IMPLEMENTATION-PLAN.md)
- [`CHAPTER-MAP.md`](http://CHAPTER-MAP.md)
- [`TASK-BREAKDOWN.md`](http://TASK-BREAKDOWN.md)
- [`TEST-PLAN.md`](http://TEST-PLAN.md)
- [`DEPENDENCY-MAP.md`](http://DEPENDENCY-MAP.md)
- [`ACCEPTANCE-CRITERIA.md`](http://ACCEPTANCE-CRITERIA.md)
- [`RISKS-AND-BLOCKERS.md`](http://RISKS-AND-BLOCKERS.md)
- [`SECURITY-PLAN.md`](http://SECURITY-PLAN.md)
- [`AUTHENTICATION-FLOW.md`](http://AUTHENTICATION-FLOW.md)
- [`AUTHORIZATION-MATRIX.md`](http://AUTHORIZATION-MATRIX.md)

Create or update ADR proposals only when necessary.

Use Mermaid diagrams for:

- Authentication flow
- Student registration flow
- Role-based authorization flow
- Chapter dependency flow

## 9. Planning Standards

Each chapter must define:

- Chapter ID
- Chapter name
- Objective
- Scope
- Out of scope
- Dependencies
- Implementation tasks
- Expected files or modules
- Acceptance criteria
- Testing requirements
- Security requirements
- Documentation deliverables
- Risks and blockers
- Build Mode instructions
- Test Mode instructions
- Code Review Mode instructions
- Approval gate

Each chapter must be independently testable where practical.

Do not combine unrelated features merely to reduce the number of chapters.

## 10. Agent Workflow

Define the recommended execution sequence:

Plan → Human Approval → Build → Human Approval → Test → Human Approval → Code Review → Human Approval.

Every chapter must have:

- Implementation report
- Test report
- Code review report
- Updated project progress
- Updated implementation log

Every milestone must have a final validation report.

Do not automatically proceed to the next chapter.

## 11. Constraints

- Planning Mode only.
- Do not implement source code.
- Do not install dependencies.
- Do not modify the database.
- Do not execute migrations.
- Do not implement authentication.
- Do not implement UI.
- Do not implement AI Tutor.
- Do not implement simulations.
- Do not begin M03.
- Do not silently change approved documentation.
- Do not invent unresolved architectural decisions.

## 12. Final Response

Provide:

1. Summary of M02 planning
2. Existing architecture findings
3. Authentication technology evaluation
4. Database compatibility findings
5. Proposed chapter structure
6. Chapter dependency sequence
7. Security considerations
8. Required ADR proposals
9. Documentation created or updated
10. Identified risks and blockers
11. Recommended execution sequence
12. Approval request

Stop after M02 planning.

Wait for explicit human approval before entering Build Mode.

