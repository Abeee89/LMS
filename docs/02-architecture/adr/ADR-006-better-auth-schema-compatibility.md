# ADR-006: Better Auth Schema and Transaction Driver Compatibility

- **Status**: Accepted — human owner approval recorded 2026-12-27
- **Date**: 2026-12-26
- **Accepted**: 2026-12-27 (human owner form submission recorded in M02 approval record)
- **Owner**: `M02 / C02-01` — Authentication Architecture & Database Compatibility
- **Related**: `ADR-002`, `ADR-003`, `DEC-M01-02`, `DEC-M02-03`, `BLK-M01-03`

## Human Approval Record

- **Approval date**: 2026-12-27
- **Approval source**: Human owner response to the M02 gate-resolution prompt (form submission).
- **Accepted decisions**:
  1. Install and use `better-auth@1.7.32` with `@better-auth/drizzle-adapter@1.7.32`.
  2. Use `drizzle-orm/neon-serverless` with `@neondatabase/serverless` `Pool`, request-scoped and closed per request, with `transaction: true`.
  3. Accept the schema addendum: add `accounts` and `verifications`, add `sessions.updated_at`, add nullable `users.image`, and remove `users.password_hash` from the Drizzle model. Credential hashes live in `accounts.password` (Better Auth-owned).
  4. Keep `advanced.database.validateSchema` enabled and `advanced.database.generateId: "uuid"`.
  5. Keep `users.role` and `users.status` as server-only (`input: false`) additional fields.
- **Recorded scope limits**: no migration SQL has been generated or applied; no live Neon database validation was executed while `BLK-M01-03` remains open. Migration and live-DB work remain separately gated.

## Context

The approved foundation uses Neon PostgreSQL, Drizzle ORM, and the existing identity schema:

- `users` has `id` (UUID PK, `gen_random_uuid()`), `name`, unique `email`, `email_verified`, `password_hash` (`NOT NULL`, no default), `role`, `status`, `created_at`, and `updated_at`.
- `sessions` has `id` (UUID PK, `gen_random_uuid()`), `user_id` FK to `users.id` (`ON DELETE CASCADE`), unique `token`, `expires_at`, optional `ip_address`/`user_agent`, and `created_at`. It has no `updated_at`.
- `src/db/index.ts` uses `neon()` (HTTP) with `drizzle-orm/neon-http`; it cannot execute the interactive transactions needed by Better Auth's Drizzle adapter and atomic enrollment.
- The approved data dictionary and ERD define only `users` and `sessions`; they do not define Better Auth `account` or `verification` tables. `DEC-M01-02` is open.
- Better Auth version inspected for this proposal: `1.7.32` (`@better-auth/core`, `@better-auth/drizzle-adapter`).

Better Auth 1.7.32's Drizzle adapter validates its expected schema by default (`advanced.database.validateSchema !== false`), using the Drizzle schema object and `usePlural` to derive table names. A mismatch produces `SchemaMismatchError` findings, including missing tables, missing columns, and required columns that Better Auth does not write.

## Decision (accepted by human owner)

Accepted by the human owner on 2026-12-27 for `C02-02` implementation:

1. Install Better Auth with `@better-auth/drizzle-adapter` for the auth implementation.
2. Use a transaction-capable Drizzle driver for the auth database client: `drizzle-orm/neon-serverless` with `Pool` from the already-installed `@neondatabase/serverless` package. The existing `neon-http` database client may remain for non-transactional paths, but the auth adapter must use the transaction-capable client. Pool lifecycle in serverless request handlers must be bounded per request; do not hold a process-global WebSocket pool across requests.
3. Extend the schema only as explicitly approved in this ADR and a corresponding data-dictionary addendum. The proposed addenda are listed in §Proposed Schema Addenda; they are not implemented by this ADR.
4. Configure the Drizzle adapter with `provider: "pg"`, `schema` containing the mapped auth tables, `usePlural: false` (with explicit model names below), `transaction: true` (with the transaction-capable client), and keep schema validation enabled. Do not disable schema validation to hide a mismatch.
5. Retain `users.password_hash` only if the human owner approves it as a legacy/required constraint; see the password conflict below. The recommended alternative is to make it nullable or remove it from the Better Auth path, with a migration approved separately. Do not double-write passwords.

## Better Auth Model to Existing Schema Mapping

The table below maps Better Auth 1.7.32 default fields to the existing schema. `EXISTING` means present in `src/db/schema/identity.ts`; `MISSING` means absent and requires an approved schema addendum; `NOT MAPPED` means Better Auth does not require the existing column for the proposed credential flow.

