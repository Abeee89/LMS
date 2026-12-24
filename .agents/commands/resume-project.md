# Command: `resume-project`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [PROGRESS.md](../../docs/10-tasks/PROGRESS.md), [IMPLEMENTATION-LOG.md](../../docs/10-tasks/IMPLEMENTATION-LOG.md)
- **Purpose**: Recover project state from documentation at the start of a new session without reloading the whole repository.
- **Role**: Planner Agent / Technical Writer
- **Required input**: None beyond repository access; optionally the target milestone/chapter if the user requests continuation.

## Required Reads (minimum)

- `AGENTS.md` and `.agents/workflows/README.md`
- `docs/10-tasks/PROGRESS.md`, `IMPLEMENTATION-LOG.md`, `TASKS.md`, and `BLOCKERS.md`
- Active milestone `IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`
- Latest chapter test/review reports relevant to the current gate
- Git status only if the repository has an initialized `.git` directory

## Steps

1. Read the trackers and active milestone plan; identify completed chapters, current gate, pending tasks, and unresolved blockers.
2. Check the latest test and review reports to confirm the actual state; do not assume work was completed from tracker labels alone.
3. Inspect changed/untracked files if Git is initialized; note user modifications that must be preserved.
4. Summarize: current phase, verified progress, open defects/blockers, next approval gate, and minimal context needed for that gate.
5. Propose the next command (for example `plan-chapter`, `build-chapter`, `test-chapter`, or `validate-milestone`) without executing it unless explicitly requested.
6. Stop and wait for human direction.

## Guardrails

- Do not load unrelated milestones or the entire SDD; reference documents by path.
- Do not modify files, change statuses, or start a new chapter merely from a resume check.
- Report uncertainty when tracker entries conflict with disk state.

## Stop / Approval Gate

Present the state summary and recommended next step; wait for human approval before executing it.
