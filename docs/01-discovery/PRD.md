# Product Requirements Document (PRD)

## 1. Document Purpose & Scope

This PRD defines the **Functional Requirements (FR)** and **Non-Functional Requirements (NFR)** for the **AI-Powered Electrical Learning Platform** for **SMK Nasional Berbah (Grade X — Phase E, Subject: Basic Electricity)**.

- **Priority Legend**:
  - **P0 (Must Have)**: Core MVP requirement; platform cannot launch without it.
  - **P1 (Should Have)**: High-value capability targeted for core/near-term release.
  - **P2 (Could Have)**: Engagement and polish capability.

---

## 2. Functional Requirements

### A & B. User Roles & Authentication

#### `FR-AUTH-001`: Teacher-Generated Unique Class Code
- **Priority**: `P0`
- **User Role**: `Teacher`
- **Description**: Teachers can create classes and generate a unique, collision-free alphanumeric class code (e.g., 6–8 characters) for student enrollment, with the ability to regenerate or deactivate the code.
- **Acceptance Criteria**:
  1. Generating a class code produces a unique code not currently assigned to any other active class.
  2. Teacher can view, copy, regenerate (invalidating the old code), or disable the class code.
  3. Disabled or expired codes are rejected during student registration.
- **Dependencies**: `FR-AUTH-003`, `FR-AUTH-004`

#### `FR-AUTH-002`: Student Registration Using Class Code
- **Priority**: `P0`
- **User Role**: `Student`
- **Description**: Students register for an account by providing required profile details (name, email/username, password) and a valid Teacher-generated class code.
- **Acceptance Criteria**:
  1. Registration fails with a clear error message if the class code is invalid, expired, or disabled.
  2. Valid registration creates a `Student` account and automatically enrolls the student in the corresponding class.
  3. Duplicate email/username registration is prevented.
- **Dependencies**: `FR-AUTH-001`

#### `FR-AUTH-003`: Secure Session Management
- **Priority**: `P0`
- **User Role**: `Admin`, `Teacher`, `Student`
- **Description**: Users authenticate with credentials and maintain secure, time-bounded sessions with explicit logout and token/session invalidation.
- **Acceptance Criteria**:
  1. Passwords are stored using a strong salted one-way hash (never plaintext).
  2. Login issues an authenticated session (HTTP-only secure cookie or signed short-lived token with refresh/expiry).
  3. Logging out immediately invalidates the active session.
  4. Expired or tampered sessions redirect to login and return `401 Unauthorized` on API calls.
- **Dependencies**: None

#### `FR-AUTH-004`: Role-Based Permissions (RBAC)
- **Priority**: `P0`
- **User Role**: `Admin`, `Teacher`, `Student`
- **Description**: Every route, API endpoint, and UI action enforces strict Role-Based Access Control across `Admin`, `Teacher`, and `Student` roles.
- **Acceptance Criteria**:
  1. Students cannot access teacher assessment authoring, class code generation, or other students' private data (`403 Forbidden`).
  2. Teachers can only manage classes, modules, and assessments they own or are assigned to.
  3. Admins have system-wide user, role, and AI configuration access.
- **Dependencies**: `FR-AUTH-003`

#### `FR-AUTH-005`: Admin User & Role Management
- **Priority**: `P0`
- **User Role**: `Admin`
- **Description**: Admins can create Teacher accounts, view all users, update roles, and activate/deactivate accounts.
- **Acceptance Criteria**:
  1. Admin can create a `Teacher` account without requiring a class code.
  2. Deactivated users cannot log in and any active sessions are revoked.
- **Dependencies**: `FR-AUTH-003`, `FR-AUTH-004`

---

### C. Learning

