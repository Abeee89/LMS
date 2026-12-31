import { ForbiddenError, UnauthorizedError } from "../../lib/errors.ts";
import {
  requireClassMembership,
  requireClassOwner,
  requireRole,
  type SessionUser,
  type UserRole,
} from "../../lib/rbac.ts";
import type { SessionWithToken } from "./session.ts";

export function requireSessionToken(session: SessionWithToken | null | undefined): SessionWithToken {
  if (!session) {
    throw new UnauthorizedError();
  }
  return session;
}

export function requireRoleSession(
  session: SessionWithToken | null | undefined,
  roles: readonly UserRole[],
): SessionWithToken {
  const current = requireSessionToken(session);
  requireRole(current.user, roles);
  if (current.user.status !== "active") {
    throw new ForbiddenError("Akun Anda tidak aktif.");
  }
  return current;
}

export function requireOwnerSession(
  session: SessionWithToken | null | undefined,
  classRecord: { id: string; teacherId: string } | null | undefined,
): SessionWithToken {
  const current = requireSessionToken(session);
  requireClassOwner(current.user, classRecord);
  return current;
}

export function requireMemberSession(
  session: SessionWithToken | null | undefined,
  membership: { classId: string; studentId: string; status: "active" | "removed" } | null | undefined,
): SessionWithToken {
  const current = requireSessionToken(session);
  requireClassMembership(current.user, membership);
  return current;
}

export type { SessionUser };
