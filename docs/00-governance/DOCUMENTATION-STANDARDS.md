# Documentation Standards

- **Project**: AI-Powered Electrical Learning Platform
- **Thesis Title**: *"Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah"*

## 1. File & Folder Naming
- Top-level documentation folders are numbered sequentially by stage (`00-governance`, `01-discovery`, `02-architecture`, `03-data`, `04-api`, `05-ux`, `06-ai`, `07-simulation`, `08-workflow`, `09-specifications`, `10-tasks`, `11-quality`, `12-deployment`).
- Specification files use `UPPER-KEBAB-CASE.md`.
- Technical documentation is written in **English**; user-facing UI labels, prompts, learning content, and error messages are written in **Indonesian**.
- Internal cross-document references use relative Markdown links.

## 2. Reusable Templates Index
- Governance templates (`docs/00-governance/templates/`): [ADR-TEMPLATE.md](./templates/ADR-TEMPLATE.md), [SPEC-TEMPLATE.md](./templates/SPEC-TEMPLATE.md), [CHAPTER-TASK-TEMPLATE.md](./templates/CHAPTER-TASK-TEMPLATE.md).
- Specification templates (`docs/09-specifications/`): [FEATURE-SPEC-TEMPLATE.md](../09-specifications/FEATURE-SPEC-TEMPLATE.md), [MODULE-SPEC-TEMPLATE.md](../09-specifications/MODULE-SPEC-TEMPLATE.md), [SIMULATION-SPEC-TEMPLATE.md](../09-specifications/SIMULATION-SPEC-TEMPLATE.md), [API-SPEC-TEMPLATE.md](../09-specifications/API-SPEC-TEMPLATE.md).

## 3. Traceability Identifiers
- **User Stories**: `US-ADM-xx`, `US-TCH-xx`, `US-STD-xx`
- **Functional Requirements**: `FR-AUTH-xxx`, `FR-LEARN-xxx`, `FR-ASSESS-xxx`, `FR-AI-xxx`, `FR-ADD-xxx`
- **Non-Functional Requirements**: `NFR-PERF-xxx`, `NFR-REL-xxx`, `NFR-SEC-xxx`, `NFR-USE-xxx`, `NFR-MAINT-xxx`
- **Learning Objectives**: `LO-01` .. `LO-xx`
- **Simulation Modules**: `SIM-01` .. `SIM-09`
- **Architecture Decision Records**: `ADR-xxx-<short-slug>.md`
- **Milestone Tasks & Chapters**: `Mxx`, `Cxx-yy`, `T-Cxx-yy-zz`

## 4. Validation & Diagram Conventions
- Unverified school curriculum items and industry standard tables must remain tagged **`[REQUIRING SCHOOL VALIDATION]`**.
- Architecture, ERD, and sequence flows use standard **Mermaid** fenced code blocks (`flowchart`, `sequenceDiagram`, `erDiagram`).
