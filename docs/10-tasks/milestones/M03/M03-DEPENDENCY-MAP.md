# M03 Dependency Map

```mermaid
flowchart TD
    M02["M02 server foundation<br/>session · RBAC · errors · rate limit · CSRF · APIs"] --> C0301
    M02 --> C0302
    C0301["C03-01 Design System"] --> C0302["C03-02 Application Layout"]
    C0302 --> C0303["C03-03 Admin Dashboard"]
    C0302 --> C0304["C03-04 Teacher Dashboard"]
    C0303 --> C0304
    C0304 --> C0305["C03-05 Student Dashboard (NOT STARTED)"]
```

| Dependency | Type | State |
| :--- | :--- | :--- |
| `getServerSession` / `requireRoleSession` | M02 server code | present |
| `requireClassOwner` ownership scoping | M02 RBAC | present, used by teacher queries via `teacherId` filter |
| `classes`, `class_codes`, `class_members`, `users`, `learning_modules`, `learning_materials` | M01 schema | present |
| `audit_logs` (`C01-03C`) | M01 dependency | absent — Admin audit section deferred |
| `BLK-M01-03` isolated DB | infrastructure | OPEN — DB queries unverified at runtime |
| Assessment/progress data | later milestone | absent — Teacher/Student analytics deferred |

Parallelizable work: `C03-03` and `C03-04` are independent once `C03-02` exists.
