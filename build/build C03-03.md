```
Act as a Senior Full-Stack Engineer.

TASK:
Implement chapter C03-03 — Admin Dashboard.

PROJECT:
Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah.

MANDATORY PRECONDITION:
C03-02 Application Layout must have completed:
- Build
- Test
- Code Review
- Formal Human Approval

If the approval record is missing, stop and report BLOCKED.
Do not assume approval from successful tests alone.

READ FIRST:
- AGENTS.md
- All approved project documentation relevant to M03
- Approved M03 implementation plan
- C03 chapter map and task breakdown
- C03-03 acceptance criteria
- Approved SDD, architecture, and relevant ADRs
- Approved RBAC and authorization matrix
- Approved design system documentation
- C03-01 and C03-02 implementation artifacts and approval records
- Existing dashboard, database, API, and testing conventions
- Relevant test plan and security checklist

OBJECTIVE:
Implement the Admin Dashboard UI and its approved data integration.

SCOPE:
1. Admin-only dashboard route and page.
2. Dashboard page structure using the approved design system.
3. Overview cards, metrics, widgets, and quick links explicitly defined in the approved C03-03 specification.
4. Integration with existing approved APIs, server actions, and database queries where applicable.
5. Loading, error, empty, and success states.
6. Responsive behavior for desktop, tablet, and mobile.
7. Accessible navigation, headings, controls, and status information.
8. Reusable dashboard components following existing project conventions.
9. Server-side authorization for the Admin role.
10. Documentation and implementation evidence.

DATA INTEGRATION RULES:
- Inspect the actual database schema and available API contracts before implementing metrics.
- Do not invent metrics, database fields, API endpoints, or business rules.
- Do not expose passwords, secrets, private user data, or unnecessary personal information.
- Use server-side data access patterns approved by the project.
- If a required data source belongs to a future milestone, do not implement that future feature.
- Use a placeholder only if the approved specification explicitly permits it.
- Clearly report unavailable dependencies.

SECURITY REQUIREMENTS:
- Authentication and authorization must be enforced server-side.
- Do not rely on client-side role checks as the security boundary.
- Reuse the established authorization utilities.
- Prevent Teacher and Student users from accessing Admin Dashboard data.
- Avoid over-fetching sensitive records.
- Do not weaken existing authentication or RBAC behavior.

IMPLEMENTATION RULES:
- Follow the approved architecture and coding conventions.
- Use the existing design system from C03-01.
- Use the application shell from C03-02.
- Do not redesign the shared layout.
- Do not introduce a new dependency without documenting its necessity and obtaining approval.
- Do not expand the scope into user management, classroom management, or other future chapters unless explicitly approved.
- Do not modify unrelated modules.
- Do not perform production database migrations.
- Do not claim tests passed unless they were actually executed.

VALIDATION:
Run the checks required by the approved project test plan, including:
- TypeScript validation
- Lint
- Relevant unit and integration tests
- Build validation where feasible
- Admin route and authorization checks

DOCUMENTATION:
Update the required project documentation and task progress records.
Record:
- Implemented features
- Files changed
- Data sources used
- Tests executed and their actual outcomes
- Known limitations
- Deferred dependencies
- Any deviation from the approved plan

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