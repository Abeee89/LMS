import { and, desc, eq } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import { classCodes, classes } from "../../db/schema/index.ts";
import { ConflictError } from "../../lib/errors.ts";
import { generateClassCode } from "./class-codes.ts";

type Transaction = Parameters<Parameters<ServerDb["transaction"]>[0]>[0];

interface InsertClassCodeInput {
  classId: string;
  createdBy: string;
  maxUses?: number;
  expiresAt?: Date;
}

interface CreatedClassCode {
  id: string;
  code: string;
  expiresAt: Date | null;
}

const MAX_CODE_ATTEMPTS = 5;

async function insertUniqueClassCode(
  tx: Transaction,
  input: InsertClassCodeInput,
): Promise<CreatedClassCode> {
  for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt += 1) {
    const code = generateClassCode();
    const [row] = await tx
      .insert(classCodes)
      .values({
        classId: input.classId,
        code,
        createdBy: input.createdBy,
        maxUses: input.maxUses ?? null,
        expiresAt: input.expiresAt ?? null,
      })
      .onConflictDoNothing({ target: classCodes.code })
      .returning({ id: classCodes.id, code: classCodes.code, expiresAt: classCodes.expiresAt });
    if (row) {
      return row;
    }
  }

  throw new ConflictError("Gagal membuat kode kelas unik.");
}

export async function createClassWithInitialCode(
  db: ServerDb,
  input: {
    name: string;
    subjectId: string;
    academicYear: string;
    teacherId: string;
  },
): Promise<{ id: string; name: string; initialClassCode: { id: string; code: string } }> {
  return db.transaction(async (tx) => {
    const [created] = await tx
      .insert(classes)
      .values({
        name: input.name,
        subjectId: input.subjectId,
        academicYear: input.academicYear,
        teacherId: input.teacherId,
      })
      .returning({ id: classes.id, name: classes.name });

    const code = await insertUniqueClassCode(tx, {
      classId: created.id,
      createdBy: input.teacherId,
    });

    return {
      id: created.id,
      name: created.name,
      initialClassCode: { id: code.id, code: code.code },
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
): Promise<CreatedClassCode> {
  return db.transaction(async (tx) => {
    if (input.deactivatePrevious) {
      await tx
        .update(classCodes)
        .set({ isActive: false })
        .where(
          and(eq(classCodes.classId, input.classId), eq(classCodes.isActive, true)),
        );
    }

    return insertUniqueClassCode(tx, {
      classId: input.classId,
      createdBy: input.createdBy,
      maxUses: input.maxUses,
      expiresAt: input.expiresAt,
    });
  });
}

export async function updateClassName(
  db: ServerDb,
  classId: string,
  name: string,
): Promise<{ id: string; name: string } | undefined> {
  const [updated] = await db
    .update(classes)
    .set({ name })
    .where(eq(classes.id, classId))
    .returning({ id: classes.id, name: classes.name });
  return updated;
}

export async function archiveClass(
  db: ServerDb,
  classId: string,
): Promise<{ id: string; isActive: boolean } | undefined> {
  const [updated] = await db
    .update(classes)
    .set({ isActive: false })
    .where(eq(classes.id, classId))
    .returning({ id: classes.id, isActive: classes.isActive });
  return updated;
}

export async function listActiveClassCodes(
  db: ServerDb,
  classId: string,
): Promise<
  Array<{
    id: string;
    code: string;
    maxUses: number | null;
    usedCount: number;
    expiresAt: string | null;
    createdAt: string;
  }>
> {
  const rows = await db
    .select({
      id: classCodes.id,
      code: classCodes.code,
      maxUses: classCodes.maxUses,
      usedCount: classCodes.usedCount,
      expiresAt: classCodes.expiresAt,
      createdAt: classCodes.createdAt,
    })
    .from(classCodes)
    .where(and(eq(classCodes.classId, classId), eq(classCodes.isActive, true)))
    .orderBy(desc(classCodes.createdAt));

  return rows.map((row) => ({
    id: row.id,
    code: row.code,
    maxUses: row.maxUses,
    usedCount: row.usedCount,
    expiresAt: row.expiresAt ? row.expiresAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
  }));
}
