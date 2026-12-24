# Authentication & Class-Code Enrollment Workflow

Covers `FR-AUTH-001` through `FR-AUTH-005`, [AUTH-RBAC.md](../04-api/AUTH-RBAC.md), and [API-SPEC.md](../04-api/API-SPEC.md).

```mermaid
sequenceDiagram
    actor T as Teacher
    actor S as Student
    participant UI as Next.js Auth UI (Indonesian)
    participant API as Better Auth + /api/v1
    participant DB as Neon PostgreSQL

    T->>API: POST /api/v1/classes + /codes
    API->>API: requireRole(["teacher", "admin"])
    API->>DB: INSERT classes & unique class_codes
    DB-->>T: Unique Class Code (e.g., SMKNB26A)

    S->>UI: Open /register & enter profile + classCode
    UI->>API: POST /api/v1/auth/register-student
    API->>API: Rate limit (10/min/IP) + Zod validate
    API->>DB: BEGIN TX: validate active class_code & capacity
    alt Code Invalid / Expired / Full
        DB-->>UI: 400 INVALID_CLASS_CODE (Indonesian message)
    else Code Valid
        API->>DB: INSERT users(student) + class_members + increment used_count + audit_logs
        DB-->>UI: 201 Created + HttpOnly Session Cookie
    end
```

## Failure & Security Guards
- **Account Deactivation**: `Admin` setting `status = 'inactive'` immediately deletes active `sessions` rows.
- **Cross-Class Isolation**: Enforced on every read/write via `class_members` or `classes.teacher_id`.
