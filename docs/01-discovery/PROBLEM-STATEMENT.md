# Problem Statement

## 1. Context & Background

At **SMK Nasional Berbah**, Grade X (Phase E) students studying **Basic Electricity** must transition from general junior high school science to applied vocational electrical engineering concepts—such as electrical safety (K3), electrical quantities, Ohm's Law, Kirchhoff's Laws, series/parallel circuits, and measuring instruments.

*(Note: Specific school curriculum artifacts `AGENTS.md`, `docs/00-governance/`, and official CP/ATP documents were not present in the repository at discovery time and are flagged `[REQUIRING SCHOOL VALIDATION]` where referenced.)*

---

## 2. Core Problems

### 2.1 Abstract Concepts & Limited Lab Access (Students)
- **Problem**: Electrical phenomena (electron flow, potential difference, resistance, circuit behavior) are invisible and abstract when taught solely through static textbooks or slides.
- **Impact**: Students struggle to connect mathematical formulas (e.g., $V = I \times R$) to real circuit behavior, leading to misconceptions and low retention.
- **Lab Constraint**: Physical laboratory equipment, components, and supervised workshop time are finite, and improper wiring poses safety risks (short circuits, equipment damage).

### 2.2 Lack of Immediate, Personalized Guidance (Students)
- **Problem**: Outside classroom hours—or in large classes—students have no immediate, curriculum-accurate support when stuck on a concept or practice problem.
- **Impact**: Using unguided public AI chatbots risks hallucinated formulas, off-curriculum explanations, or direct answer-copying without conceptual understanding.

### 2.3 High Teacher Workload & Delayed Diagnostics (Teachers)
- **Problem**: Manually grading assessments, tracking which specific Learning Objectives each student has mastered, and giving individualized feedback across an entire class is time-consuming.
- **Impact**: Learning gaps are often discovered too late (after summative exams), and teachers lack granular visibility into class-wide misconceptions.

### 2.4 Fragmented Study Tools (Students & Teachers)
- **Problem**: Materials, quizzes, simulations, personal notes, and revision tools (flashcards) are typically scattered across separate platforms or paper handouts.
- **Impact**: Students lack a unified learning history and structured revision workflow, reducing study consistency.

---

## 3. Problem-to-Solution Mapping

| Problem Area | Affected Role | Platform Solution |
| :--- | :--- | :--- |
| Abstract electrical theory & limited lab time | Student, Teacher | Interactive electrical simulations linked to Learning Objectives (`FR-LEARN-005`). |
| Lack of safe, accurate after-hours tutoring | Student | Context-aware AI Tutor grounded via RAG in verified curriculum materials (`FR-AI-001`–`FR-AI-003`). |
| Manual grading & lack of objective-level visibility | Teacher | Deterministic MCQ assessment engine + teacher analytics dashboard (`FR-ASSESS-001`–`FR-ASSESS-004`, `FR-ADD-001`). |
| Generic feedback after tests | Student | AI-generated diagnostic feedback & personalized learning recommendations (`FR-AI-004`, `FR-AI-005`). |
| Disconnected study & low motivation | Student | Integrated notes, flashcards, learning history, and gamification (`FR-ADD-002`–`FR-ADD-005`). |
| Uncontrolled class enrollment | Teacher, Admin | Teacher-generated unique class codes for student registration + RBAC (`FR-AUTH-001`–`FR-AUTH-004`). |

---

## 4. Key Assumptions & Constraints

1. **Deterministic Scoring Boundary**: All formal/graded assessment scoring must be 100% deterministic (rule-based MCQ evaluation), never delegated to an LLM.
2. **No Fabricated Curriculum**: Official CP and ATP documents from SMK Nasional Berbah must be validated by the school before final content lock.
3. **Multi-Provider AI Resilience**: Relying on a single LLM provider creates availability and quota risks; the platform must support multiple LLM providers.
4. **School Device & Network Reality**: Students may access the platform from school computer labs, personal laptops, or mobile devices with varying bandwidth.
