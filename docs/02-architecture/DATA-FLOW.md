# Data Flow Diagrams

## 1. Teacher Class Code & Student Registration Flow

```mermaid
sequenceDiagram
    actor T as Teacher
    actor S as Student
    participant API as Next.js Server + Better Auth
    participant CLS as Classroom Service
    participant DB as Neon PostgreSQL

    T->>API: POST /api/v1/classroom/classes (Create Class)
    API->>API: Verify Session & Role == "teacher"
    API->>CLS: createClassWithCode(teacherId, name)
    CLS->>DB: INSERT classes + unique class_code
    DB-->>T: Return Class + Unique Class Code

    S->>API: POST /api/auth/register (profile + classCode)
    API->>CLS: validateClassCode(classCode)
    CLS->>DB: SELECT class WHERE code = classCode AND active = true
    alt Invalid or Expired Code
        DB-->>S: 400 Bad Request ("Invalid class code")
    else Valid Code
        API->>DB: Create user (role="student") + INSERT class_enrollments
        DB-->>S: Set HTTP-only Session Cookie + Redirect to Student Dashboard
    end
```

---

## 2. Deterministic MCQ Assessment & Async AI Diagnostic Flow

```mermaid
sequenceDiagram
    actor S as Student
    participant UI as Quiz Runner UI
    participant API as Assessment API
    participant ENG as Deterministic MCQ Engine
    participant DB as Neon PostgreSQL
    participant DIAG as AI Diagnostic Service + RAG

    S->>UI: Submit MCQ Answers
    UI->>API: POST /api/v1/assessments/{id}/submit
    API->>API: Verify Session & Enrollment (RBAC)
    API->>ENG: scoreAttempt(assessmentId, answers)
    ENG->>DB: Fetch Answer Key + LO Mappings
    ENG->>ENG: Pure Deterministic Comparison (0% LLM)
    ENG->>DB: Save Attempt, Answers, Score, LO Accuracy
    DB-->>UI: 200 OK (Immediate Score <= 500ms)

    Note over API,DIAG: Decoupled Async / Non-Blocking Diagnostic Generation
    API-)DIAG: generateDiagnostics(attemptId)
    DIAG->>DB: Fetch Weak LOs + RAG pgvector Chunks
    DIAG->>DIAG: Call LLMGateway (Primary -> Fallback)
    DIAG->>DB: Save Diagnostic Report & Recommendations
    UI->>API: Poll/Fetch Diagnostic Feedback
    API-->>UI: Display AI Feedback & Recommended Modules/Simulations
```

---

## 3. Context-Aware AI Tutor (RAG + Multi-Provider LLM) Flow

```mermaid
sequenceDiagram
    actor S as Student
    participant UI as AI Tutor Drawer
    participant API as /api/v1/ai/tutor
    participant RAG as RAG Service (pgvector)
    participant GW as LLMGateway
    participant P1 as Primary LLM
    participant P2 as Fallback LLM

    S->>UI: Ask question (with active moduleId / loId / simState)
    UI->>API: POST /api/v1/ai/tutor (message + context)
    API->>API: Verify Session + Check Active-Assessment Guardrail
    API->>RAG: retrieveRelevantChunks(query, moduleId, topK=5)
    RAG-->>API: Curriculum Chunks + Source Citations
    API->>GW: streamText(systemPrompt + chunks + history + query)
    GW->>P1: Stream Request (timeout 30s)
    alt Primary Succeeds
        P1-->>UI: Stream Grounded Response + Citations
    else Primary Fails / Timeout
        GW->>P2: Automatic Failover Request
        P2-->>UI: Stream Grounded Response + Citations
    end
```

---

## 4. Interactive Electrical Simulation Flow

```mermaid
sequenceDiagram
    actor S as Student
    participant UI as Simulation Canvas (Client)
    participant SIM as Pure TS Circuit Engine (Client)
    participant API as /api/v1/simulations/events
    participant DB as Neon PostgreSQL

    S->>UI: Adjust Voltage (V) / Resistance (R) / Switch
    UI->>SIM: solveCircuit(circuitState)
    SIM-->>UI: Updated I, V, P, Safety State (< 50ms, >= 30 FPS)
    opt Milestone Reached (e.g., Simulation Completed)
        UI->>API: POST /api/v1/simulations/events
        API->>DB: Log simulation_run + update student progress & XP
    end
```
