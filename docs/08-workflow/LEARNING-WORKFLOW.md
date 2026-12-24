# Learning Workflow

Covers `FR-LEARN-001`–`004`, `FR-ADD-002`–`004`, and [CURRICULUM-MAPPING.md](../01-discovery/CURRICULUM-MAPPING.md).

```mermaid
flowchart TD
    TCH["Teacher Authors Module & Materials<br/>Linked to LO-xxx"] --> PUB{"Publish Module?"}
    PUB -- "Draft" --> HIDDEN["Hidden from Students"]
    PUB -- "Published" --> INDEX["Optional RAG Sync<br/>(knowledge_documents)"]
    PUB -- "Published" --> STD_LIST["Student Views Class Modules (/modules)"]

    STD_LIST --> OPEN["Open Module (/modules/[id])<br/>Display LO Banner & Validation Badge"]
    OPEN --> STUDY["Read Markdown, Formulas, Diagrams, Video, PDF"]
    STUDY --> ACT{"Student Action"}
    ACT -- "Mark Complete" --> PROG["Update learning_progress + Award XP"]
    ACT -- "Save Note / Flashcard" --> TOOLS["Create student_notes / flashcards (/study-tools)"]
    ACT -- "Need Help" --> TUTOR["Open AI Tutor with Module Context"]
    ACT -- "Practice" --> SIM["Launch Linked SVG Simulation"]
```

## Key Rules
- Unvalidated curriculum items retain `[REQUIRING SCHOOL VALIDATION]` visibility badges until teacher sign-off.
- Students only see `published` modules for subjects/classes in which they are enrolled.
