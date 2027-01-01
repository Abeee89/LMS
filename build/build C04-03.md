```
Act as a Senior Full-Stack Engineer.

TASK:
Implement chapter C04-03 — Student Management.

PROJECT:
AI-Powered Basic Electrical E-Learning Platform
for Grade X at SMK Nasional Berbah.

OBJECTIVE:
Implement the approved student management functionality
for classroom teachers and administrators.

PRE-IMPLEMENTATION VALIDATION:

Before writing or modifying code, read:

- AGENTS.md
- All approved project documentation.
- AI-AGENT-WORKFLOW.md
- docs/10-tasks/MILESTONE-ROADMAP.md
- Approved M04 implementation plan.
- C04-03 feature specification.
- C04-03 acceptance criteria.
- Approved authentication and RBAC documentation.
- Relevant database schema and data dictionary.
- C04-01 implementation, test, and review artifacts.
- C04-02 implementation, test, review, and approval artifacts.
- M03 formal closure and approval records.

Verify that:
1. M03 has formally achieved COMPLETE status.
2. M04 Plan has received formal approval.
3. C04-02 has received formal Human Approval.
4. C04-03 requirements and acceptance criteria are approved.

If any prerequisite is missing or unresolved:
- Do not start implementation.
- Report BLOCKED.
- Identify the missing evidence.
- Do not assume approval from implementation or test results.

IMPLEMENTATION SCOPE:

Implement only the functionality explicitly defined
in the approved C04-03 specification.

Potential functionality, only when approved:

1. View classroom student list.
2. View relevant student information.
3. View student enrollment or membership status.
4. Manage classroom membership.
5. Remove or deactivate a student's classroom membership.
6. Display appropriate confirmation and feedback for
   approved membership-management actions.

Do not automatically implement all potential functionality.
Verify each feature against the approved specification.

IMPORTANT BUSINESS RULES:

- A teacher may manage only students belonging to
  classrooms that the teacher is authorized to manage.
- An administrator may access management functionality
  only within the approved RBAC permissions.
- Students must not access teacher-only management actions.
- Student identity and permissions must be derived from
  trusted server-side authentication context.
- Never trust client-submitted role, teacher ID, or
  classroom ownership information.
- Prevent IDOR and cross-class data exposure.
- Do not expose unnecessary student personal information.
- Preserve enrollment and classroom data integrity.
- Do not modify student authentication or account data
  unless explicitly included in the approved specification.
- Do not delete student accounts when removing classroom
  membership unless this behavior is explicitly approved.
- Preserve historical data according to approved
  retention and membership rules.

DATABASE AND BACKEND:

- Use the existing Neon PostgreSQL database.
- Use Drizzle ORM.
- Follow the approved schema and database conventions.
- Reuse existing authentication and authorization utilities.
- Use transactions when required for data consistency.
- Apply server-side input validation.
- Avoid unnecessary schema changes.
- Do not run production database migrations.
- Do not introduce new business rules without approval.

FRONTEND:

Implement the approved management interface with:

- Responsive layout.
- Loading states.
- Empty states.
- Error states.
- Success feedback.
- Accessible interactions.
- Confirmation dialogs for destructive actions,
  if those actions are approved.

TESTING PREPARATION:

Add or update automated tests covering:

- Authorized classroom access.
- Teacher classroom ownership.
- Student access restrictions.
- Administrator permissions.
- Membership management rules.
- Cross-class data isolation.
- Invalid and unauthorized identifiers.
- Database integrity.
- Error and empty states.

Run applicable checks:

- TypeScript type checking.
- Lint.
- Relevant unit tests.
- Relevant integration tests.
- Production build, when appropriate.

DOCUMENTATION:

Update relevant documentation and create:

docs/10-tasks/reports/C04-03-BUILD-REPORT.md

The report must contain:

1. Implementation summary.
2. Approved requirements implemented.
3. Files created or modified.
4. Database changes, if any.
5. Authorization and security implementation.
6. Tests added or updated.
7. Commands executed and actual results.
8. Known issues and limitations.
9. Deviations from the approved specification.
10. Final implementation status.

FINAL STATUS:

Return exactly one of:

- READY FOR TEST
- BLOCKED
- INCOMPLETE

Do not claim READY FOR TEST if required checks fail.

IMPORTANT:
Build Mode must not perform the formal Test Mode
or Code Review Mode approval.

Do not start C04-04 or another chapter.
Wait for the next explicit instruction.
```