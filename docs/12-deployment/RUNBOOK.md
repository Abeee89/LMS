# Operations Runbook

## 1. Routine Operational Procedures

### A. Rotate LLM Provider API Key
1. Generate new key in provider console (Gemini / OpenAI / Anthropic).
2. Update server env var in Vercel Project Settings (`Production` & `Preview`).
3. Trigger a zero-code redeploy and verify streaming on `/api/v1/ai/tutor` + `ai_request_logs`.
4. Revoke the old key at the provider console.

### B. Re-Order Primary / Fallback LLM Providers
1. Sign in as `Admin` → navigate to `/admin/ai-providers`.
2. Update `priority` order or toggle `isActive` (`PUT /api/v1/admin/ai-providers`).
3. Verify `audit_logs` records `AI_PROVIDER_UPDATED`.

### C. Re-Index RAG Knowledge Base (`knowledge_chunks`)
1. When curriculum materials are updated or embedding model changes:
2. Upload/re-sync documents via `/admin/knowledge-base` (`POST /api/v1/admin/knowledge-documents`).
3. Confirm atomic chunk replacement completed and test a sample query in `Tutor AI`.

### D. Deactivate Compromised User or Class Code
1. User: `Admin` sets `status = 'suspended'` on `/admin/users` (immediately deletes active `sessions`).
2. Class Code: `Teacher` regenerates/deactivates code on `/teacher/classes` (`POST /api/v1/classes/:id/codes`).

### E. Exam-Day Readiness Check (SMK Computer Lab)
1. Confirm `/api/v1/health` is `200 OK` and Neon compute auto-scaling is warm.
2. Verify assessment `status = 'published'` and `show_correct_after_submit` matches teacher policy.
3. Confirm `tutor-exam-guard` active-assessment lock is enabled.
