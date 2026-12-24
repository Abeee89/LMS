# Command: `update-progress`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [PROGRESS.md](../../docs/10-tasks/PROGRESS.md), [TASKS.md](../../docs/10-tasks/TASKS.md), [IMPLEMENTATION-LOG.md](../../docs/10-tasks/IMPLEMENTATION-LOG.md), [BLOCKERS.md](../../docs/10-tasks/BLOCKERS.md)
- **Purpose**: Update project progress and history trackers to reflect verified reality.
- **Role**: Technical Writer
- **Required input**: Explicit milestone/chapter update scope and the latest test/review/documentation evidence.

## Required Reads (minimum)

- `AGENTS.md`
- `docs/10-tasks/PROGRESS.md`, `TASKS.md`, `IMPLEMENTATION-LOG.md`, `BLOCKERS.md`
- Relevant test/review reports that justify status changes

## Steps

1. Compare reported work against executed evidence and current tracker values.
2. Update `PROGRESS.md`, `TASKS.md`, `IMPLEMENTATION-LOG.md`, and blockers only where evidence supports the change.
3. Keep unresolved ADRs, blockers, and `[REQUIRING SCHOOL VALIDATION]` items visible; never clear them without authorization.
4. Ensure the implementation log table remains valid Markdown (no blank line splitting rows).
5. Report exact statuses using `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, or `DEFERRED` where applicable.
6. Stop after the tracker update.

## Guardrails

- Never mark a task or chapter DONE without executed verification and required approval.
- Do not fabricate dates, test results, or file changes.
- Do not start the next chapter or milestone.

## Stop / Approval Gate

Present updated trackers and wait for the next explicit instruction.