#### `FR-LEARN-001`: Curriculum-Based Materials
- **Priority**: `P0`
- **User Role**: `Teacher`, `Student`, `Admin`
- **Description**: Learning content is structured around Grade X Phase E Basic Electricity curriculum units and tagged with CP/ATP references (`[REQUIRING SCHOOL VALIDATION]`).
- **Acceptance Criteria**:
  1. Each material item is linked to at least one Learning Objective (`LO-xxx`).
  2. Materials support rich structured text, formulas (e.g., Ohm's Law, Power), and downloadable/embedded references.
- **Dependencies**: `FR-LEARN-003`, `CURRICULUM-MAPPING.md`

#### `FR-LEARN-002`: Learning Modules
- **Priority**: `P0`
- **User Role**: `Teacher`, `Student`
- **Description**: Teachers organize materials, simulations, and assessments into ordered Learning Modules (with draft/published status) for their classes.
- **Acceptance Criteria**:
  1. Teachers can create, reorder, edit, and publish/unpublish modules.
  2. Students only see published modules for classes they are enrolled in.
  3. Each module displays estimated study time, completion status, and linked Learning Objectives.
- **Dependencies**: `FR-AUTH-004`, `FR-LEARN-001`

#### `FR-LEARN-003`: Learning Objectives Management
- **Priority**: `P0`
- **User Role**: `Teacher`, `Admin`, `Student`
- **Description**: Explicit Learning Objectives (`LO-xxx`) are defined, mapped to CP/ATP, and displayed at the top of modules, assessments, and simulations.
- **Acceptance Criteria**:
  1. Every Learning Objective has a unique ID, title, description, and CP/ATP mapping status (`Validated` or `REQUIRING SCHOOL VALIDATION`).
  2. Students can view the Learning Objectives for every module they open.
- **Dependencies**: None

#### `FR-LEARN-004`: Multimedia Content Support
- **Priority**: `P1`
- **User Role**: `Teacher`, `Student`
- **Description**: Modules support embedded multimedia including circuit diagrams, schematics, instructional videos, and downloadable PDFs/worksheets.
- **Acceptance Criteria**:
  1. Teachers can attach/embed images, diagrams, video links/uploads, and PDF documents within a module.
  2. Multimedia renders responsively on desktop and mobile browsers with alt-text/captions supported.
- **Dependencies**: `FR-LEARN-002`

#### `FR-LEARN-005`: Interactive Electrical Simulations
- **Priority**: `P0`
- **User Role**: `Student`, `Teacher`
- **Description**: Interactive browser-based electrical simulations allow students to manipulate circuit parameters (voltage, resistance, switches, series/parallel configurations) and observe real-time readings (ammeter, voltmeter, bulb/load state).
- **Acceptance Criteria**:
  1. Students can launch simulations directly from a linked Learning Module.
  2. Adjusting input parameters updates calculated circuit outputs (current, voltage, power, safety warnings) in real time using accurate electrical equations.
  3. Simulation completion/interaction events are logged to student learning history.
- **Dependencies**: `FR-LEARN-002`, `FR-LEARN-003`

---

### D. Assessment

#### `FR-ASSESS-001`: Multiple-Choice Questions (MCQ)
- **Priority**: `P0`
- **User Role**: `Teacher`, `Student`
- **Description**: Assessments consist of single-best-answer multiple-choice questions (typically 4–5 options) with optional circuit diagrams/formulas and an assigned Learning Objective (`LO-xxx`).
- **Acceptance Criteria**:
  1. Each question has a prompt, 4+ answer choices, exactly 1 designated correct option, and a linked Learning Objective.
  2. Students can select answers, navigate between questions, and submit the assessment.
- **Dependencies**: `FR-LEARN-003`

#### `FR-ASSESS-002`: Teacher Assessment Management
- **Priority**: `P0`
- **User Role**: `Teacher`
- **Description**: Teachers can create, edit, configure (time limit, passing threshold, max attempts, publish state), and delete MCQ assessments for their classes.
- **Acceptance Criteria**:
  1. Teachers can add/edit/remove questions in an assessment and assign each question to an `LO-xxx`.
  2. Draft assessments are hidden from students; published assessments appear in the enrolled class.
  3. Assessments with existing student submissions preserve historical submission snapshots if edited.
- **Dependencies**: `FR-AUTH-004`, `FR-ASSESS-001`

#### `FR-ASSESS-003`: Deterministic Scoring
- **Priority**: `P0`
- **User Role**: `Student`, `Teacher`
- **Description**: Assessment grading is 100% deterministic, rule-based comparison of student-selected MCQ options against the stored answer key—never computed by an LLM.
- **Acceptance Criteria**:
  1. Submitting identical answers to the same assessment version always yields the exact same score and per-question correctness result.
  2. Score calculation (total score, percentage, pass/fail, and per-LO accuracy) completes immediately upon submission.
- **Dependencies**: `FR-ASSESS-001`, `FR-ASSESS-002`

#### `FR-ASSESS-004`: Student Assessment History
- **Priority**: `P0`
- **User Role**: `Student`, `Teacher`
- **Description**: Students can view all past assessment attempts, scores, timestamps, and question-by-question review; teachers can view history for students in their classes.
- **Acceptance Criteria**:
  1. Student assessment history lists every completed attempt sorted by date with score and status.
  2. Opening a past attempt shows selected answers, correct answers (per teacher review policy), and linked Learning Objectives.
- **Dependencies**: `FR-ASSESS-003`

---

### E. AI Capabilities

#### `FR-AI-001`: Context-Aware AI Tutor
- **Priority**: `P0`
- **User Role**: `Student`, `Teacher`
- **Description**: An interactive AI Tutor sidebar/panel that automatically receives the student's current learning context (active module, Learning Objective, simulation state, or assessment review) to provide Socratic, curriculum-aligned explanations.
- **Acceptance Criteria**:
  1. AI Tutor requests include the active module/LO context metadata.
  2. Tutor guides the student step-by-step and refuses to simply leak answers during an active graded assessment attempt.
  3. Conversation history is preserved per user/session context.
- **Dependencies**: `FR-LEARN-002`, `FR-AI-002`, `FR-AI-003`

#### `FR-AI-002`: Multi-Provider LLM Abstraction
- **Priority**: `P0`
- **User Role**: `Admin`
- **Description**: The AI service layer supports multiple LLM providers (e.g., OpenAI, Google Gemini, Anthropic, or OpenAI-compatible endpoints) via a unified adapter with configurable primary and fallback routing.
- **Acceptance Criteria**:
  1. Admin can configure active LLM provider(s) and model identifiers without code changes.
  2. If the primary provider returns an error or times out, the platform automatically falls back to a configured secondary provider or returns a graceful degradation message.
- **Dependencies**: `FR-AUTH-005`

#### `FR-AI-003`: RAG-Based Knowledge Retrieval
- **Priority**: `P0`
- **User Role**: `Admin`, `Student`
- **Description**: AI Tutor and diagnostic responses retrieve relevant chunks from an indexed knowledge base of verified Basic Electricity curriculum documents before generating answers.
- **Acceptance Criteria**:
  1. Uploaded/approved curriculum materials are chunked, embedded, and indexed in the vector store.
  2. AI Tutor queries retrieve top-k relevant curriculum chunks filtered by subject/module when available.
  3. Responses include source/module references when grounded in retrieved documents, and state when information is outside the curriculum scope.
- **Dependencies**: `FR-LEARN-001`, `FR-AI-002`

#### `FR-AI-004`: AI-Generated Diagnostic Feedback
- **Priority**: `P1`
- **User Role**: `Student`, `Teacher`
- **Description**: After deterministic scoring completes, an AI service analyzes the student's incorrect answers and weak Learning Objectives to generate constructive, actionable diagnostic feedback.
- **Acceptance Criteria**:
  1. Diagnostic feedback is triggered only *after* `FR-ASSESS-003` deterministic scoring is saved.
  2. Feedback highlights specific misconception areas per weak `LO-xxx` and references relevant module sections.
  3. Diagnostic feedback never alters the deterministic score.
- **Dependencies**: `FR-ASSESS-003`, `FR-AI-002`, `FR-AI-003`

#### `FR-AI-005`: Personalized Learning Recommendations
- **Priority**: `P1`
- **User Role**: `Student`
- **Description**: Based on assessment results, objective mastery, and learning history, the platform recommends targeted next steps (modules to review, simulations to practice, or flashcards to study).
- **Acceptance Criteria**:
  1. Recommendations prioritize Learning Objectives where the student scored below the mastery threshold.
  2. Each recommendation links directly to an existing module, simulation, or practice quiz in the platform.
- **Dependencies**: `FR-ASSESS-004`, `FR-AI-004`, `FR-ADD-002`

---

### F. Additional Features

#### `FR-ADD-001`: Learning Analytics
- **Priority**: `P1`
- **User Role**: `Teacher`, `Admin`
- **Description**: Dashboards displaying class-wide and per-student metrics: average scores, Learning Objective mastery heatmaps, module/simulation completion rates, and assessment trends.
- **Acceptance Criteria**:
  1. Teachers can filter analytics by class, module, and Learning Objective.
  2. Students performing below threshold on an `LO-xxx` are flagged for teacher attention.
- **Dependencies**: `FR-ASSESS-003`, `FR-ADD-002`

#### `FR-ADD-002`: Student Progress Tracking
- **Priority**: `P0`
- **User Role**: `Student`, `Teacher`
- **Description**: Tracks and visualizes student completion across modules, simulations, and Learning Objectives (e.g., percentage complete and mastery status per `LO-xxx`).
- **Acceptance Criteria**:
  1. Completing a module, simulation, or passing an assessment updates the student's progress bar and LO mastery state.
  2. Progress persists across sessions.
- **Dependencies**: `FR-LEARN-002`, `FR-ASSESS-003`

#### `FR-ADD-003`: Learning History
- **Priority**: `P1`
- **User Role**: `Student`, `Teacher`
- **Description**: Chronological activity log of a student's learning events (modules viewed, simulations run, assessments taken, AI tutor sessions).
- **Acceptance Criteria**:
  1. Students can view their recent learning timeline and resume where they left off.
  2. Teachers can inspect a student's learning history within their class.
- **Dependencies**: `FR-AUTH-004`, `FR-ADD-002`

#### `FR-ADD-004`: Notes and Flashcards
- **Priority**: `P2`
- **User Role**: `Student`
- **Description**: Students can take personal study notes linked to modules and create/review flashcards (front/back with Basic Electricity terms/formulas) for spaced-repetition or self-testing.
- **Acceptance Criteria**:
  1. Students can create, edit, delete, and search their own notes and flashcards.
  2. Flashcards support a flip-card study mode with self-rating (e.g., "Need Review" / "Mastered").
- **Dependencies**: `FR-AUTH-003`, `FR-LEARN-002`

#### `FR-ADD-005`: Gamification
- **Priority**: `P2`
- **User Role**: `Student`, `Teacher`
- **Description**: Points (XP), achievement badges, and study streaks awarded for completing modules, running simulations, passing assessments, and reviewing flashcards.
- **Acceptance Criteria**:
  1. XP and badges are awarded deterministically based on defined learning milestones.
  2. Students can view their XP, badges, and streak on their profile/dashboard.
  3. Teachers can view class engagement/gamification summaries.
- **Dependencies**: `FR-ADD-002`

---

## 3. Non-Functional Requirements

| ID | Category | Requirement & Measurable Criteria |
| :--- | :--- | :--- |
| **NFR-PERF-001** | Performance | Standard API endpoints (auth, module fetch, assessment submit, progress) respond in **≤ 500 ms** at p95 under normal school lab load (up to 100 concurrent users). |
| **NFR-PERF-002** | Performance | Interactive electrical simulations render and update circuit calculations at **≥ 30 FPS** (calculation latency **< 50 ms** per parameter change). |
| **NFR-PERF-003** | Performance | AI Tutor streaming first-token latency **≤ 3 seconds** under normal provider conditions, with a **30-second** hard timeout before fallback. |
| **NFR-REL-001** | Reliability | Deterministic MCQ scoring accuracy must be **100%** reproducible (zero variance for identical submissions). |
| **NFR-REL-002** | Reliability | Multi-provider LLM failover activates within **≤ 5 seconds** of primary provider failure/timeout. |
| **NFR-SEC-001** | Security | Passwords hashed with bcrypt/Argon2 (cost factor ≥ 10); all traffic served over HTTPS/TLS in production. |
| **NFR-SEC-002** | Security | Strict RBAC enforcement on 100% of protected endpoints; unauthorized cross-role or cross-class data access returns `403 Forbidden`. |
| **NFR-SEC-003** | Security | LLM API keys stored encrypted/in server-side environment secrets only—never exposed to client browsers. |
| **NFR-USE-001** | Usability | Responsive UI supporting desktop (1280×800+) and mobile/tablet (360×640+) viewports for school labs and student phones. |
| **NFR-USE-002** | Accessibility | Core UI components meet WCAG 2.1 Level AA contrast ratios (≥ 4.5:1 for normal text) and keyboard navigation for assessments. |
| **NFR-MAINT-001** | Maintainability | Modular separation between curriculum data, deterministic assessment engine, simulation engine, and multi-provider AI/RAG service. |
