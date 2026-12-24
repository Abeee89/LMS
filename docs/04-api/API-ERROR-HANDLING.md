# API Error Handling

## 1. Standard Error Response Envelope

All `/api/v1/*` error responses return a consistent JSON structure without leaking stack traces or SQL internals in production:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable error description.",
    "details": {
      "field": "classCode",
      "issue": "Class code must be 6-16 alphanumeric characters."
    },
    "requestId": "req_01J..."
  }
}
```

---

## 2. Canonical Error Codes

| HTTP Status | Error Code | When Used |
| :---: | :--- | :--- |
| `400` | `VALIDATION_ERROR` | Zod request body, query, or path param validation failure. |
| `400` | `INVALID_CLASS_CODE` | Class code does not exist, is inactive, expired, or at `max_uses`. |
| `401` | `UNAUTHORIZED` | Missing, expired, or invalid Better Auth session. |
| `403` | `FORBIDDEN` | Role not permitted, user suspended, or cross-class/ownership violation. |
| `404` | `NOT_FOUND` | Requested entity ID does not exist (or hidden due to isolation). |
| `409` | `CONFLICT` | Duplicate email, already enrolled, or cannot delete referenced question. |
| `409` | `ATTEMPT_ALREADY_SUBMITTED` | Re-submitting an already graded `assessment_attempts` record. |
| `429` | `RATE_LIMITED` | Rate limit exceeded; includes `Retry-After` response header. |
| `503` | `AI_PROVIDER_UNAVAILABLE` | Primary and all fallback LLM providers failed or timed out. |
| `500` | `INTERNAL_ERROR` | Unhandled server exception (logged with `requestId` for triage). |

---

## 3. Central Error Mapper (`handleApiError`)

Every Route Handler wraps execution in a central `handleApiError(err, requestId)` utility that:
1. Maps `ZodError` → `400 VALIDATION_ERROR`.
2. Maps `AppError` subclasses → corresponding HTTP status and `code`.
3. Logs `500` and `503` errors with structured context (`requestId`, `userId`, `route`, `stack`) via `logger.error()`, returning a sanitized message to the client.
