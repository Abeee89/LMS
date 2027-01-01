import { and, desc, eq } from "drizzle-orm";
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
import { createRateLimiter, STANDARD_RATE_LIMIT, getDefaultRateLimitStore } from "../../../../lib/rate-limit.ts";
import { recordAuditEvent } from "../../../../modules/auth/audit.ts";
import { requireRoleSession } from "../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../modules/auth/session.ts";
import { createClassWithInitialCode } from "../../../../modules/classroom/class-lifecycle.ts";
import { createClassSchema } from "../../../../modules/classroom/validation.ts";

const classLimiter = createRateLimiter({
  ...STANDARD_RATE_LIMIT,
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
            and(
              eq(classMembers.classId, classes.id),
              eq(classMembers.status, "active"),
              eq(classMembers.studentId, current.user.id),
            ),
          )
          .where(
            academicYear ? eq(classes.academicYear, academicYear) : undefined,
          )
          .orderBy(desc(classes.createdAt));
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
    applyRateLimit(classLimiter, `class-create:${current.user.id}`);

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

      return createClassWithInitialCode(db, {
        name: payload.name,
        subjectId: payload.subjectId,
        academicYear: payload.academicYear,
        teacherId: current.user.id,
      });
    });

    await recordAuditEvent({
      action: "CLASS_CREATED",
      actorId: current.user.id,
      targetId: result.id,
      metadata: { subjectId: payload.subjectId, academicYear: payload.academicYear },
    });

    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return toErrorResponse(new ValidationError("Data kelas tidak valid."));
    }
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
