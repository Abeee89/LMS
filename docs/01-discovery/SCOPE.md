# Project Scope

## 1. In-Scope (Target Release: Grade X — Phase E, SMK Nasional Berbah)

### 1.1 User Management & Access Control
- Three roles: `Admin`, `Teacher`, `Student` with strict RBAC (`FR-AUTH-004`).
- Teacher-generated unique class codes (`FR-AUTH-001`) and student self-registration via class code (`FR-AUTH-002`).
- Secure session management (`FR-AUTH-003`) and Admin user management (`FR-AUTH-005`).

### 1.2 Curriculum & Interactive Learning
- Curriculum-aligned Learning Modules (`FR-LEARN-002`) and Learning Objectives (`FR-LEARN-003`) for Basic Electricity.
- Structured curriculum materials (`FR-LEARN-001`) and multimedia embeds (`FR-LEARN-004`).
- Browser-based interactive electrical simulations (`FR-LEARN-005`) covering foundational DC/AC and measurement concepts.

### 1.3 Deterministic Assessment
- Multiple-choice question (MCQ) assessments (`FR-ASSESS-001`) managed by Teachers (`FR-ASSESS-002`).
- 100% deterministic, rule-based scoring (`FR-ASSESS-003`) and student/teacher assessment history (`FR-ASSESS-004`).

### 1.4 AI & RAG Capabilities
- Context-aware AI Tutor (`FR-AI-001`) grounded via RAG (`FR-AI-003`) on approved curriculum materials.
- Multi-provider LLM adapter with fallback (`FR-AI-002`).
- Post-assessment AI diagnostic feedback (`FR-AI-004`) and personalized learning recommendations (`FR-AI-005`).

### 1.5 Analytics & Study Engagement
- Student progress tracking (`FR-ADD-002`), learning history (`FR-ADD-003`), and teacher/admin learning analytics (`FR-ADD-001`).
- Student notes & flashcards (`FR-ADD-004`) and gamification (`FR-ADD-005`).

---

## 2. Out-of-Scope (Explicit Exclusions)

To keep scope focused and protect academic integrity:
1. **Non-MCQ Auto-Grading**: Free-text essay grading or open-ended AI grading for formal scores is excluded; all graded assessments use deterministic MCQ scoring.
2. **Other Subjects / Grade Levels**: Subjects outside Grade X Phase E Basic Electricity at SMK Nasional Berbah are out of scope for this release.
3. **Native Mobile Apps (iOS/Android)**: Delivery is a responsive web application; native mobile binaries are out of scope.
4. **External LMS / Dapodik / E-Rapor Integration**: Automated gradebook sync with external government/school ERP systems is out of scope for initial release (CSV/report export may be considered later).
5. **Hardware IoT / Physical Lab Integration**: Live microcontroller/sensor streaming from physical lab benches is out of scope.
6. **Fabricated Official Curriculum**: Official CP/ATP text will not be invented; unverified references remain tagged `[REQUIRING SCHOOL VALIDATION]`.

---

## 3. Key Risks & Mitigations

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| Official CP/ATP documents delayed from school | Content alignment uncertainty | Tag draft mappings `[REQUIRING SCHOOL VALIDATION]` and design flexible LO-to-CP metadata. |
| LLM API outage or quota exhaustion | AI Tutor / Diagnostics unavailable | Multi-provider LLM abstraction with automatic fallback (`FR-AI-002`). |
| AI Tutor hallucinating electrical formulas | Student misconceptions | Strict RAG grounding (`FR-AI-003`) + citation/context scoping + teacher-reviewed knowledge base. |
| Students using AI Tutor to cheat on quizzes | Invalidated assessment results | Context-aware guardrails block direct answer generation during active graded attempts (`FR-AI-001`). |
