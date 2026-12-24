# Command: `build-chapter`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md), [DEVELOPMENT-WORKFLOW.md](../../docs/08-workflow/DEVELOPMENT-WORKFLOW.md)
- **Purpose**: Implement exactly one approved chapter within its bounded scope.
- **Role**: Builder Agent
- **Required input**: Explicit milestone and chapter IDs (`Mxx`, `Cxx-yy`), the approved chapter plan, assigned task IDs, and minimal required context.

## Required Reads (minimum)

- `AGENTS.md`
- Active milestone `CHAPTER-MAP.md` and `TASK-BREAKDOWN.md`
- Chapter specification / plan and relevant ADRs
- Relevant source files for the assigned chapter only

## Steps

1. Verify the chapter is approved for Build Mode and list its assigned tasks and out-of-scope items.
2. Inspect only the files needed for the chapter (minimum context pack); record any user modifications that must be preserved.
3. Implement the assigned tasks with small, reviewable changes; follow the approved structure, strict TypeScript, schema validation, server-side authorization, and deterministic calculation/scoring invariants.
4. Add or update tests only as required by the approved chapter scope; do not fabricate test results.
5. Run the narrowest applicable checks for the change and report actual status; update documentation only where assigned.
6. Stop after this chapter and submit for `test-chapter`; never implement the next chapter or milestone.

## Guardrails

- Do not implement unrelated features, refactor unrelated code, expose secrets, run destructive commands, migrate production data, or deploy.
- Do not change approved architecture without an approved ADR.
- Stop immediately on ambiguity, conflicting requirements, or if a human approval gate is missing.

## Stop / Approval Gate

End the session after the chapter implementation and report what changed, what was verified, and what remains. Wait for the Test phase.
