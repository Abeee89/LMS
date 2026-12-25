

Act as a Senior Technical Lead, Database Architect, and PostgreSQL Engineer.



\# TASK

Prepare the implementation plan for milestone M01.



\# PROJECT CONTEXT



Project Name:

AI-Powered Electrical Learning Platform



Thesis Title:

"Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah"



Project Goal:

Develop a web-based E-Learning platform for Grade X students at SMK Nasional Berbah, focused on Basic Electricity learning, interactive electrical simulations, AI-powered learning assistance, assessments, and diagnostic feedback.



\# MILESTONE

M01 – Database Foundation



\# READ



Before preparing the implementation plan, inspect and read:



\- AGENTS.md

\- All approved project documentation

\- docs/10-tasks/MILESTONE-ROADMAP.md

\- docs/10-tasks/PROGRESS.md

\- docs/10-tasks/IMPLEMENTATION-LOG.md

\- docs/02-architecture/SDD.md

\- docs/02-architecture/TECH-STACK.md

\- docs/02-architecture/MODULE-MAP.md

\- docs/03-data/DATABASE-DESIGN.md

\- docs/03-data/ERD.md

\- docs/03-data/DATA-DICTIONARY.md

\- docs/03-data/DATABASE-CONSTRAINTS.md

\- docs/03-data/SEED-STRATEGY.md

\- Relevant approved ADRs

\- docs/10-tasks/milestones/M00/MILESTONE-CLOSURE.md



Also inspect:

\- Existing repository structure

\- Current database-related files

\- Existing package manager configuration

\- Current Git status



If any required document is missing, report it.

Do not invent approved database decisions.



\# TARGET



M01 – Database Foundation



\# MILESTONE OBJECTIVE



Establish a reliable database foundation using:



\- Neon PostgreSQL

\- Drizzle ORM

\- Drizzle Kit

\- TypeScript

\- Environment-based database configuration

\- Version-controlled database schema

\- Migration workflow

\- Development seed strategy



The database foundation must support the future implementation of:



\- Admin, Teacher, and Student roles

\- Teacher-managed classrooms

\- Student enrollment using teacher-generated class codes

\- Grade X Basic Electricity learning materials

\- Interactive electrical simulations

\- Assessments and deterministic scoring

\- AI-generated diagnostic feedback

\- AI Tutor conversations and RAG

\- Learning progress and analytics



Use the approved ERD and data dictionary as the source of truth.



\# CREATE



Create the following directory:



docs/10-tasks/milestones/M01/



Create:



1\. IMPLEMENTATION-PLAN.md

2\. CHAPTER-MAP.md

3\. TASK-BREAKDOWN.md

4\. TEST-PLAN.md

5\. DEPENDENCY-MAP.md

6\. ACCEPTANCE-CRITERIA.md

7\. RISKS-AND-BLOCKERS.md



\# INITIAL CHAPTER CANDIDATES



Use these chapters as initial candidates.



You may refine them based on the approved database specifications.



\## C01-01: Neon PostgreSQL Foundation



Scope:

\- Neon database environment setup

\- Database connection strategy

\- Environment variable requirements

\- Development and production connection considerations

\- Secure connection configuration

\- Database connectivity validation strategy



\## C01-02: Drizzle ORM Setup



Scope:

\- Drizzle ORM configuration

\- Drizzle Kit configuration

\- PostgreSQL driver configuration

\- TypeScript integration

\- Schema file organization

\- Migration command conventions

\- Database script configuration



\## C01-03: Database Schema Implementation



Scope:

\- Implement the approved database schema.

\- Follow the approved ERD and data dictionary.

\- Organize schema by domain where appropriate.

\- Define primary keys, foreign keys, indexes, unique constraints, and check constraints.

\- Define appropriate PostgreSQL data types.

\- Avoid PostgreSQL ENUM unless explicitly approved.

\- Avoid unapproved database design changes.



Consider the approved domains:



\- Users and authentication-related data

\- Classrooms and enrollment

\- Curriculum and learning materials

\- Simulations and simulation attempts

\- Assessments, questions, answers, and results

\- AI diagnostic feedback

\- AI Tutor conversations and messages

\- Learning progress

\- Notifications

\- Audit logs



Do not force all domains into one large implementation chapter if the approved schema requires smaller, independently executable tasks.



Authentication-specific schema integration must remain consistent with the approved authentication architecture.



\## C01-04: Migration and Seed Workflow



Scope:

\- Migration generation workflow

\- Migration review workflow

\- Development database migration execution

\- Seed data strategy

\- Idempotent seed behavior where required

\- Database reset and recovery considerations

\- Migration documentation



Do not execute production migrations.



\# REQUIREMENTS



For each chapter, define:



\- Chapter ID and name

\- Objective

\- Scope

\- Out of scope

