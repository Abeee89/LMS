# System Workflow

## 1. End-to-End Platform Workflow

```mermaid
flowchart TB
    START(["User Accesses Platform"]) --> AUTH["Authentication & RBAC Gate<br/>(AUTH-WORKFLOW)"]
    AUTH -->|Admin| ADM["User Governance, LLM Config<br/>& RAG Indexing"]
    AUTH -->|Teacher| TCH["Class Code Gen, Modules,<br/>MCQs & Analytics"]
    AUTH -->|Student| STD["Enrolled Class Workspace"]

    STD --> LEARN["Study Curriculum Modules<br/>(LEARNING-WORKFLOW)"]
    STD --> SIM["Run SVG Electrical Simulations<br/>(SIMULATION-WORKFLOW)"]
    STD --> QUIZ["Take Deterministic MCQ Quiz<br/>(ASSESSMENT-WORKFLOW)"]

    LEARN & SIM -.->|Context Snapshot| TUTOR["Context-Aware AI Tutor<br/>(AI-TUTOR-WORKFLOW)"]
    QUIZ -->|Post-Submit| DIAG["Async AI Diagnostic Feedback<br/>(AI-FEEDBACK-WORKFLOW)"]
    DIAG -->|Recommendations| LEARN & SIM
    LEARN & SIM & QUIZ --> TRACK["Progress, History, XP & Teacher Analytics"]
```

## 2. Cross-Workflow Invariants
- **Authorization**: Every workflow transitions through server-side Better Auth session and class/ownership guards (`AUTH-RBAC.md`).
- **Determinism**: Electrical simulation math and MCQ assessment grading execute deterministically without LLM involvement.
- **Language**: System workflows operate with English technical contracts and Indonesian user-facing prompts, errors, and feedback.
