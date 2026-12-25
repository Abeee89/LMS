

# BUILD MODE PROMPT — C01-04 Migration and Seed Workflow

You are a Senior Backend Engineer, PostgreSQL Database Architect, and DevOps Engineer.

Your task is to implement **C01-04 — Migration and Seed Workflow** for the AI-Powered Electrical Learning Platform.

## Objective

Establish a reliable, reproducible, and safe database migration and seed workflow using PostgreSQL, Neon, Drizzle ORM, and Drizzle Kit.

## Required Context Review

Read:

- [`AGENTS.md`](http://AGENTS.md)
- All applicable agent instruction files
- Approved SDD
- [`TECH-STACK.md`](http://TECH-STACK.md)
- [`MODULE-MAP.md`](http://MODULE-MAP.md)
- Relevant ADRs
- Approved ERD
- [`DATABASE-DESIGN.md`](http://DATABASE-DESIGN.md)
- [`DATA-DICTIONARY.md`](http://DATA-DICTIONARY.md)
- [`DATABASE-CONSTRAINTS.md`](http://DATABASE-CONSTRAINTS.md)
- M01 [`IMPLEMENTATION-PLAN.md`](http://IMPLEMENTATION-PLAN.md)
- M01 [`CHAPTER-MAP.md`](http://CHAPTER-MAP.md)
- M01 [`TASK-BREAKDOWN.md`](http://TASK-BREAKDOWN.md)
- M01 [`TEST-PLAN.md`](http://TEST-PLAN.md)
- M01 [`ACCEPTANCE-CRITERIA.md`](http://ACCEPTANCE-CRITERIA.md)
- C01-01 and C01-02 implementation and test reports
- C01-03 implementation report
- C01-03 test report
- C01-03 code review report
- Existing Drizzle configuration and schema implementation

If required documents are missing, contradictory, or not approved, stop and report the issue.

## Scope

Implement only the migration and seed workflow.

### Migration Requirements

1. Configure Drizzle Kit according to the approved project architecture.
2. Ensure migration generation uses the implemented schema.
3. Establish the migration directory and naming conventions.
4. Provide reproducible migration commands.
5. Provide a safe migration execution workflow.
6. Ensure migration metadata is managed correctly.
7. Support Neon PostgreSQL development environments.
8. Ensure migration files are suitable for version control.
9. Document how to inspect generated SQL before execution.
10. Prevent accidental destructive migration execution.

### Seed Requirements

1. Implement the approved seed workflow.
2. Use only seed data defined or approved in project documentation.
3. Seed data must be deterministic and reproducible.
4. Avoid duplicate records when the seed workflow is rerun.
5. Ensure seed execution is limited to development/test environments unless explicitly approved.
6. Do not include real student data.
7. Do not hardcode secrets.
8. Document seed execution and reset procedures.

### Script Requirements

Add or update scripts according to project conventions, such as:

- `db:generate`
- `db:migrate`
- `db:seed`
- `db:check`

Do not introduce redundant scripts if equivalent approved scripts already exist.

## Safety Requirements

- Never run migrations against production without explicit authorization.
- Never run destructive database commands without explicit authorization.
- Do not automatically reset the database.
- Do not bypass migration review.
- Do not modify approved schema definitions.
- Do not modify the ERD or Data Dictionary.
- Do not create unapproved tables or columns.
- Do not commit credentials or `.env` files.
- Do not fabricate migration results.
- If `DATABASE_URL` is unavailable, mark database-dependent execution as BLOCKED.

## Out of Scope

Do not implement:

- Authentication
- Authorization
- API routes
- Application services
- UI
- AI Tutor
- Interactive simulations
- Assessment logic
- Deployment workflows beyond migration documentation

## Validation

Execute the approved M01 Test Plan.

At minimum:

- Drizzle configuration validation
- Migration generation validation
- Generated SQL inspection
- Migration file consistency validation
- Seed script validation
- TypeScript validation
- Script execution validation where infrastructure is available
- Regression tests

## Documentation Updates

Update:

- C01-04 implementation report
- Database setup documentation
- Migration workflow documentation
- Seed workflow documentation
- Project progress tracker
- Implementation log
- Known issues and blockers

Create:

[`C01-04-IMPLEMENTATION-REPORT.md`](http://C01-04-IMPLEMENTATION-REPORT.md)

## Completion Criteria

C01-04 is complete when:

- Migration configuration is correct.
- Migration generation is reproducible.
- Generated migration SQL matches the approved schema.
- Seed workflow is deterministic and safe.
- Scripts are documented.
- Validation has been executed.
- Documentation and progress trackers are updated.

## Final Response

Provide:

1. Implementation summary
2. Files created or modified
3. Migration workflow
4. Seed workflow
5. Commands added
6. Validation results
7. Documentation updated
8. Known issues or blockers
9. Confirmation that M02 has not started

Stop after C01-04 Build Mode. Wait for approval before Test Mode.

