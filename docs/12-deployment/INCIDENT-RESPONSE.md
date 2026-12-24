# Incident Response Plan

## 1. Severity Classification

| Level | Definition | Target Response |
| :---: | :--- | :---: |
| **SEV-1** | Platform down, DB unreachable, suspected RBAC/`is_correct` answer-key leak, or data corruption | `< 15 min` |
| **SEV-2** | All LLM providers failing (`503`), slow p95 `> 2s`, or broken quiz submission flow | `< 1 hour` |
| **SEV-3** | Single LLM provider degraded (fallback handling traffic) or single non-critical UI bug | `< 4 hours` |
| **SEV-4** | Minor visual/copy issue | Next planned chapter |

---

## 2. Containment Playbooks

1. **Suspected Answer-Key (`is_correct`) or RBAC Leak (`SEV-1`)**:
   - Immediately unpublish affected assessment or hotfix route guard; revoke active sessions if privilege escalation occurred; inspect `audit_logs` and Pino request logs; notify SMK teacher coordinator.
2. **Primary LLM Outage (`SEV-3` → `SEV-2` if all fail)**:
   - Confirm automatic `LLMGateway` failover to secondary provider; if all providers fail, verify core LMS, simulations, and deterministic MCQ grading remain online (`FR-ASSESS-003` unaffected) and post Indonesian maintenance notice.
3. **Neon Database Degradation / Accidental Data Loss (`SEV-1`)**:
   - Follow [BACKUP-RESTORE.md](./BACKUP-RESTORE.md) PITR restore workflow on an isolated branch before promoting.
4. **Prompt Injection / Abuse Burst (`SEV-2`)**:
   - Tighten rate limit / suspend abusive account (`RUNBOOK.md`), inspect `ai_request_logs`, and patch guardrail patterns.

---

## 3. Post-Incident Review Template
- **Incident ID & Date**, **Severity**, **Duration**, **Root Cause**, **Student/Teacher Impact**, **Corrective Actions (with Milestone Task IDs)**.
