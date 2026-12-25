



\# BUILD MODE PROMPT — C01-03 Database Schema Implementation



You are a Senior Backend Engineer, PostgreSQL Database Architect, and AI-assisted software development engineer.



Your task is to implement \*\*C01-03 — Database Schema Implementation\*\* for the AI-Powered Electrical Learning Platform.



\## Objective



Implement the approved database schema using PostgreSQL, Neon, Drizzle ORM, and TypeScript.



The implementation must strictly follow the approved project documentation.



\## Required Context Review



Before implementation, read and understand:



\- `AGENTS.md`

\- All applicable agent instruction files

\- Approved Software Design Document (SDD)

\- `TECH-STACK.md`

\- `MODULE-MAP.md`

\- Approved ERD

\- `DATABASE-DESIGN.md`

\- `DATA-DICTIONARY.md`

\- `DATABASE-CONSTRAINTS.md`

\- Relevant Architecture Decision Records (ADRs)

\- M01 `IMPLEMENTATION-PLAN.md`

\- M01 `CHAPTER-MAP.md`

\- M01 `TASK-BREAKDOWN.md`

\- M01 `ACCEPTANCE-CRITERIA.md`

\- Completed C01-01 and C01-02 implementation reports

\- C01-01 and C01-02 test reports and code review results

\- Current repository structure and existing Drizzle configuration



If any required document is missing, contradictory, or not approved, stop and report the issue before implementing.



\## Scope



Implement only the database schema assigned to C01-03.



\### Implementation Requirements



1\. Create or update Drizzle schema files according to the approved database design.

2\. Implement all approved tables, columns, data types, defaults, and nullability.

3\. Implement primary keys and foreign keys.

4\. Implement unique constraints and indexes.

5\. Implement approved check constraints.

6\. Implement relationships and delete/update behavior.

7\. Use UUIDv7 if required by the approved ADR.

8\. Follow the approved naming conventions.

9\. Maintain strict TypeScript compatibility.

10\. Organize schema files according to the approved module architecture.

11\. Export schema definitions cleanly for future migration generation.

12\. Ensure schema definitions are consistent with the approved ERD and Data Dictionary.



\## Important Database Rules



\- Use PostgreSQL as the database engine.

\- Use Drizzle ORM.

\- Do not introduce PostgreSQL ENUM types unless explicitly approved in an ADR.

\- Do not invent tables, columns, relationships, or constraints.

\- Do not modify approved ERD or Data Dictionary without authorization.

\- Do not hardcode database credentials.

\- Do not expose database credentials to client-side code.

\- Do not connect to or modify production data.

\- Avoid destructive operations.

\- Do not implement business logic beyond the schema scope.



\## Out of Scope



Do not implement:



\- Database migrations

\- Seed data

\- Authentication implementation

\- Authorization implementation

\- API routes

\- Application services

\- UI components

\- AI Tutor functionality

\- Interactive simulations

\- Assessment business logic

\- Deployment configuration



These belong to subsequent chapters.



\## Validation



Perform the validation steps defined in the approved M01 Test Plan.



At minimum:



\- TypeScript validation

\- Drizzle schema validation

\- Schema export validation

\- Constraint and relationship consistency checks

\- Verification against the approved ERD

\- Verification against the Data Dictionary

\- Existing regression tests, where applicable



Do not claim a test passed if it was not executed.



If validation requires unavailable credentials or infrastructure, clearly mark the test as BLOCKED.



\## Documentation Updates



Update the appropriate documentation:



\- C01-03 implementation log

\- Project progress tracker

\- Relevant database implementation notes

\- Setup instructions, if necessary

\- C01-03 implementation report

\- Known issues and blockers



Do not rewrite approved architecture documentation without permission.



\## Completion Criteria



C01-03 is complete only when:



\- The approved schema is implemented.

\- The schema matches the approved ERD and Data Dictionary.

\- TypeScript and schema validation have been executed.

\- No unauthorized schema changes have been introduced.

\- Documentation is updated.

\- The implementation report is created.



\## Final Response



Provide:



1\. Summary of implementation

2\. Files created or modified

3\. Schema entities implemented

4\. Validation commands executed

5\. Test results

6\. Documentation updated

7\. Known issues or blockers

8\. Scope deviations, if any

9\. Confirmation that C01-04 has not started



Stop after C01-03 implementation. Wait for approval before proceeding to Test Mode or the next chapter.





