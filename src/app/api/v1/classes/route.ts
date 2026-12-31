import { and, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../db/server.ts";
import {
  classMembers,
  classes,
  subjects,
  users,
} from "../../../../db/schema/index.ts";
import { assertTrustedOrigin } from "../../../../lib/csrf.ts";
import { applyRateLimit } from "../../../../lib/http.ts";
import { NotFoundError, toErrorResponse, ValidationError } from "../../../../lib/errors.ts";
import { createRateLimiter, CLASS_CODE_RATE_LIMIT, getDefaultRateLimitStore } from "../../../../lib/rate-limit.ts";
import { requireRoleSession } from "../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../modules/auth/session.ts";
import { createClassCode } from "../../../../modules/classroom/enrollment.ts";
import { createClassSchema } from "../../../../modules/classroom/validation.ts";

const codeLimiter = createRateLimiter({
  ...CLASS_CODE_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

export async function GET(request: Request) {
  try {
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher", "student"]);
    const url = new URL(request.url);
    const academicYear = url.searchParams.get("academicYear");

    const data = await withServerDb(async (db) => {
      if (current.user.role === "teacher") {
        const rows = await db
          .select({
            id: classes.id,
            name: classes.name,
            academicYear: classes.academicYear,
            subjectId: classes.subjectId,
            teacherName: users.name,
            isActive: classes.isActive,
          })
          .from(classes)
          .innerJoin(users, eq(users.id, classes.teacherId))
          .where(
            academicYear
              ? and(eq(classes.teacherId, current.user.id), eq(classes.academicYear, academicYear))
              : eq(classes.teacherId, current.user.id),
          )
          .orderBy(desc(classes.createdAt));
        return rows;
      }

      if (current.user.role === "student") {
        const rows = await db
          .select({
            id: classes.id,
            name: classes.name,
            academicYear: classes.academicYear,
            subjectId: classes.subjectId,
            teacherName: users.name,
            isActive: classes.isActive,
          })
          .from(classes)
          .innerJoin(users, eq(users.id, classes.teacherId))
          .innerJoin(
            classMembers,
            and(eq(classMembers.classId, classes.id), eq(classMembers.status, "active")),
          )
          .where(
            academicYear
              ? and(
                  eq(classMembers.studentId, current.user.id),
                  eq(classes.academicYear, academicYear),
                )
              : eq(classMembers.studentId, current.user.id),
          );
        return rows;
      }

      const rows = await db
        .select({
          id: classes.id,
          name: classes.name,
          academicYear: classes.academicYear,
          subjectId: classes.subjectId,
          teacherName: users.name,
          isActive: classes.isActive,
        })
        .from(classes)
        .innerJoin(users, eq(users.id, classes.teacherId))
        .where(academicYear ? eq(classes.academicYear, academicYear) : undefined)
        .orderBy(desc(classes.createdAt));
      return rows;
    });

    return Response.json({ data });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    assertTrustedOrigin(request);
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["teacher", "admin"]);
    applyRateLimit(codeLimiter, `class-create:${current.user.id}`);

    const payload = createClassSchema.parse(await request.json());

    const result = await withServerDb(async (db) => {
      const [subject] = await db
        .select({ id: subjects.id })
        .from(subjects)
        .where(eq(subjects.id, payload.subjectId))
        .limit(1);
      if (!subject) {
        throw new NotFoundError("Mata pelajaran tidak ditemukan.");
      }

      const teacherId =
        current.user.role === "admin" && "teacherId" in payload
          ? String((payload as Record<string, unknown>).teacherId ?? current.user.id)
          : current.user.id;

      const [created] = await db
        .insert(classes)
        .values({
          name: payload.name,
          subjectId: payload.subjectId,
          academicYear: payload.academicYear,
          teacherId,
        })
        .returning({ id: classes.id, name: classes.name });

      const code = await createClassCode(db, {
        classId: created.id,
        createdBy: current.user.id,
      });

      return { id: created.id, name: created.name, initialClassCode: code };
    });

    void sql;
    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return toErrorResponse(new ValidationError("Data kelas tidak valid."));
    }
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
