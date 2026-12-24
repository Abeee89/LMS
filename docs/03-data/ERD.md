# Entity-Relationship Diagram (ERD)

## 1. Visual Diagram

*(Raw Mermaid source is maintained in [ERD.mmd](./ERD.mmd).)*

```mermaid
erDiagram
    users ||--o{ sessions : "authenticates"
    users ||--o{ classes : "teaches"
    users ||--o{ class_members : "enrolls"
    users ||--o{ simulation_attempts : "runs"
    users ||--o{ assessment_attempts : "takes"
    users ||--o{ ai_conversations : "starts"
    users ||--o{ learning_progress : "tracks"
    users ||--o{ notifications : "receives"
    users ||--o{ audit_logs : "performs"

    classes ||--o{ class_codes : "issues"
    classes ||--o{ class_members : "contains"
    classes ||--o{ assessments : "assigns"
    subjects ||--o{ classes : "scopes"
    subjects ||--o{ learning_modules : "organizes"
    subjects ||--o{ learning_objectives : "defines"

    learning_modules ||--o{ learning_materials : "includes"
    learning_modules ||--o{ simulations : "embeds"
    learning_modules ||--o{ knowledge_documents : "sources"
    learning_objectives ||--o{ learning_modules : "targets"
    learning_objectives ||--o{ question_indicators : "maps"
    simulations ||--o{ simulation_attempts : "records"

    assessments ||--o{ questions : "contains"
    assessments ||--o{ assessment_attempts : "receives"
    questions ||--o{ question_options : "offers"
    questions ||--o{ question_indicators : "tagged_by"
    assessment_attempts ||--o{ student_answers : "captures"
    assessment_attempts ||--|| assessment_results : "produces"
    assessment_attempts ||--o{ ai_feedback : "generates"
    assessment_results ||--o{ ai_feedback : "explains"

    ai_conversations ||--o{ ai_messages : "contains"
    knowledge_documents ||--o{ knowledge_chunks : "splits_into"
```

---

## 2. Domain Grouping & Data Ownership

| Domain | Entities | Primary Owner Module |
| :--- | :--- | :--- |
| **1. Identity & Classroom** | `users`, `sessions`, `classes`, `class_codes`, `class_members` | `auth`, `classroom` |
| **2. Curriculum & Simulation** | `subjects`, `learning_objectives`, `learning_modules`, `learning_materials`, `simulations`, `simulation_attempts` | `curriculum`, `simulation` |
| **3. Assessment & Scoring** | `assessments`, `questions`, `question_options`, `question_indicators`, `assessment_attempts`, `student_answers`, `assessment_results` | `assessment` |
| **4. AI, RAG & Diagnostics** | `ai_feedback`, `ai_conversations`, `ai_messages`, `knowledge_documents`, `knowledge_chunks`, `learning_recommendations` | `ai-tutor`, `rag`, `diagnostics` |
| **5. Progress & Study Tools** | `learning_progress`, `student_notes`, `flashcard_decks`, `flashcards`, `user_xp`, `badges`, `user_badges` | `analytics`, `study-tools`, `gamification` |
| **6. Governance** | `notifications`, `audit_logs` | `auth` / cross-cutting |
