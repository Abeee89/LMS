# Target Users & Personas

## 1. Role Overview

The platform defines three strict user roles enforced via Role-Based Access Control (RBAC):

1. **Admin** — Platform & school system administrator
2. **Teacher** — Basic Electricity vocational educator
3. **Student** — Grade X Phase E student at SMK Nasional Berbah

---

## 2. Detailed Personas

### 2.1 Persona 1: Admin ("Pak Hendra — School IT & Platform Administrator")
- **Role**: System Administrator / School Lab Coordinator
- **Goals**:
  - Provision and manage Teacher and Student accounts safely.
  - Configure and monitor multi-provider LLM API keys, quotas, and RAG knowledge base indexing.
  - Ensure platform security, uptime, and auditability of sessions and AI usage.
- **Pain Points**:
  - Managing student enrollments manually every semester.
  - Single-provider AI outages or unexpected API cost spikes.
- **Technical Proficiency**: High (familiar with web admin panels, API keys, and basic system logs).

---

### 2.2 Persona 2: Teacher ("Bu Sari — Basic Electricity Teacher")
- **Role**: Grade X Phase E Basic Electricity Teacher, SMK Nasional Berbah
- **Goals**:
  - Create classes and generate unique class codes so students can self-register into the right cohort.
  - Organize curriculum-aligned learning modules, multimedia materials, and interactive simulations.
  - Create and manage multiple-choice assessments mapped to Learning Objectives.
  - Monitor student progress, assessment history, and class-wide analytics to identify struggling learners early.
- **Pain Points**:
  - Spending hours grading quizzes and compiling per-objective mastery reports.
  - Students arriving at physical lab sessions unprepared on basic circuit theory and safety (K3).
- **Technical Proficiency**: Medium (comfortable with web browsers, LMS tools, and spreadsheets).

---

### 2.3 Persona 3: Student ("Raka — Grade X Phase E Student")
- **Role**: Vocational High School Student (Grade X, Phase E, SMK Nasional Berbah)
- **Goals**:
  - Register easily using a teacher-provided class code.
  - Understand Basic Electricity concepts through clear modules, multimedia, and interactive circuit simulations.
  - Practice with MCQ assessments, get immediate deterministic scores, and understand *why* an answer was wrong via AI diagnostic feedback.
  - Ask the context-aware AI Tutor questions while studying, save notes/flashcards, and earn gamification milestones.
- **Pain Points**:
  - Hesitant to ask questions repeatedly in a crowded classroom.
  - Difficulty visualizing current, voltage, and resistance relationships from text alone.
- **Technical Proficiency**: Medium (smartphone-native, uses school lab PCs or personal devices).

---

## 3. Role-Based Permission Matrix (High-Level)

| Capability Area | Admin | Teacher | Student |
| :--- | :---: | :---: | :---: |
| User & Role Management | Full | View class roster | Self profile only |
| Class Creation & Class Code Generation | View / Audit | Create / Manage own classes | Join via class code |
| Curriculum Modules & Materials | Full | Create / Edit / Publish | Read / Complete |
| Interactive Electrical Simulations | Full | Assign / Preview | Interact / Experiment |
| MCQ Assessments & Question Bank | Full | Create / Edit / Publish | Attempt / View own history |
| Deterministic Scoring & Results | View | View class results | View own results |
| AI Tutor (RAG-Grounded) | Configure providers & KB | Preview / Use | Use in learning context |
| AI Diagnostic Feedback & Recommendations | View system metrics | View class diagnostics | View own feedback |
| Learning Analytics & Progress | System-wide | Class & student-level | Own progress & history |
| Notes & Flashcards | — | Optional preview | Create / Edit / Study own |
| Gamification (XP, Badges, Streaks) | Configure rules | View class leaderboard/badges | Earn / View own |
