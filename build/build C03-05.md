```
Act as a Senior Full-Stack Engineer.

TASK:
Implement chapter C03-05 — Student Dashboard.

PROJECT:
Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah.

MANDATORY PRECONDITION:
C03-04 Teacher Dashboard must have completed:
- Build
- Test
- Code Review
- Formal Human Approval

If the formal approval record is missing, stop and report BLOCKED.
Do not infer approval from successful tests or implementation completion.

READ FIRST:
- AGENTS.md
- All approved project documentation relevant to M03
- Approved M03 implementation plan
- C03 chapter map and task breakdown
- C03-05 acceptance criteria
- Approved SDD, architecture, and relevant ADRs
- Approved RBAC and authorization matrix
- Approved design system documentation
- C03-01 through C03-04 implementation artifacts and approval records
- Existing dashboard, database, API, and testing conventions
- Relevant test plan and security checklist

OBJECTIVE:
Implement the Student Dashboard UI and its approved data integrations.

SCOPE:
1. Student-only dashboard route and page.
2. Dashboard structure using the approved design system.
3. Summary cards, widgets, and quick links explicitly defined in the approved C03-05 specification.
4. Integration with existing approved APIs, server actions, and database queries where applicable.
5. Loading, error, empty, and success states.
6. Responsive layout for desktop, tablet, and mobile.
7. Accessible navigation, headings, controls, and status information.
8. Reusable dashboard components following project conventions.
9. Server-side authorization for the Student role.
10. Documentation and implementation evidence.

DATA AND OWNERSHIP RULES:
- Inspect the actual database schema and available API contracts before implementing metrics.
- Determine the student's authorized data scope from the approved authorization matrix.
- Students must only access their own learning data and explicitly authorized classroom data.
- Do not expose other students' personal information, progress, scores, or private records.
- Do not invent metrics, fields, API endpoints, or business rules.
- Do not implement future modules merely to populate dashboard widgets.
- Use placeholders only when explicitly permitted by the approved specification.
- Clearly document unavailable dependencies.

SECURITY REQUIREMENTS:
- Enforce authentication and authorization server-side.
- Do not use client-side role checks as the security boundary.
- Reuse established authorization utilities.
- Validate student ownership in server-side queries and actions.
- Prevent IDOR and unauthorized cross-student data access.
- Do not expose sensitive assessment results or private learning records to other students.
- Do not weaken existing authentication or RBAC behavior.

IMPLEMENTATION RULES:
- Follow approved architecture and coding conventions.
- Use the C03-01 design system.
- Use the C03-02 application shell.
- Follow established dashboard patterns from C03-03 and C03-04 where appropriate.
- Do not redesign shared layouts.
- Do not introduce dependencies without documenting necessity and obtaining approval.
- Do not expand scope into learning materials, assessments, AI tutor, simulation, or other future modules unless explicitly approved.
- Do not modify unrelated modules.
- Do not perform production database migrations.
- Do not claim tests passed unless they were actually executed.

VALIDATION:
Run checks required by the approved test plan, including:
- TypeScript validation
- Lint
- Relevant unit and integration tests
- Build validation where feasible
- Student route and authorization checks
- Student data ownership and isolation checks

DOCUMENTATION:
Update required documentation and task progress records.
Record:
- Implemented features
- Files changed
- Data sources used
- Tests executed and actual outcomes
- Known limitations
- Deferred dependencies
- Deviations from the approved plan

DELIVERABLE:
Provide a concise implementation summary containing:
- Scope implemented
- Files changed
- Tests executed and results
- Known issues
- Documentation updated
- Readiness status

STOP CONDITION:
When implementation is complete, report READY FOR TEST or BLOCKED.
Do not start Test Mode automatically.
Wait for explicit human instruction.
```