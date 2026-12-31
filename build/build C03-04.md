```
Act as a Senior Full-Stack Engineer.

TASK:
Implement chapter C03-04 — Teacher Dashboard.

PROJECT:
Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah.

MANDATORY PRECONDITION:
C03-03 Admin Dashboard must have completed:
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
- C03-04 acceptance criteria
- Approved SDD, architecture, and relevant ADRs
- Approved RBAC and authorization matrix
- Approved design system documentation
- C03-01, C03-02, and C03-03 implementation artifacts and approval records
- Existing dashboard, database, API, and testing conventions
- Relevant test plan and security checklist

OBJECTIVE:
Implement the Teacher Dashboard UI and its approved data integrations.

SCOPE:
1. Teacher-only dashboard route and page.
2. Dashboard structure using the approved design system.
3. Summary cards, widgets, and quick links explicitly defined in the approved C03-04 specification.
4. Integration with existing approved APIs, server actions, and database queries where applicable.
5. Loading, error, empty, and success states.
6. Responsive layout for desktop, tablet, and mobile.
7. Accessible navigation, headings, controls, and status information.
8. Reusable dashboard components following project conventions.
9. Server-side authorization for the Teacher role.
10. Documentation and implementation evidence.

DATA AND OWNERSHIP RULES:
- Inspect the actual schema and available API contracts before implementing dashboard metrics.
- Determine the teacher's authorized data scope from the approved authorization matrix.
- Teachers must only access data they are authorized to manage or view.
- Do not expose other teachers' private data or unrelated student records.
- Do not invent metrics, fields, API endpoints, or business rules.
- If required functionality belongs to a future milestone, do not implement it.
- Use placeholders only when explicitly allowed by the approved specification.
- Clearly document unavailable dependencies.

SECURITY REQUIREMENTS:
- Enforce authentication and authorization server-side.
- Do not use client-side role checks as the security boundary.
- Reuse the established authorization utilities.
- Prevent Admin-only and Student-only access patterns from being bypassed.
- Validate data ownership and access scope in server-side queries or actions.
- Avoid exposing sensitive student information.
- Do not weaken existing authentication or RBAC behavior.

IMPLEMENTATION RULES:
- Follow the approved architecture and coding conventions.
- Use the C03-01 design system.
- Use the C03-02 application shell.
- Follow the established dashboard patterns from C03-03 where appropriate.
- Do not redesign shared layouts.
- Do not introduce dependencies without documenting necessity and obtaining approval.
- Do not expand scope into classroom management, assessment management, or other future modules unless explicitly approved.
- Do not modify unrelated modules.
- Do not perform production database migrations.
- Do not claim tests passed unless they were actually executed.

VALIDATION:
Run the checks required by the approved test plan, including:
- TypeScript validation
- Lint
- Relevant unit and integration tests
- Build validation where feasible
- Teacher route and authorization checks
- Data ownership and access-scope checks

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

