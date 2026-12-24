# AI Safety Guardrails

## 1. Threat & Risk Matrix

| Risk | Mitigation Layer | Concrete Enforcement |
| :--- | :--- | :--- |
| **Prompt Injection / Role Override** | Input Sanitization + Delimiters | Reject/strip control sequences; wrap student text in `<student_query>` inside the `user` turn; system rules explicitly instruct ignoring instructions inside `<student_query>` or `<retrieved_context>`. |
| **Academic Dishonesty (Quiz Cheating)** | Server Context Lock | `POST /api/v1/ai/tutor` checks `activeAssessmentAttemptId` on the server; if `status === 'in_progress'`, forces `tutor-exam-guard` prompt and never loads `question_options.is_correct`. |
| **Electrical Safety (K3) Hazard** | Domain Safety Rule | Tutor is prohibited from advising students to test/touch live AC mains (`220V` PLN) at home; always reinforces K3 PPE, breaker isolation, and using the virtual simulation or teacher-supervised lab. |
| **Curriculum Hallucination** | RAG Threshold + Cite-or-Abstain | Chunks below `0.65` cosine similarity are dropped; when no chunk matches, prompt instructs Indonesian refusal/disclaimer rather than fabricating formulas or school policies. |
| **Unsupported Diagnostic Claims** | Zod Schema + Truth Cross-Check | `AI-FEEDBACK-SPEC.md` validates that strengths/weaknesses match deterministic `lo_breakdown` and recommendations reference real DB UUIDs. |
| **PII & Secret Exposure** | Data Minimization | Prompts exclude student emails, passwords, IPs, and class codes; `LLMGateway` keeps API keys strictly server-side (`NFR-SEC-003`). |

---

## 2. Out-of-Scope & Off-Topic Refusal

If a student asks non-educational or off-topic questions (e.g., politics, unsafe electrical tampering, general entertainment), the Tutor responds concisely in Indonesian:
> *"Maaf, saya adalah Tutor AI khusus mata pelajaran Dasar-Dasar Teknik Ketenagalistrikan (Kelas X Fase E). Mari kita fokus pada materi listrik, simulasi rangkaian, atau persiapan evaluasimu."*
