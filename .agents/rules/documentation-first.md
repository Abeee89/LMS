# Rule: Documentation-First & Non-Destructive Execution

Applies to all AI agents and human-assisted sessions on the **AI-Powered Electrical Learning Platform** (*"Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah"*).

1. Read [AGENTS.md](../../AGENTS.md), [GOVERNANCE-RULES.md](../../docs/00-governance/GOVERNANCE-RULES.md), and [DEVELOPMENT-WORKFLOW.md](../../docs/08-workflow/DEVELOPMENT-WORKFLOW.md) before planning or implementation.
2. Preserve approved documents under `docs/01-discovery/` through `docs/12-deployment/` and `AGENTS.md`. Never overwrite, delete, or refactor approved documents or user modifications without explicit human approval.
3. Follow the chapter workflow in [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md): Plan → Human Approval → Build One Chapter → Test One Chapter → Code Review → Documentation Update → Human Approval → Next Chapter. Execute one chapter per session.
4. Never invent official SMK Nasional Berbah CP/ATP curriculum documents or standards tables; tag unverified references `[REQUIRING SCHOOL VALIDATION]`.
5. Never begin application coding, dependency installation, database migrations, deployments, or destructive commands during documentation/planning stages or without explicit approval.
6. Load only the minimum context pack for the active chapter; reference approved documents by path instead of repeating them.
7. Maintain `docs/10-tasks/PROGRESS.md` and `docs/10-tasks/IMPLEMENTATION-LOG.md` after verified work; never fabricate test results or mark tasks DONE without executed verification.
8. Stop at every human approval gate and whenever requirements are ambiguous or conflicting; do not advance automatically to the next chapter or milestone.
