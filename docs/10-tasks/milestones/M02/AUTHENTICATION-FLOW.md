# Milestone M02 Authentication & Registration Flows

> **Status**: Planning only. All flows are targets for approved Build chapters; nothing below is implemented.

## 1. Authentication Flow (Better Auth — target design)

```mermaid
sequenceDiagram
    actor U as User (Admin/Teacher/Student)
    participant C as Browser
    participant R as Next.js Route Handler / Server Action
    participant BA as Better Auth
    participant DB as Neon PostgreSQL

    U->>C: Submit email + password (/api/auth/sign-in/email)
    C->>R: POST credentials + Origin
    R->>R: Rate limit 10/min/IP + CSRF origin check
    R->>BA: signIn(email, password)
    BA->>DB: SELECT user by email
    alt invalid credentials
        BA-->>C: 401 UNAUTHORIZED (generic, no enumeration)
    else credentials valid
        BA->>DB: Check accounts/password hash (schema per ADR-006)
        alt user.status != 'active'
            BA-->>C: 403 FORBIDDEN (inactive/suspended)
        else active
            BA->>DB: INSERT sessions (token, expires_at, ip, user_agent)
            BA-->>C: 200 + Set-Cookie (HttpOnly, Secure in prod, SameSite=Lax)
        end
    end

    Note over C,DB: Logout: sign-out deletes sessions row and clears cookie.
```

## 2. Session Validation Flow (every protected request)

```mermaid
flowchart TD
    A[Protected route / Server Action] --> B{Session cookie present?}
    B -- No --> E401[401 UNAUTHORIZED]
    B -- Yes --> C[getServerSession: validate session row + expiry]
    C -- invalid/expired --> E401
    C -- valid --> D{users.status === 'active'?}
    D -- No --> E403[403 FORBIDDEN]
    D -- Yes --> F{requireRole allowed?}
    F -- No --> E403
    F -- Yes --> G{Ownership / class isolation?}
    G -- No --> E403
    G -- Yes --> H[Execute handler]
```

## 3. Student Registration & Enrollment Flow (target)

```mermaid
sequenceDiagram
    actor S as Student
    participant C as Browser
    participant API as POST /api/v1/auth/register-student
    participant LIM as Rate Limiter
    participant AUTH as Auth Service
    participant CLS as Classroom Service
    participant DB as Neon PostgreSQL

    S->>C: name, email, password, classCode
    C->>API: POST + Origin
    API->>LIM: 10/min/IP
    API->>API: CSRF origin check + Zod validation
    API->>CLS: validate class code (normalized uppercase)
    CLS->>DB: SELECT class_codes JOIN classes WHERE code, is_active, not expired, used_count < max_uses
    alt invalid/expired/inactive/full
        CLS-->>API: INVALID_CLASS_CODE
        API-->>S: 400 INVALID_CLASS_CODE (no account created)
    else valid
        API->>AUTH: createStudentAccount(name, email, password)
        AUTH->>DB: Better Auth password hash + INSERT user (role=student)
        API->>DB: BEGIN transaction: re-check code row FOR UPDATE, INSERT class_members, UPDATE used_count+1
        alt duplicate email
            DB-->>API: unique violation
            API-->>S: 409 CONFLICT
        else committed
            API->>DB: INSERT session
            API-->>S: 201 {user, enrolledClass} + Set-Cookie
        end
    end
```

## 4. Role-Based Authorization Flow (target)

```mermaid
flowchart TB
    REQ[Incoming request] --> SESS[getServerSession]
    SESS -->|none| U[401 UNAUTHORIZED]
    SESS -->|user inactive/suspended| F1[403 FORBIDDEN]
    SESS -->|active| ROLE{requireRole(session, allowedRoles)}
    ROLE -->|role not allowed| F1
    ROLE -->|allowed| OWN{Resource ownership / class isolation}
    OWN -->|teacher: class.teacher_id != session.user.id| F1
    OWN -->|student: no active class_members row| F1
    OWN -->|student: not own record| F1
    OWN -->|admin or owner or member| EXEC[Execute handler]
```

## 5. Planned Endpoint Touchpoints (from `API-SPEC.md`)

- Public: `POST /api/auth/sign-in/email`, `POST /api/v1/auth/register-student`
- Authenticated: `POST /api/auth/sign-out`, `GET/POST /api/v1/classes`, `POST /api/v1/classes/:classId/codes`, `POST /api/v1/enrollments`, `GET /api/v1/classes/:classId/members`
- Admin: `GET/POST/PATCH /api/v1/admin/users`

## 6. Approval Dependencies

- `C02-01` must produce `ADR-006` before Better Auth tables/driver/options are fixed.
- `DEC-M02-02` (Next.js runtime) gates the route handler flows above.
- `DEC-M02-04` gates the limiter store; `BLK-M01-03` gates live execution.
