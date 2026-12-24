# Command: `review-code`

- **References**: [AGENTS.md](../../AGENTS.md), [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md), [SDD.md](../../docs/02-architecture/SDD.md), [SECURITY-CHECKLIST.md](../../docs/11-quality/SECURITY-CHECKLIST.md)
- **Purpose**: Review one chapter for architecture compliance, correctness, security, tests, and documentation consistency.
- **Role**: Reviewer Agent
- **Required input**: Explicit milestone/chapter IDs (`Mxx`, `Cxx-yy`), implementation changes, and test report.

## Required Reads (minimum)

- `AGENTS.md`
- Relevant SDD/module/API/security specs and ADRs
- Chapter acceptance criteria, test report, and changed files only

## Steps

1. Confirm the review target and approved chapter scope; flag any unrelated or unauthorized changes.
2. Check architecture compliance, code quality, strict typing, error handling, server-side RBAC, ownership isolation, database consistency, and deterministic scoring/simulation invariants.
3. Check test coverage, actual test evidence, documentation consistency, and security risks.
4. Record findings with ID, severity, affected file, description, risk, and recommended fix; issue a recommendation (`APPROVE`, `REQUEST CHANGES`, or `BLOCKED`).
5. Create or update the assigned review report when assigned; do not merge or deploy.
6. Stop and present findings and next action.

## Guardrails

- Do not silently edit implementation files while acting as Reviewer; route changes back to Build Mode.
- Do not approve without actual test evidence or with unresolved high/critical findings.
- Do not override approved architecture or human decisions.

## Stop / Approval Gate

Changes requested returns to `build-chapter`; approval advances to `update-docs`. Stop before the next chapter.
