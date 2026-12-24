# Command: `plan-milestone`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [MILESTONE-ROADMAP.md](../../docs/10-tasks/MILESTONE-ROADMAP.md), [DEVELOPMENT-WORKFLOW.md](../../docs/08-workflow/DEVELOPMENT-WORKFLOW.md)
- **Purpose**: Produce or update an implementation plan package for one milestone.
- **Role**: Planner Agent / Architect Agent
- **Required input**: Explicit milestone ID (`Mxx`), predecessor completion state, relevant approved specs and ADRs.

## Required Reads (minimum)

- `AGENTS.md`
- `docs/10-tasks/MILESTONE-ROADMAP.md`
- Relevant specs for the target milestone
- Previous milestone closure report (if any)
- Existing template: `docs/00-governance/templates/CHAPTER-TASK-TEMPLATE.md`

## Steps

1. Confirm the milestone ID, objective, dependencies, blockers, and out-of-scope boundaries.
2. Break the milestone into small, bounded chapters (`Cxx-01`, `Cxx-02`, ...) with unique tasks and explicit context packs.
3. Create or update `docs/10-tasks/milestones/<Mxx>/` with the approved planning set (`IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `TEST-PLAN.md`, `ACCEPTANCE-CRITERIA.md`, `DEPENDENCY-MAP.md`, `RISKS-AND-BLOCKERS.md`) using existing milestone `M00` as the structure reference.
4. Define verification criteria, required tests, documentation updates, and human approval gates for each chapter.
5. Validate paths, links, and consistency with the SDD and roadmap.
6. Stop for human review and approval before any Build session.

## Guardrails

- Do not implement code, modify database schema, install dependencies, or start the milestone.
- Keep milestones small and sequential; do not bundle multiple milestones in one plan.
- Preserve unresolved blockers and `[REQUIRING SCHOOL VALIDATION]` markers.

## Stop / Approval Gate

Present the milestone plan package and wait for explicit human approval before `plan-chapter` or `build-chapter`.
