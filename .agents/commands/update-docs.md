# Command: `update-docs`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [DOCUMENTATION-STANDARDS.md](../../docs/00-governance/DOCUMENTATION-STANDARDS.md), [DEVELOPMENT-WORKFLOW.md](../../docs/08-workflow/DEVELOPMENT-WORKFLOW.md)
- **Purpose**: Synchronize affected documentation with the actual implementation state of one chapter.
- **Role**: Technical Writer
- **Required input**: Explicit milestone/chapter IDs (`Mxx`, `Cxx-yy`), implementation summary, test report, code review report, and changed files.

## Required Reads (minimum)

- `AGENTS.md`
- The chapter's implementation/test/review reports
- Only the specifications and documentation files affected by the chapter

## Steps

1. Identify affected specs: API, database, architecture, workflow diagrams, test documentation, and chapter documentation.
2. Update only affected documentation to match verified implementation; use relative links and English technical prose (Indonesian only for user-facing content).
3. Preserve approved documents unless explicit human approval authorizes the change; record architectural changes in ADR when assigned.
4. Do not mark documentation complete while it is stale or contradicts implementation.
5. List exact files created/modified and any deviations from the approved plan.
6. Stop before `update-progress` / human approval gate unless both are assigned and executed.

## Guardrails

- Do not implement application code or modify architecture decisions silently.
- Do not fabricate verification or overwrite user modifications.
- Keep documentation concise; reference the SDD instead of copying it.

## Stop / Approval Gate

Present the documentation diff summary and wait for correction or approval before advancing.
