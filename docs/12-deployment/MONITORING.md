# Monitoring & Observability

## 1. Telemetry Pillars

| Signal | Source | Tracked Metrics / Fields |
| :--- | :--- | :--- |
| **Health Probe** | `GET /api/v1/health` | HTTP `200`, DB connectivity latency, `pgvector` extension check |
| **Structured App Logs** | Pino JSON logger (`src/lib/logger.ts`) | `requestId`, `route`, `method`, `statusCode`, `durationMs`, `userId` (never passwords/keys/tokens) |
| **AI Telemetry** | `ai_request_logs` | `provider`, `model`, `promptVersion`, `inputTokens`, `outputTokens`, `latencyMs`, `firstTokenMs`, `fallbackUsed`, `status` |
| **Security Audit** | `audit_logs` | Role changes, user deactivations, class-code events, assessment submissions |
| **Infra Metrics** | Vercel Analytics + Neon Console | Edge function errors, p95 latency, DB CPU/connections |

---

## 2. Alert Thresholds

| Condition | Threshold | Action |
| :--- | :--- | :--- |
| **Health Check Failure** | 2 consecutive failed probes (`5xx`) | Trigger `SEV-1` alert to Technical Lead |
| **API 5xx Error Spike** | `> 1%` of requests over 5 min | Inspect Pino logs by `requestId` (`INCIDENT-RESPONSE.md`) |
| **LLM Fallback Rate** | `fallbackUsed > 20%` over 15 min | Check primary LLM quota/status; swap priority in `/admin/ai-providers` |
| **Total AI Outage** | `503 AI_PROVIDER_UNAVAILABLE` > 5% | Verify all provider keys/quotas; confirm core LMS & MCQ grading unaffected |
| **API Latency Degradation** | p95 `> 500 ms` sustained 10 min | Check Neon slow queries / connection saturation |
