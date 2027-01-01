import { and, eq, sql } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import { classCodes, classMembers, classes } from "../../db/schema/index.ts";
import { ConflictError, InvalidClassCodeError } from "../../lib/errors.ts";
import { normalizeClassCode } from "./class-codes.ts";

export interface EnrollInput {
  classCode: string;
  studentId: string;
}

export interface ClassCodeUsabilityState {
  isActive: boolean;
  expiresAt: Date | null;
  maxUses: number | null;
  usedCount: number;
}

export type MembershipAction = "create" | "reactivate" | "conflict";

export function isClassCodeUsable(
  code: ClassCodeUsabilityState,
  now: number = Date.now(),
): boolean {
  if (!code.isActive) return false;
  if (code.expiresAt !== null && code.expiresAt.getTime() <= now) return false;
  if (code.maxUses !== null && code.usedCount >= code.maxUses) return false;
  return true;
}

export function decideMembershipAction(
  existing: { status: string } | null | undefined,
): MembershipAction {
  if (!existing) return "create";
  return existing.status === "active" ? "conflict" : "reactivate";
}

export async function enrollWithClassCode(
  db: ServerDb,
  input: EnrollInput,
): Promise<{ classId: string; className: string; joinedAt: Date }> {
  const normalizedCode = normalizeClassCode(input.classCode);

  return db.transaction(async (tx) => {
    const [codeRow] = await tx
      .select()
      .from(classCodes)
      .where(eq(classCodes.code, normalizedCode))
      .for("update")
      .limit(1);

    if (!codeRow || !isClassCodeUsable(codeRow)) {
      throw new InvalidClassCodeError();
    }

    const [classRow] = await tx
      .select({ id: classes.id, name: classes.name, isActive: classes.isActive })
      .from(classes)
      .where(eq(classes.id, codeRow.classId))
      .limit(1);
    if (!classRow || !classRow.isActive) {
      throw new InvalidClassCodeError();
    }

    const [existing] = await tx
      .select({ id: classMembers.id, status: classMembers.status })
      .from(classMembers)
      .where(
        and(
          eq(classMembers.classId, codeRow.classId),
          eq(classMembers.studentId, input.studentId),
        ),
      )
      .limit(1);

    const action = decideMembershipAction(existing);
    if (action === "conflict") {
      throw new ConflictError("Anda sudah terdaftar di kelas ini.");
    }

    let joinedAt: Date;
    if (action === "create") {
      const [inserted] = await tx
        .insert(classMembers)
        .values({
          classId: codeRow.classId,
          studentId: input.studentId,
          joinedViaCodeId: codeRow.id,
          status: "active",
        })
        .onConflictDoNothing({
          target: [classMembers.classId, classMembers.studentId],
        })
        .returning({ joinedAt: classMembers.joinedAt });
      if (!inserted) {
        throw new ConflictError("Anda sudah terdaftar di kelas ini.");
      }
      joinedAt = inserted.joinedAt;
    } else {
      const [reactivated] = await tx
        .update(classMembers)
        .set({
          status: "active",
          joinedViaCodeId: codeRow.id,
          joinedAt: new Date(),
        })
        .where(
          and(
            eq(classMembers.classId, codeRow.classId),
            eq(classMembers.studentId, input.studentId),
            eq(classMembers.status, "removed"),
          ),
        )
        .returning({ joinedAt: classMembers.joinedAt });
      if (!reactivated) {
        throw new ConflictError("Anda sudah terdaftar di kelas ini.");
      }
      joinedAt = reactivated.joinedAt;
    }

    await tx
      .update(classCodes)
      .set({ usedCount: sql`${classCodes.usedCount} + 1` })
      .where(eq(classCodes.id, codeRow.id));

    return {
      classId: classRow.id,
      className: classRow.name,
      joinedAt,
    };
  });
}
