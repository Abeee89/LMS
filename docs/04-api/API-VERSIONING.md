# API Versioning Policy

## 1. Strategy: URI Path Versioning (`/api/v1`)

- All application REST endpoints are prefixed with `/api/v1/`.
- Better Auth endpoints remain mounted at `/api/auth/*` per library convention.

## 2. Backwards-Compatible vs. Breaking Changes

- **Non-Breaking (Allowed within `v1`)**:
  - Adding new endpoints.
  - Adding optional request fields.
  - Adding new fields to response objects.
- **Breaking (Requires `v2`)**:
  - Removing or renaming existing response fields.
  - Changing field types or making optional request fields required.
  - Changing error `code` semantics.

## 3. Deprecation Lifecycle

If a `v1` endpoint is superseded by `v2`:
1. Responses from the deprecated `v1` endpoint include `Deprecation: true` and `Sunset: <HTTP-date>` headers.
2. Minimum 1 academic term overlap before retiring a deprecated version.
