# Command: `plan-phase`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [MILESTONE-ROADMAP.md](../../docs/10-tasks/MILESTONE-ROADMAP.md), [DEVELOPMENT-WORKFLOW.md](../../docs/08-workflow/DEVELOPMENT-WORKFLOW.md)
- **Purpose**: Plan a phase or grouped stage scope before milestone/chapter implementation.
- **Role**: Planner Agent / Architect Agent
- **Required input**: Explicit phase or stage range, linked discovery/architecture docs, and dependencies.

## Required Reads (minimum)

- `AGENTS.md`
- `docs/10-tasks/MILESTONE-ROADMAP.md`
- Relevant documents from `docs/01-discovery/` through `docs/12-deployment/`
- Active blockers in `docs/00-governance/BLOCKERS.md`

## Steps

1. Confirm the phase/stage scope, inputs, dependencies, and out-of-scope boundaries.
2. Identify risks, unresolved decisions, school validation markers, and required ADRs.
3. Produce or update the assigned planning/specification documents only; reuse existing templates under `docs/00-governance/templates/` and `docs/09-specifications/`.
4. Define acceptance criteria, test approach, and documentation changes for each bounded deliverable.
5. Validate internal links and consistency with approved architecture.
6. Stop for human review and approval before any Build work begins.

## Guardrails

- Planning mode MUST NOT implement application features, modify source code, install dependencies, or run migrations.
- Do not overwrite approved specs or invent school curriculum references.
- Do not start another milestone automatically.

## Stop / Approval Gate

Present the plan and wait for human approval before `plan-milestone`, `plan-chapter`, or `build-chapter`.