\- Dependencies

\- Task IDs

\- Expected files created or modified

\- Technical requirements

\- Required tests

\- Documentation updates

\- Acceptance criteria

\- Definition of Done

\- Risks and blockers



\# DATABASE DESIGN RULES



\- Neon PostgreSQL is the approved database platform.

\- Drizzle ORM is the approved ORM.

\- Follow the approved ERD and data dictionary.

\- Use the approved primary key strategy.

\- Use proper relational constraints.

\- Use indexes only when justified.

\- Do not introduce unapproved schema changes.

\- Do not hardcode credentials.

\- Keep secrets out of source control.

\- Define safe development and production database practices.

\- Ensure class and student data isolation is supported.

\- Protect assessment answer keys from unauthorized access.

\- Keep database schema compatible with the approved SDD.



\# TOKEN EFFICIENCY



\- Divide implementation into small, focused chapters.

\- Avoid implementing multiple chapters in one session.

\- Reference approved database documentation instead of copying it.

\- Keep each chapter independently executable where possible.

\- Identify minimum required context for each chapter.

\- Avoid loading unrelated AI, simulation, or UI specifications.



\# TEST PLANNING



Define required tests, including:



\- Database connectivity

\- Environment variable validation

\- Drizzle configuration validation

\- Schema validation

\- Type checking

\- Migration generation validation

\- Foreign key constraints

\- Unique constraints

\- Check constraints

\- Index validation

\- Seed behavior

\- Data integrity

\- Class data isolation

\- Migration rollback or recovery strategy where supported



Do not claim that tests have been executed.



\# DO NOT



\- Implement application features.

\- Install dependencies.

\- Create or modify database schema.

\- Generate migrations.

\- Execute migrations.

\- Insert seed data.

\- Implement authentication.

\- Build UI components.

\- Implement AI Tutor.

\- Implement electrical simulations.

\- Start M02 or any subsequent milestone.

\- Create production database resources.

\- Modify approved ERD or data dictionary without authorization.



\# FINAL RESPONSE



After creating the planning documents:



1\. Summarize the M01 chapter structure.

2\. Explain the implementation order.

3\. List chapter dependencies.

4\. Identify unresolved database decisions.

5\. Report created planning documents.

6\. Provide a planning completeness checklist.

7\. Confirm that no code has been implemented.

8\. Confirm that no migrations have been executed.



STOP.



Wait for explicit human approval before entering Build Mode.



Act as a Senior Technical Lead, Database Architect, and PostgreSQL Engineer.



\# TASK

Prepare the implementation plan for milestone M01.



\# PROJECT CONTEXT



Project Name:

AI-Powered Electrical Learning Platform



Thesis Title:

"Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah"



Project Goal:

Develop a web-based E-Learning platform for Grade X students at SMK Nasional Berbah, focused on Basic Electricity learning, interactive electrical simulations, AI-powered learning assistance, assessments, and diagnostic feedback.



\# MILESTONE

M01 – Database Foundation



\# READ



Before preparing the implementation plan, inspect and read:



\- AGENTS.md

\- All approved project documentation

\- docs/10-tasks/MILESTONE-ROADMAP.md

\- docs/10-tasks/PROGRESS.md

\- docs/10-tasks/IMPLEMENTATION-LOG.md

\- docs/02-architecture/SDD.md

\- docs/02-architecture/TECH-STACK.md

\- docs/02-architecture/MODULE-MAP.md

\- docs/03-data/DATABASE-DESIGN.md

\- docs/03-data/ERD.md

\- docs/03-data/DATA-DICTIONARY.md

\- docs/03-data/DATABASE-CONSTRAINTS.md

\- docs/03-data/SEED-STRATEGY.md

\- Relevant approved ADRs

\- docs/10-tasks/milestones/M00/MILESTONE-CLOSURE.md



Also inspect:

\- Existing repository structure

\- Current database-related files

\- Existing package manager configuration

\- Current Git status



If any required document is missing, report it.

Do not invent approved database decisions.



\# TARGET



M01 – Database Foundation



\# MILESTONE OBJECTIVE



Establish a reliable database foundation using:



\- Neon PostgreSQL

\- Drizzle ORM

\- Drizzle Kit

\- TypeScript

\- Environment-based database configuration

\- Version-controlled database schema

\- Migration workflow

\- Development seed strategy



The database foundation must support the future implementation of:



\- Admin, Teacher, and Student roles

\- Teacher-managed classrooms

\- Student enrollment using teacher-generated class codes

\- Grade X Basic Electricity learning materials

\- Interactive electrical simulations

\- Assessments and deterministic scoring

\- AI-generated diagnostic feedback

\- AI Tutor conversations and RAG

\- Learning progress and analytics



Use the approved ERD and data dictionary as the source of truth.



