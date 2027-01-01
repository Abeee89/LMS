import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../../db/server.ts";
import { classMembers, classes, subjects, users } from "../../../../../db/schema/index.ts";
import { assertTrustedOrigin } from "../../../../../lib/csrf.ts";
import { NotFoundError, toErrorResponse, ValidationError } from "../../../../../lib/errors.ts";
import { recordAuditEvent } from "../../../../../modules/auth/audit.ts";
import {
  requireMemberSession,
  requireOwnerSession,
  requireRoleSession,
} from "../../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../../modules/auth/session.ts";
import {
  archiveClass,
  listActiveClassCodes,
  updateClassName,
} from "../../../../../modules/classroom/class-lifecycle.ts";
import { updateClassSchema, uuidSchema } from "../../../../../modules/classroom/validation.ts";

async function parseClassId(context: { params: Promise<{ classId: string }> }) {
  const { classId } = await context.params;
  if (!uuidSchema.safeParse(classId).success) {
    throw new ValidationError("ID kelas tidak valid.");
  }
  return classId;
}

export async function GET(
  request: Request,
  context: { params: Promise<{ classId: string }> },
) {
  try {
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher", "student"]);
    const classId = await parseClassId(context);

    const data = await withServerDb(async (db) => {
      const [classRow] = await db
        .select({
          id: classes.id,
          name: classes.name,
          academicYear: classes.academicYear,
          subjectId: classes.subjectId,
          teacherId: classes.teacherId,
          isActive: classes.isActive,
          createdAt: classes.createdAt,
          teacherName: users.name,
          subjectName: subjects.name,
        })
        .from(classes)
        .innerJoin(users, eq(users.id, classes.teacherId))
        .innerJoin(subjects, eq(subjects.id, classes.subjectId))
        .where(eq(classes.id, classId))
        .limit(1);
      if (!classRow) {
        throw new NotFoundError("Kelas tidak ditemukan.");
      }

      if (current.user.role === "student") {
        const [membership] = await db
          .select({
            classId: classMembers.classId,
            studentId: classMembers.studentId,
            status: classMembers.status,
          })
          .from(classMembers)
          .where(
            and(
              eq(classMembers.classId, classId),
              eq(classMembers.studentId, current.user.id),
            ),
          )
          .limit(1);
        requireMemberSession(session, membership);

        return {
          id: classRow.id,
          name: classRow.name,
          academicYear: classRow.academicYear,
          subjectId: classRow.subjectId,
          subjectName: classRow.subjectName,
          teacherName: classRow.teacherName,
          isActive: classRow.isActive,
          createdAt: classRow.createdAt.toISOString(),
        };
      }

      requireOwnerSession(session, classRow);
      const activeCodes = await listActiveClassCodes(db, classId);

      return {
        id: classRow.id,
        name: classRow.name,
        academicYear: classRow.academicYear,
        subjectId: classRow.subjectId,
        subjectName: classRow.subjectName,
        teacherId: classRow.teacherId,
        teacherName: classRow.teacherName,
        isActive: classRow.isActive,
        createdAt: classRow.createdAt.toISOString(),
        activeCodes,
      };
    });

    return Response.json({ data });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ classId: string }> },
) {
  try {
    assertTrustedOrigin(request);
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher"]);
    const classId = await parseClassId(context);
    const payload = updateClassSchema.parse(await request.json());

    const result = await withServerDb(async (db) => {
      const [classRow] = await db
        .select({
          id: classes.id,
          teacherId: classes.teacherId,
          name: classes.name,
          isActive: classes.isActive,
        })
        .from(classes)
        .where(eq(classes.id, classId))
        .limit(1);
      if (!classRow) {
        throw new NotFoundError("Kelas tidak ditemukan.");
      }

      requireOwnerSession(session, classRow);

      let name = classRow.name;
      if (payload.name !== undefined) {
        const updated = await updateClassName(db, classRow.id, payload.name);
        if (!updated) {
          throw new NotFoundError("Kelas tidak ditemukan.");
        }
        name = updated.name;
      }

      let isActive = classRow.isActive;
      if (payload.isActive === false) {
        const archived = await archiveClass(db, classRow.id);
        if (!archived) {
          throw new NotFoundError("Kelas tidak ditemukan.");
        }
        isActive = archived.isActive;
      }

      return { id: classRow.id, name, isActive };
    });

    const archived = payload.isActive === false;
    await recordAuditEvent({
      action: archived ? "CLASS_ARCHIVED" : "CLASS_UPDATED",
      actorId: current.user.id,
      targetId: result.id,
      metadata: { nameUpdated: payload.name !== undefined, archived },
    });

    return Response.json({ data: result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return toErrorResponse(new ValidationError("Data kelas tidak valid."));
    }
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
