# Command: `plan-chapter`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md)
- **Purpose**: Produce or update a bounded implementation plan for one chapter before Build Mode.
- **Role**: Specify Agent / Planner Agent
- **Required input**: Explicit milestone and chapter IDs (`Mxx`, `Cxx-yy`), milestone `CHAPTER-MAP.md` and `TASK-BREAKDOWN.md`.

## Required Reads (minimum)

- `AGENTS.md`
- `docs/10-tasks/milestones/<Mxx>/ IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `ACCEPTANCE-CRITERIA.md`, and `TEST-PLAN.md`
- Relevant specs/ADRs listed for the chapter
- Existing source files only when the chapter modifies them

## Steps

1. Confirm the chapter ID, objective, assigned task IDs, dependencies, and explicit out-of-scope items.
2. Define the minimum file set, data/API contracts, security/RBAC checks, deterministic invariants, and error cases.
3. Define test cases, acceptance criteria, and documentation updates (including `PROGRESS.md` and `IMPLEMENTATION-LOG.md`).
4. Identify risks, ambiguities, and approval gates; stop and report any blocking ambiguity.
5. Write the chapter plan/update only if the chapter scope assigns it.
6. Stop for human review and approval before implementation.

## Guardrails

- Planning mode MUST NOT modify production source code, run migrations, or install dependencies.
- Implement only the assigned chapter/tasks; do not plan or pull in later chapters.
- Do not silently change approved architecture or assessment/simulation determinism rules.

## Stop / Approval Gate

Present the chapter plan and wait for human approval before `build-chapter`.