\# CREATE



Create the following directory:



docs/10-tasks/milestones/M01/



Create:



1\. IMPLEMENTATION-PLAN.md

2\. CHAPTER-MAP.md

3\. TASK-BREAKDOWN.md

4\. TEST-PLAN.md

5\. DEPENDENCY-MAP.md

6\. ACCEPTANCE-CRITERIA.md

7\. RISKS-AND-BLOCKERS.md



\# INITIAL CHAPTER CANDIDATES



Use these chapters as initial candidates.



You may refine them based on the approved database specifications.



\## C01-01: Neon PostgreSQL Foundation



Scope:

\- Neon database environment setup

\- Database connection strategy

\- Environment variable requirements

\- Development and production connection considerations

\- Secure connection configuration

\- Database connectivity validation strategy



\## C01-02: Drizzle ORM Setup



Scope:

\- Drizzle ORM configuration

\- Drizzle Kit configuration

\- PostgreSQL driver configuration

\- TypeScript integration

\- Schema file organization

\- Migration command conventions

\- Database script configuration



\## C01-03: Database Schema Implementation



Scope:

\- Implement the approved database schema.

\- Follow the approved ERD and data dictionary.

\- Organize schema by domain where appropriate.

\- Define primary keys, foreign keys, indexes, unique constraints, and check constraints.

\- Define appropriate PostgreSQL data types.

\- Avoid PostgreSQL ENUM unless explicitly approved.

\- Avoid unapproved database design changes.



Consider the approved domains:



\- Users and authentication-related data

\- Classrooms and enrollment

\- Curriculum and learning materials

\- Simulations and simulation attempts

\- Assessments, questions, answers, and results

\- AI diagnostic feedback

\- AI Tutor conversations and messages

\- Learning progress

\- Notifications

\- Audit logs



Do not force all domains into one large implementation chapter if the approved schema requires smaller, independently executable tasks.



Authentication-specific schema integration must remain consistent with the approved authentication architecture.



\## C01-04: Migration and Seed Workflow



Scope:

\- Migration generation workflow

\- Migration review workflow

\- Development database migration execution

\- Seed data strategy

\- Idempotent seed behavior where required

\- Database reset and recovery considerations

\- Migration documentation



Do not execute production migrations.



\# REQUIREMENTS



For each chapter, define:



\- Chapter ID and name

\- Objective

\- Scope

\- Out of scope

\- Dependencies

\- Task IDs

\- Expected files created or modified

\- Technical requirements

\- Required tests

\- Documentation updates

\- Acceptance criteria

\- Definition of Done

\- Risks and blockers



\# DATABASE DESIGN RULES



\- Neon PostgreSQL is the approved database platform.

\- Drizzle ORM is the approved ORM.

\- Follow the approved ERD and data dictionary.

\- Use the approved primary key strategy.

\- Use proper relational constraints.

\- Use indexes only when justified.

\- Do not introduce unapproved schema changes.

\- Do not hardcode credentials.

\- Keep secrets out of source control.

\- Define safe development and production database practices.

\- Ensure class and student data isolation is supported.

\- Protect assessment answer keys from unauthorized access.

\- Keep database schema compatible with the approved SDD.



\# TOKEN EFFICIENCY



\- Divide implementation into small, focused chapters.

\- Avoid implementing multiple chapters in one session.

\- Reference approved database documentation instead of copying it.

\- Keep each chapter independently executable where possible.

\- Identify minimum required context for each chapter.

\- Avoid loading unrelated AI, simulation, or UI specifications.



\# TEST PLANNING



Define required tests, including:



\- Database connectivity

\- Environment variable validation

\- Drizzle configuration validation

\- Schema validation

\- Type checking

\- Migration generation validation

\- Foreign key constraints

\- Unique constraints

\- Check constraints

\- Index validation

\- Seed behavior

\- Data integrity

\- Class data isolation

\- Migration rollback or recovery strategy where supported



Do not claim that tests have been executed.



\# DO NOT



\- Implement application features.

\- Install dependencies.

\- Create or modify database schema.

\- Generate migrations.

\- Execute migrations.

\- Insert seed data.

\- Implement authentication.

\- Build UI components.

\- Implement AI Tutor.

\- Implement electrical simulations.

\- Start M02 or any subsequent milestone.

\- Create production database resources.

\- Modify approved ERD or data dictionary without authorization.



\# FINAL RESPONSE



After creating the planning documents:



1\. Summarize the M01 chapter structure.

2\. Explain the implementation order.

3\. List chapter dependencies.

4\. Identify unresolved database decisions.

5\. Report created planning documents.

6\. Provide a planning completeness checklist.

7\. Confirm that no code has been implemented.

8\. Confirm that no migrations have been executed.



STOP.



Wait for explicit human approval before entering Build Mode.



