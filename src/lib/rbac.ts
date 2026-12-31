import {
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from "./errors.ts";

export const USER_ROLES = ["admin", "teacher", "student"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const USER_STATUSES = ["active", "inactive", "suspended"] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface ClassOwnershipRecord {
  id: string;
  teacherId: string;
}

export interface ClassMembershipRecord {
  classId: string;
  studentId: string;
  status: "active" | "removed";
}

export function requireSessionUser(session: SessionUser | null | undefined): SessionUser {
  if (!session) {
    throw new UnauthorizedError();
  }
  return session;
}

export function requireRole(
  session: SessionUser | null | undefined,
  allowedRoles: readonly UserRole[],
): SessionUser {
  const user = requireSessionUser(session);
  if (user.status !== "active") {
    throw new ForbiddenError("Akun Anda tidak aktif.");
  }
  if (!allowedRoles.includes(user.role)) {
    throw new ForbiddenError();
  }
  return user;
}

export function requireClassOwner(
  session: SessionUser | null | undefined,
  classRecord: ClassOwnershipRecord | null | undefined,
): SessionUser {
  const user = requireSessionUser(session);
  if (user.status !== "active") {
    throw new ForbiddenError("Akun Anda tidak aktif.");
  }
  if (!classRecord) {
    throw new NotFoundError();
  }
  if (user.role === "admin") {
    return user;
  }
  if (user.role !== "teacher" || classRecord.teacherId !== user.id) {
    throw new ForbiddenError();
  }
  return user;
}

export function requireClassMembership(
  session: SessionUser | null | undefined,
  membership: ClassMembershipRecord | null | undefined,
): SessionUser {
  const user = requireSessionUser(session);
  if (user.status !== "active") {
    throw new ForbiddenError("Akun Anda tidak aktif.");
  }
  if (user.role === "admin") {
    return user;
  }
  if (
    user.role !== "student" ||
    !membership ||
    membership.status !== "active" ||
    membership.studentId !== user.id
  ) {
    throw new ForbiddenError();
  }
  return user;
}

export function requireSelf(
  session: SessionUser | null | undefined,
  userId: string,
): SessionUser {
  const user = requireSessionUser(session);
  if (user.status !== "active") {
    throw new ForbiddenError("Akun Anda tidak aktif.");
  }
  if (user.id !== userId && user.role !== "admin") {
    throw new ForbiddenError();
  }
  return user;
}
