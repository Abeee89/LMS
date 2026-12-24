# AI Tutor Specification (`Tutor AI Listrik`)

## 1. Context-Awareness Model

Every request to `POST /api/v1/ai/tutor` runs through a server-side **Context Assembler** (`src/modules/ai-tutor/context.ts`) that enriches the prompt with five explicit context layers:

| Context Layer | Source | How the AI Tutor Uses It |
| :--- | :--- | :--- |
| **1. Current Learning Module** | `context.moduleId` → `learning_modules` + `learning_objectives` | Scopes explanations to the student's current module title, `LO-xxx` goal, and Grade X Phase E depth (avoids advanced calculus/university formulas). |
| **2. Current Material** | `context.materialId` → `learning_materials` | Injects the active material title/type (`text`, `diagram`, `video`, `pdf`) and summary so references like *"bagian contoh soal di atas"* resolve accurately. |
| **3. Current Simulation** | `context.simulationId` + sanitized `simSnapshot` (`inputState`, `computedOutput`, `k3Trip`) | Explains *why* the simulated circuit behaved that way (e.g., *"Karena hambatan diturunkan menjadi $2\ \Omega$ pada $12\ V$, arus naik menjadi $6\ A$ dan pengaman K3 memutus rangkaian"*). **Never recomputes circuit physics via LLM—reads deterministic engine outputs only.** |
| **4. Student Question** | `message` (1–2000 chars) + recent `ai_messages` window | Sanitized and wrapped in `<student_query>` delimiters; tracks multi-turn follow-up pronouns using the last `N = 8` conversation turns. |
| **5. Relevant Retrieved Knowledge** | `RAG` top-k chunks (`knowledge_chunks`) | Grounds definitions, SI units, formulas, and Indonesian vocational terms in teacher-approved curriculum documents with inline citations. |

---

## 2. Conversation History (`ai_conversations` & `ai_messages`)

- **Ownership**: Conversations are strictly scoped to `user_id === session.user.id` (`AUTH-RBAC.md`).
- **Sliding Context Window**: Only the most recent `8` turns (or `≤ 2,000` history tokens) are forwarded to `LLMGateway` to keep latency low (`≤ 3.0s` first-token) and prevent token bloat.
- **Persistence**: Both the user's message and the streamed assistant response (plus `citations` JSON and `provider_used`) are persisted after stream completion.

---

## 3. Pedagogical & Exam-Mode Behavior

- **Normal Learning Mode**: Socratic Indonesian guidance—explains principles step-by-step, relates formulas to workshop analogies, and suggests trying a simulation change.
- **Active Assessment Guardrail (`activeAssessmentAttemptId` is `in_progress`)**:
  - Server verifies attempt ownership and status.
  - Switches prompt template to `tutor-exam-guard`: the tutor **refuses** to solve specific quiz numbers or state option letters (`A`/`B`/`C`/`D`/`E`), explaining only general theory.
