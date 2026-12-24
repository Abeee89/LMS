# API Endpoint Specification: `[METHOD] /api/v1/<path>`

- **Linked FR(s)**: `FR-xxx`
- **Rate Limit Tier**: Standard (`120/min`) | AI (`20/min`) | Auth Strict (`10/min`)

## 1. Authorization & Ownership Rules
- **Allowed Roles**: `admin` | `teacher` | `student`
- **Isolation Check**: [e.g., `classes.teacher_id === session.user.id` or active `class_members`]

## 2. Request Contract (Zod)
- **Path / Query Params**: [...]
- **JSON Body**:
```json
{}
```

## 3. Response Contract (`200` / `201`)
```json
{
  "data": {}
}
```
- **Sensitive Field Redaction**: [Confirm `password_hash`, `is_correct`, API keys omitted.]

## 4. Error Cases & Audit Logging
| HTTP | Error Code | Trigger |
| :---: | :--- | :--- |
| `400` | `VALIDATION_ERROR` | |
| `403` | `FORBIDDEN` | |

- **Audit Event**: `[ACTION_NAME]` (if applicable)
