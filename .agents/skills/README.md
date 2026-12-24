# Agent Skills

Reusable, focused procedures that agents may load when their task matches the skill. Skills support the commands in [.agents/commands/](../commands/README.md) and never override [AGENTS.md](../../AGENTS.md), approved architecture, or human decisions.

| Skill | Use When |
| :--- | :--- |
| [chapter-delivery.md](./chapter-delivery.md) | Executing a single approved chapter with minimal context and strict human gates. |

## Rules

- Read only the skill relevant to the current task, in addition to the active chapter's minimum context pack.
- A skill is a procedure, not proof of completion; execute verification and report actual results.
- If a skill conflicts with `AGENTS.md`, `docs/00-governance/GOVERNANCE-RULES.md`, or an approved specification, stop and report the conflict.
- These Markdown files are not automatically loaded by every AI coding tool.
