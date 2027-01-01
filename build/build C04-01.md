```
Act as a Senior Full-Stack Engineer.

TASK:
Implement chapter C04-01 — Class CRUD.

PROJECT:
Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah.

MANDATORY PRECONDITIONS:
- M03 has a formal COMPLETE closure record.
- M04 implementation plan has formal human approval.
- C04-01 is explicitly authorized to begin.
- All required predecessor chapters and dependencies are formally approved.

If any precondition is missing, stop and report BLOCKED.
Do not infer approval from successful tests or completed implementation.

READ FIRST:
- AGENTS.md
- All approved project documentation relevant to M04
- Approved M04 implementation plan
- C04-01 chapter specification and task breakdown
- C04-01 acceptance criteria
- Approved SDD, architecture, and relevant ADRs
- Database schema and data dictionary
- API specifications
- Authentication and RBAC documentation
- Approved M03 closure record
- M04 plan approval record
- Existing application layout and dashboard implementation
- Relevant test plan and security checklist
- Current task and progress tracking documents

OBJECTIVE:
Implement the approved Class CRUD functionality.

SCOPE:
Implement only the operations and behaviors explicitly approved in C04-01, which may include:

1. Classroom listing.
2. Classroom creation.
3. Classroom detail viewing.
4. Classroom updating.
5. Classroom deletion or archiving only if explicitly approved.
6. Classroom code generation or management only if explicitly approved.
7. Appropriate UI forms and validation.
8. Loading, error, empty, and success states.
9. Responsive and accessible UI.
10. Server-side authorization and data ownership enforcement.
11. Required documentation and implementation evidence.

REQUIREMENTS ANALYSIS:
Before implementation:
- Verify each operation against the approved specification.
- Identify actual database tables and fields.
- Identify existing API routes, server actions, and utilities.
- Confirm classroom ownership rules.
- Confirm the permitted roles and actions.
- Identify any unresolved business rules.

Do not invent requirements.

AUTHORIZATION AND DATA OWNERSHIP:
- Enforce authentication and authorization server-side.
- Reuse approved RBAC utilities.
- Verify classroom ownership before viewing or updating classroom data.
- Prevent unauthorized users from modifying classrooms.
- Do not rely on client-side role checks.
- Prevent IDOR and privilege escalation.
- Ensure Admin and Teacher permissions match the approved authorization matrix.
- Validate all input on the server.
- Do not expose sensitive information.

DATABASE AND API:
- Follow the approved Neon PostgreSQL and Drizzle conventions.
- Use existing schema and utilities where appropriate.
- Implement only approved schema changes.
- Prepare migrations only if required and approved.
- Do not apply migrations to production.
- Do not modify unrelated database tables.
- Do not invent API contracts.

UI REQUIREMENTS:
- Follow the approved C03-01 design system.
- Follow the approved C03-02 application shell.
- Use established dashboard and form patterns.
- Support desktop, tablet, and mobile.
- Provide accessible labels and validation feedback.
- Provide appropriate loading, error, empty, and success states.

IMPLEMENTATION RULES:
- Follow the approved architecture and coding conventions.
- Do not introduce dependencies without approval.
- Do not expand into student enrollment or membership management, which belongs to separately approved scope.
- Do not modify unrelated modules.
- Do not weaken existing authentication or authorization.
- Do not fabricate test results.
- Do not mark the chapter COMPLETE.

VALIDATION:
Run checks required by the approved test plan:
- TypeScript validation
- Lint
- Relevant unit tests
- Relevant integration tests
- Authorization and ownership checks
- Build validation where feasible

DOCUMENTATION:
Update the required documentation and task progress records.

Record:
- Implemented functionality
- Files changed
- Database and API changes
- Validation rules
- Tests executed and actual results
- Known issues
- Deviations from the approved plan

DELIVERABLE:
Provide:
- Implementation summary
- Scope completed
- Files changed
- Database/API impact
- Tests executed and results
- Known limitations
- Documentation updated
- Readiness status

STOP CONDITION:
When implementation is complete, report READY FOR TEST or BLOCKED.

Do not start Test Mode automatically.
Wait for explicit human instruction.
```