# Module Specification: `src/modules/<module-name>`

- **Module Owner**: `<module-name>` (see `docs/02-architecture/MODULE-MAP.md`)
- **Milestone**: `MXX`

## 1. Responsibilities & Boundaries
- **In-Scope Responsibilities**: [...]
- **Forbidden Cross-Module Actions**: [Must not directly query/mutate tables owned by other modules.]

## 2. Owned Database Tables
- `[table_1]`, `[table_2]`

## 3. Public Service Interface
```typescript
// Exported typed service functions & Zod input/output contracts
```

## 4. Allowed Dependencies & Side Effects
- **Imports From**: [...]
- **Emitted Side Effects / Audit Logs**: [...]

## 5. Error Handling & Unit Test Plan
- **AppError Mappings**: [...]
- **Vitest Suites**: [...]
