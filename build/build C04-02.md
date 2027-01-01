```
Act as a Senior Full-Stack Engineer.

TASK:
Implement chapter C04-02 — Student Enrollment.

PROJECT:
Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah.

MANDATORY PRECONDITIONS:
- M03 has a formal COMPLETE closure record.
- M04 implementation plan has formal human approval.
- C04-01 Class CRUD has completed Build, Test, Code Review, and formal Human Approval.
- C04-02 is explicitly authorized to begin.

If any precondition is missing, stop and report BLOCKED.
Do not infer approval from successful tests or completed implementation.

READ FIRST:
- AGENTS.md
- All approved project documentation relevant to M04
- Approved M04 implementation plan
- C04-02 chapter specification and task breakdown
- C04-02 acceptance criteria
- Approved SDD, architecture, and relevant ADRs
- Database schema and data dictionary
- API specifications
- Authentication and RBAC documentation
- Classroom ownership and enrollment business rules
- C04-01 implementation artifacts and formal approval record
- Existing application layout and dashboard implementation
- Relevant test plan and security checklist
- Current task and progress tracking documents

OBJECTIVE:
Implement the approved Student Enrollment functionality.

SCOPE:
Implement only the enrollment operations and behaviors explicitly approved in C04-02, which may include:

1. Student enrollment using a teacher-managed classroom code.
2. Classroom code validation.
3. Enrollment eligibility validation.
4. Duplicate enrollment prevention.
5. Enrollment persistence.
6. Enrollment status handling, if approved.
7. Classroom membership visibility for authorized users.
8. Appropriate student-facing enrollment UI.
9. Loading, error, empty, and success states.
10. Server-side authorization and validation.
11. Documentation and implementation evidence.

Do not assume that all listed capabilities are approved. Verify each against the actual C04-02 specification.

ENROLLMENT BUSINESS RULES:
Before implementation, verify the approved rules for:
- Who can generate and manage classroom codes.
- Whether codes expire.
- Whether codes can be revoked or regenerated.
- Whether a class has an enrollment capacity.
- Whether a student can join multiple classes.
- Whether a student can rejoin after leaving.
- Whether enrollment requires teacher approval.
- How duplicate enrollment is handled.
- What happens when a class is archived or inactive.

Do not invent missing business rules.
Record unresolved decisions and stop affected implementation when necessary.

CLASSROOM CODE SECURITY:
- Validate codes server-side.
- Do not trust client-provided classroom IDs or ownership claims.
- Prevent unauthorized classroom enumeration.
- Avoid exposing whether arbitrary classroom codes exist through distinguishable error behavior where appropriate.
- Apply rate limiting or abuse prevention only according to approved architecture and security requirements.
- Never expose secret or sensitive code-management data.
- Use secure code generation only if code generation is explicitly part of the approved scope.
- Do not store plaintext secrets if the approved design requires hashed storage.

AUTHENTICATION AND AUTHORIZATION:
- Only authenticated Student users may perform student enrollment operations.
- Enforce role checks server-side.
- Verify classroom eligibility and status on the server.
- Prevent Admin or Teacher role misuse of student-only enrollment operations.
- Follow the approved authorization matrix.
- Do not rely on client-side role checks.

DATABASE AND DATA INTEGRITY:
- Follow approved Neon PostgreSQL and Drizzle conventions.
- Use the approved classroom and membership schema.
- Prevent duplicate memberships through appropriate database constraints and transactional logic.
- Handle concurrent enrollment attempts safely.
- Maintain referential integrity.
- Use transactions where necessary.
- Do not perform production database migrations.
- Prepare migration changes only when required and approved.
- Do not modify unrelated tables.

UI REQUIREMENTS:
- Follow the approved C03-01 design system.
- Follow the approved C03-02 application shell.
- Use established form and validation patterns.
- Provide clear enrollment success and failure feedback.
- Support desktop, tablet, and mobile.
- Provide accessible labels and validation messages.
- Do not expose sensitive information in UI errors.

IMPLEMENTATION RULES:
- Follow approved architecture and coding conventions.
- Do not introduce dependencies without approval.
- Do not expand into full student management, assessment management, or other future modules.
- Do not modify unrelated modules.
- Do not weaken authentication or authorization.
- Do not fabricate tests or implementation evidence.
- Do not mark the chapter COMPLETE.

VALIDATION:
Run checks required by the approved test plan:
- TypeScript validation
- Lint
- Relevant unit tests
- Relevant integration tests
- Enrollment validation tests
- Duplicate enrollment tests
- Authorization and data ownership tests
- Concurrency and transaction tests where applicable
- Build validation where feasible

DOCUMENTATION:
Update required documentation and task progress records.

Record:
- Implemented enrollment functionality
- Files changed
- Database and API changes
- Business rules implemented
- Validation rules
- Security controls
- Tests executed and actual outcomes
- Known issues
- Deviations from the approved plan

DELIVERABLE:
Provide:
- Implementation summary
- Scope completed
- Files changed
- Database/API impact
- Business rules implemented
- Security controls
- Tests executed and results
- Known limitations
- Documentation updated
- Readiness status

STOP CONDITION:
When implementation is complete, report READY FOR TEST or BLOCKED.

Do not start Test Mode automatically.
Wait for explicit human instruction.
```