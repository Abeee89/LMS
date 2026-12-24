# `.agents/` Directory

Tool-agnostic operational assets for AI agents working on the **AI-Powered Electrical Learning Platform**.

[AGENTS.md](../AGENTS.md) at the repository root is the primary project instruction file. Files in this directory reference `AGENTS.md` and approved documentation under `docs/`; they never override approved architecture, specifications, or human decisions.

## Structure

| Path | Purpose |
| :--- | :--- |
| [rules/](./rules/documentation-first.md) | Mandatory documentation-first, preservation, and approval-gate rules. |
| [workflows/README.md](./workflows/README.md) | Stage `0`–`17` index mapping source prompts to valid documentation and delivery paths, plus chapter execution gates. |
| [commands/README.md](./commands/README.md) | Reusable command procedures for planning, building, testing, reviewing, documenting, tracking, validating, and resuming work. |
| [skills/README.md](./skills/README.md) | Reusable focused procedures referenced by commands. |
| [templates/README.md](./templates/README.md) | Concise report templates for chapter implementation, testing, and code review. |

## Tool Compatibility

- Files in `.agents/commands/` are plain Markdown instruction procedures, not executable scripts.
- Do not assume that any specific AI coding tool automatically discovers or runs `.agents/commands/`.
- If a tool supports its own command or instruction directory, copy or reference these procedures there only with human approval.
- Do not assume tools, binaries, or project scripts exist unless they are present in the repository.

## Related Sources

- [AGENTS.md](../AGENTS.md)
- [GOVERNANCE-RULES.md](../docs/00-governance/GOVERNANCE-RULES.md)
- [DEVELOPMENT-WORKFLOW.md](../docs/08-workflow/DEVELOPMENT-WORKFLOW.md)
- [AI-AGENT-WORKFLOW.md](../docs/08-workflow/AI-AGENT-WORKFLOW.md)
- [PLAN-BUILD-TEST-WORKFLOW.md](../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md)