| Better Auth model | Better Auth field | Existing table/column | Type / constraint observed | Disposition |
| :--- | :--- | :--- | :--- | :--- |
| `user` (`modelName: "users"`) | `id` | `users.id` | UUID PK, default `gen_random_uuid()` | `EXISTING`; use `advanced.database.generateId: "uuid"` or adapter default that accepts UUID-compatible IDs; verify on isolated DB |
| `user` | `name` | `users.name` | `varchar(120)`, NOT NULL | `EXISTING`; map field name `name` |
| `user` | `email` | `users.email` | `varchar(255)`, NOT NULL, UNIQUE | `EXISTING`; map field name `email` |
| `user` | `emailVerified` | `users.email_verified` | boolean NOT NULL default false | `EXISTING`; map `emailVerified` → `email_verified` |
| `user` | `image` | — | Missing | `MISSING`; add nullable `image text` either to `users` or to approved auth schema, or document an approved optional-field strategy; no silent omission |
| `user` | `createdAt` | `users.created_at` | timestamptz NOT NULL default now() | `EXISTING`; map `createdAt` → `created_at` |
| `user` | `updatedAt` | `users.updated_at` | timestamptz NOT NULL default now() | `EXISTING`; map `updatedAt` → `updated_at` |
| `user` | additional `role` | `users.role` | `user_role` NOT NULL default student | `EXISTING`; declare additional field with `input: false`, or exclude from Better Auth input and keep server-side only |
| `user` | additional `status` | `users.status` | `user_status` NOT NULL default active | `EXISTING`; declare additional field with `input: false`; enforce active status in server session checks |
| `session` (`modelName: "sessions"`) | `id` | `sessions.id` | UUID PK, default `gen_random_uuid()` | `EXISTING`; UUID strategy must be verified |
| `session` | `userId` | `sessions.user_id` | UUID FK `users.id`, ON DELETE CASCADE, NOT NULL | `EXISTING`; map `userId` → `user_id` |
| `session` | `token` | `sessions.token` | text NOT NULL UNIQUE | `EXISTING`; map `token` → `token`; Better Auth generates the session token and writes it as text |
| `session` | `expiresAt` | `sessions.expires_at` | timestamptz NOT NULL | `EXISTING`; map `expiresAt` → `expires_at` |
| `session` | `ipAddress` | `sessions.ip_address` | varchar(45), nullable | `EXISTING`; map `ipAddress` → `ip_address` |
| `session` | `userAgent` | `sessions.user_agent` | text, nullable | `EXISTING`; map `userAgent` → `user_agent` |
| `session` | `createdAt` | `sessions.created_at` | timestamptz NOT NULL default now() | `EXISTING`; map `createdAt` → `created_at` |
| `session` | `updatedAt` | — | Missing | `MISSING`; add `updated_at timestamptz NOT NULL` with an approved migration/default strategy; Better Auth writes it on session updates |
| `account` (`modelName: "accounts"`) | `id` | — | No table or columns in approved dictionary | `MISSING`; requires authorized `DEC-M01-02` addendum |
| `account` | `userId` | — | No table | `MISSING`; must reference `users.id` with `ON DELETE CASCADE` and index |
| `account` | `accountId` | — | No table | `MISSING`; credential account uses the user ID in Better Auth's credential flow; verify uniqueness/identity rule |
| `account` | `providerId` | — | No table | `MISSING`; credential provider is `"credential"` |
| `account` | `password` | — | No table; credential password hash is stored here by Better Auth | `MISSING`; do not map `users.password_hash` into this field; see conflict below |
| `account` | optional OAuth fields: `accessToken`, `refreshToken`, `idToken`, `accessTokenExpiresAt`, `refreshTokenExpiresAt`, `scope` | — | No table | `MISSING`; include in the approved addendum or explicitly define credential-only scope; Better Auth declares them optional |
| `account` | `createdAt`, `updatedAt` | — | No table | `MISSING`; add timestamps in the approved addendum |
| `verification` (`modelName: "verifications"`) | `id`, `identifier`, `value`, `expiresAt`, `createdAt`, `updatedAt` | — | No table in approved dictionary | `MISSING`; `DEC-M01-02` requires an explicit addendum or an approved documented exclusion with evidence that all enabled Better Auth flows do not need it. Core auth schema generation includes this table; do not leave it undefined by accident |

