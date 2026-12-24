# Command: `init-project`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [DOCUMENTATION-STANDARDS.md](../../docs/00-governance/DOCUMENTATION-STANDARDS.md), [REPOSITORY-AUDIT.md](../../docs/00-governance/REPOSITORY-AUDIT.md)
- **Purpose**: Initialize or verify the repository foundation without implementing application features.
- **Role**: Architect Agent / Builder Agent (foundation only)
- **Required input**: Target phase or milestone (normally `M00`) and explicit scope; human approval before deleting or replacing any file.

## Required Reads (minimum)

- `AGENTS.md`
- `docs/00-governance/REPOSITORY-AUDIT.md`
- `docs/00-governance/DOCUMENTATION-STANDARDS.md`
- Active milestone `CHAPTER-MAP.md` and `TASK-BREAKDOWN.md`

## Steps

1. Inspect the repository root and `docs/` tree; check whether Git is initialized (`git status`) before proposing changes.
2. Verify approved documentation folders exist and confirm whether application code, `package.json`, dependencies, or migrations exist prematurely.
3. Verify `.gitignore` protects secrets and build artifacts; report missing or conflicting configuration.
4. Address only findings explicitly assigned to the approved chapter; request human approval before removing or replacing anything.
5. Update assigned governance, audit, or tracker documents with actual findings only.
6. Stop and present findings, changes, verification evidence, and the next approval gate.

## Guardrails

- Do not install dependencies, change architecture, or implement application features.
- Do not delete unknown or user-modified files; preserve approved docs under `docs/01`–`12`.
- Use English for technical documentation.

## Stop / Approval Gate

Stop after initialization or verification. Wait for human approval before planning or building another chapter.
