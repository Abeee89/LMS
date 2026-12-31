import { and, eq, sql } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import { classCodes, classMembers, classes } from "../../db/schema/index.ts";
import { ConflictError, InvalidClassCodeError, NotFoundError } from "../../lib/errors.ts";
import { generateClassCode } from "./class-codes.ts";

export interface EnrollInput {
  classCode: string;
  studentId: string;
}

export async function enrollWithClassCode(
  db: ServerDb,
  input: EnrollInput,
): Promise<{ classId: string; className: string; joinedAt: Date }> {
  return db.transaction(async (tx) => {
    const [codeRow] = await tx
      .select()
      .from(classCodes)
      .where(eq(classCodes.code, input.classCode))
      .for("update")
      .limit(1);

    if (
      !codeRow ||
      !codeRow.isActive ||
      (codeRow.expiresAt !== null && codeRow.expiresAt.getTime() <= Date.now()) ||
      (codeRow.maxUses !== null && codeRow.usedCount >= codeRow.maxUses)
    ) {
      throw new InvalidClassCodeError();
    }

    const [existing] = await tx
      .select()
      .from(classMembers)
      .where(
        and(
          eq(classMembers.classId, codeRow.classId),
          eq(classMembers.studentId, input.studentId),
        ),
      )
      .limit(1);

    if (existing && existing.status === "active") {
      throw new ConflictError("Anda sudah terdaftar di kelas ini.");
    }

    const [classRow] = await tx
      .select()
      .from(classes)
      .where(eq(classes.id, codeRow.classId))
      .limit(1);
    if (!classRow) {
      throw new NotFoundError("Kelas tidak ditemukan.");
    }

    await tx
      .insert(classMembers)
      .values({
        classId: codeRow.classId,
        studentId: input.studentId,
        joinedViaCodeId: codeRow.id,
        status: "active",
      })
      .onConflictDoUpdate({
        target: [classMembers.classId, classMembers.studentId],
        set: { status: "active", joinedViaCodeId: codeRow.id },
      });

    await tx
      .update(classCodes)
      .set({ usedCount: sql`${classCodes.usedCount} + 1` })
      .where(eq(classCodes.id, codeRow.id));

    const [member] = await tx
      .select()
      .from(classMembers)
      .where(
        and(
          eq(classMembers.classId, codeRow.classId),
          eq(classMembers.studentId, input.studentId),
        ),
      )
      .limit(1);

    return {
      classId: classRow.id,
      className: classRow.name,
      joinedAt: member?.joinedAt ?? new Date(),
    };
  });
}

export async function createClassCode(
  db: ServerDb,
  input: {
    classId: string;
    createdBy: string;
    maxUses?: number;
    expiresAt?: Date;
    deactivatePrevious?: boolean;
  },
): Promise<{ id: string; code: string; expiresAt: Date | null }> {
  return db.transaction(async (tx) => {
    if (input.deactivatePrevious) {
      await tx
        .update(classCodes)
        .set({ isActive: false })
        .where(
          and(eq(classCodes.classId, input.classId), eq(classCodes.isActive, true)),
        );
    }

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const code = generateClassCode();
      try {
        const [row] = await tx
          .insert(classCodes)
          .values({
            classId: input.classId,
            code,
            createdBy: input.createdBy,
            maxUses: input.maxUses ?? null,
            expiresAt: input.expiresAt ?? null,
          })
          .returning({ id: classCodes.id, code: classCodes.code, expiresAt: classCodes.expiresAt });
        return row;
      } catch {
        continue;
      }
    }

    throw new ConflictError("Gagal membuat kode kelas unik.");
  });
}