Existing `users.password_hash` is `text NOT NULL` with no default. Better Auth credential sign-up creates a `user` row and stores the hash in the credential `account.password`; it does not populate `users.password_hash`. Left unchanged, schema validation reports an unexpected required column and inserts fail because Better Auth never writes it. The two approved-by-decision options are:

- **Preferred (least surprise)**: remove/stop requiring `users.password_hash` for Better Auth users; migrate it to nullable or drop it in a separately approved migration, and use `accounts.password` as the sole credential hash.
- **Compatibility alternative**: keep the column only as nullable/legacy or provide an explicit approved database default or trigger; do not make Better Auth write two password hashes and do not bypass the adapter with hand-written credential writes.

The existing `sessions.token` is compatible with Better Auth's session token field in type and uniqueness. The current schema must add `sessions.updated_at` (and any approved indexes required by the generated auth schema) before runtime schema validation can pass.

## Approved Schema Addenda

The following addendum was approved by the human owner on 2026-12-27 and implemented in the Drizzle schema during `C02-02` Build. No migration has been generated or applied.

1. Authorize a `DEC-M01-02` addendum defining `accounts` and `verifications` (exact columns above, UUID/text IDs, foreign key `accounts.user_id → users.id ON DELETE CASCADE`, indexes/unique constraints, timestamps).
2. Add `users.image` as nullable text if profile images are accepted; otherwise record an explicit human-approved decision that the optional Better Auth field is not represented and document the adapter impact.
3. Add `sessions.updated_at timestamptz NOT NULL` with an approved migration strategy (existing rows need a backfill/default decision).
4. Resolve `users.password_hash` as described above; this is a hard compatibility blocker if left `NOT NULL` without a default and Better Auth remains the writer.
5. Keep existing `users.role` and `users.status` as database-only additional fields (`input: false`), not client-writable auth fields. Access checks must continue to enforce `users.status === "active"` server-side.
6. Do not add any enum, column, table, or migration in this proposal without the data-dictionary addendum and human approval.

## Driver and Transaction Decision

| Option | Transaction capability | Compatibility evidence | Proposed disposition |
| :--- | :---: | :--- | :--- |
| `drizzle-orm/neon-http` (current `src/db/index.ts`) | No interactive transactions | HTTP `neon()` query function; suitable for one-shot queries only; incompatible with Drizzle adapter `transaction: true` and atomic enrollment | **Reject for auth**; retain only for non-transactional existing paths if desired |
| `drizzle-orm/neon-serverless` with `@neondatabase/serverless` `Pool` | Yes, WebSocket-backed PostgreSQL transactions | No new package needed: `Pool` is exported by installed `@neondatabase/serverless@1.2.2`; `drizzle-orm@0.45.4` exports `neon-serverless`; `NeonSession.transaction()` is available; `Pool` requires WebSocket support and request-scoped lifecycle | **Recommended** for auth; approve explicit `transaction: true` and request-scoped pool lifecycle |
| `drizzle-orm/node-postgres` with `pg` | Yes | Requires adding `pg` dependency; not currently installed | **Not recommended** unless the human owner requires it |
| Disable transactions (`transaction: false`) | No | Hides atomicity failure and does not meet the registration/enrollment requirement | **Reject** |

For `@neondatabase/serverless` `Pool`, the package README states that WebSockets are used and that in serverless environments the `Pool` or `Client` must be connected, used, and closed within a single request handler; Node.js v21 and earlier need a WebSocket constructor supplied. Verify runtime WebSocket availability for the approved Next.js/Node deployment before implementation. Do not create a reusable process-global pool that leaks connections.

## Adapter and Auth Configuration Contract

The following configuration contract for `C02-02` was accepted by the human owner on 2026-12-27:

