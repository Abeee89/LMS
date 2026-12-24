# Agent Commands

Reusable, tool-agnostic Markdown procedures for delegating bounded work to AI agents. Every command references [AGENTS.md](../../AGENTS.md), uses explicit milestone/chapter identifiers, loads only minimum context, and stops at human approval gates.

> **Tool compatibility:** these files are instructions, not executable scripts. Do not assume a specific AI coding tool auto-discovers `.agents/commands/`. Copy or reference them in a tool's supported command mechanism only with human approval.

| Command | Purpose | Primary Role |
| :--- | :--- | :--- |
| [init-project](./init-project.md) | Initialize or verify repository foundation without application code | Architect / Builder (foundation) |
| [plan-phase](./plan-phase.md) | Plan a phase or grouped stage scope | Planner / Architect |
| [plan-milestone](./plan-milestone.md) | Produce an approved milestone plan package (`Mxx`) | Planner / Architect |
| [plan-chapter](./plan-chapter.md) | Plan one bounded chapter (`Cxx-yy`) | Specify / Planner |
| [build-chapter](./build-chapter.md) | Implement exactly one approved chapter | Builder |
| [test-chapter](./test-chapter.md) | Execute chapter tests and report actual evidence | Tester |
| [review-code](./review-code.md) | Review a chapter for compliance, security, and quality | Reviewer |
| [update-docs](./update-docs.md) | Synchronize specifications and workflow docs with implementation | Technical Writer |
| [update-progress](./update-progress.md) | Update progress, task, log, and blocker trackers | Technical Writer |
| [validate-milestone](./validate-milestone.md) | Validate milestone completion and human gates | Reviewer / Technical Lead |
| [resume-project](./resume-project.md) | Recover project state from documentation for a new session | Planner / Technical Writer |

## Rules That Apply to Every Command

- Follow [documentation-first.md](../rules/documentation-first.md).
- Follow the gate sequence in [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md).
- Never claim tests passed unless actually executed.
- Never expose secrets, run destructive commands, migrate production data, or deploy without explicit approval.
- Stop when requirements are ambiguous or conflicting.
