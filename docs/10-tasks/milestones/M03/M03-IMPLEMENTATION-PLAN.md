# M03 Implementation Plan — Dashboard & UI Foundation

- **Milestone**: `M03` — Dashboard & UI Foundation (requested scope; roadmap correspondence recorded in `PREREQUISITE-VALIDATION.md` §3)
- **Plan date**: 2026-12-30
- **Authorized by**: human owner instruction "Fix the blockers, then build" (2026-12-30)
- **Status**: executed in the same session under that instruction; chapter records below reflect what was actually built and verified

## 1. Objective

Deliver a reusable design system, a role-aware application shell, and the Admin and Teacher dashboards on top of real server-side session/RBAC, with the Student dashboard explicitly deferred.

## 2. Prerequisite Resolution (as executed)

| Prerequisite | Resolution | Evidence |
| :--- | :--- | :--- |
| M02 server foundation missing (`C02-03`–`C02-06`) | Implemented session resolution, RBAC guards, typed errors, rate limiter, CSRF origin check, audit sanitizer, class-code/enrollment logic, `/api/v1/*` routes | `src/lib/{rbac,errors,rate-limit,csrf,http}.ts`, `src/modules/{auth,classroom,analytics}/*`, `src/app/api/v1/*` |
| Public sign-up enabled | `disableSignUp: true` by default; registration path passes `allowSignUp: true` internally | `src/lib/auth.ts` |
| Frontend baseline missing | Installed Tailwind 4, clsx, tailwind-merge, cva, lucide-react, motion, Radix Dialog, `@types/react`, vitest, jsdom; added `dev`/`build`/`test:ui` scripts; `tsconfig.json` gains `jsx`, DOM lib, `.tsx` include, `@/*` path | `package.json`, `tsconfig.json`, `postcss.config.mjs`, `next.config.ts` |
| M03 plan artifacts absent | Created (this file and siblings) | `docs/10-tasks/milestones/M03/M03-*.md` |
| Live DB unavailable (`BLK-M01-03`) | Remains OPEN; DB-backed behaviour verified by typecheck/unit tests only | `PREREQUISITE-VALIDATION.md` §2 |

## 3. Chapters

| Chapter | Scope | Status |
| :---: | :--- | :---: |
| `C03-01` | Design tokens and base UI primitives | IMPLEMENTED |
| `C03-02` | Application shell, role-aware navigation, protected layout | IMPLEMENTED |
| `C03-03` | Admin dashboard | IMPLEMENTED |
| `C03-04` | Teacher dashboard | IMPLEMENTED |
| `C03-05` | Student dashboard | NOT STARTED — deferred, not authorized |

## 4. Constraints Respected

- No new database schema, no migration, no `drizzle-kit push`.
- Deterministic server-side authorization; UI visibility never treated as authorization.
- User-facing copy and navigation labels are Indonesian.
- No secrets in source; all env parsing remains server-side.
