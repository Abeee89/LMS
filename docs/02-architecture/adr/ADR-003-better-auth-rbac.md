# ADR-003: Better Auth with Server-Side RBAC & Class-Code Enrollment

- **Status**: Accepted
- **Date**: 2026-12-24
- **Ratified**: 2026-12-25 (C00-04 human approval)

## Context
Authentication must support three roles (`Admin`, `Teacher`, `Student`), Teacher-generated unique class codes, Student self-registration via class code, and secure session management (`FR-AUTH-001`–`005`).

## Decision
Use **Better Auth** with the Drizzle PostgreSQL adapter, extended with a `role` field and server-side class-code validation during student registration, paired with centralized server-side RBAC guards.

## Alternatives Considered
1. **Auth.js / NextAuth**: Flexible, but requires more custom wiring for credentials + custom registration hooks + Drizzle schema alignment.
2. **Custom JWT/Session Auth**: High security risk (password hashing, token rotation, CSRF, session revocation) compared to a battle-tested auth library.

## Trade-offs & Consequences
- **Pros**: Type-safe Drizzle integration, built-in secure cookie sessions, password hashing, and easy session invalidation on account deactivation.
- **Cons**: Team must follow Better Auth conventions for custom fields (`role`) and registration validation.