- `database: drizzleAdapter(authDb, { provider: "pg", schema: authSchema, usePlural: false, transaction: true })`.
- `authSchema` keys must match Better Auth's model names (`user`, `session`, `account`, `verification`), and each Drizzle table's property names must match the mapped Better Auth field names. The adapter looks up `schema[model]`, then accesses table properties via `getFieldName()`; Drizzle column names remain snake_case in SQL. Example shape: `const authSchema = { user: users, session: sessions, account: accounts, verification: verifications }`. Do not rely on `db._.fullSchema` alone; explicitly pass the mapped schema.
- Rename Drizzle properties in a mapping layer if the schema addendum uses snake_case properties, or configure Better Auth `fields` mappings consistently. Do not assume the adapter translates `emailVerified` to a Drizzle property named `email_verified`; the property must match the Better Auth field name or be explicitly mapped. The current `users`/`sessions` Drizzle tables use camelCase properties over snake_case SQL columns, which is compatible with the default Better Auth field names.
- Keep Better Auth's default `advanced.database.validateSchema` enabled. `validateSchema: false` is not approved; any use requires an explicit human decision and evidence that the schema remains safe.
- `advanced.database.generateId: "uuid"` is recommended for Better Auth-created IDs to match the existing UUID columns; confirm behavior with an isolated DB test before production. The Drizzle adapter reports `supportsUUIDs: true` for PostgreSQL; check generated IDs against `uuid().defaultRandom()` columns. Better Auth's credential lookup queries `account.accountId` with the user ID, so UUID generation must be consistent across user and account rows.
- `secret: authEnv.BETTER_AUTH_SECRET`, `baseURL: authEnv.BETTER_AUTH_URL`, and `trustedOrigins: [authEnv.APP_ORIGIN]`.
- `emailAndPassword.enabled: true` for credential authentication; no social providers are approved by this ADR.
- `advanced.defaultCookieAttributes: { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/" }`; do not enable cross-subdomain cookies; keep CSRF origin checking enabled. Better Auth defaults already use `HttpOnly`, `SameSite=Lax`, and production secure cookies, but the explicit contract must be retained and tested.
- Better Auth relational joins (for example user/session joins) expect Drizzle relation metadata under `db._.schema`; the current tables define no Drizzle `relations(...)` exports. If joins are enabled, either add approved Drizzle relation declarations in `C02-02` or verify that the adapter's fallback query path is used and tested; do not rely on `db.query` relations implicitly.
- Do not enable database-backed rate limiting in this ADR; `DEC-M02-04` remains open. Do not add any secondary-storage or rate-limit dependency.
- No hand-written password hashing, session-token minting, or direct `users.password_hash` writes; Better Auth owns credential hashing and session creation.
- The auth handler will be exposed by `src/app/api/auth/[...all]/route.ts` using `toNextJsHandler(auth)` only after `DEC-M02-02` approves the Next.js runtime baseline.

## Alternatives Considered

1. **Switch to a separate auth schema and duplicate user tables**: avoids legacy column conflicts but violates the approved single identity model and would require a larger data-dictionary change; not preferred.
2. **Use `neon-http` with transaction disabled**: avoids adding transaction support but breaks atomic registration/enrollment and violates the requirement for a transactional auth stack; rejected.
3. **Use `pg` with a new dependency**: provides transaction support but adds an unapproved package and connection-management burden; `@neondatabase/serverless` `Pool` is already installed; only choose if the human owner rejects WebSocket lifecycle constraints.
4. **Keep `users.password_hash` as the credential store and map it to `account.password`**: not directly supported by Better Auth's core model; would require custom adapter/hooks and risks schema validation failure or duplicate hashes; rejected unless specifically approved with a tested design.

## Trade-offs and Consequences

- **Pros**: keeps the approved Better Auth + Drizzle + Neon direction; explicit schema addenda make compatibility auditable; transaction-capable driver supports atomic student enrollment; no secrets enter client code.
- **Cons**: requires a new approved data-dictionary addendum and migration; changes the credential hash storage location; adds WebSocket pool lifecycle constraints in serverless deployment; runtime schema validation will fail until the schema addenda are implemented.
- **Reversibility**: medium-high for the driver/config; schema and credential-store changes require a migration and must not be made casually after users exist.
- **Approval gate**: Accepted by the human owner on 2026-12-27. See §Human Approval Record. Remaining limitation: live DB validation and migration application are still blocked by `BLK-M01-03` and `C01-04`.

## Verification Status

- Static inspection of `@better-auth/core@1.7.32` and `@better-auth/drizzle-adapter@1.7.32` package source confirms: default auth tables include `user`, `session`, `account`, and `verification`; Drizzle schema validation defaults to enabled and reports missing tables/columns and required columns Better Auth never writes; the Drizzle adapter accepts `schema`, `provider`, `usePlural`, and `transaction`.
- Offline validation executed during `C02-02`: Better Auth context creation, adapter schema check (`auth.$context` + `checkSchema()`), cookie attributes, trusted origin, and route-handler module resolution were exercised without a live database. See `C02-02-IMPLEMENTATION-REPORT.md` for exact commands/output.
- Live DB validation was not run: `BLK-M01-03` (isolated Neon dev/test database) remains open. No migration was generated or applied (`C01-04` not implemented).
