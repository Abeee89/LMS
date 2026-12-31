import { eq } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../db/server.ts";
import { classes, classMembers } from "../../../../db/schema/index.ts";
import { assertTrustedOrigin } from "../../../../lib/csrf.ts";
import { applyRateLimit } from "../../../../lib/http.ts";
import { NotFoundError, toErrorResponse, ValidationError } from "../../../../lib/errors.ts";
import { createRateLimiter, ENROLLMENT_RATE_LIMIT, getDefaultRateLimitStore } from "../../../../lib/rate-limit.ts";
import { requireRoleSession } from "../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../modules/auth/session.ts";
import { enrollWithClassCode } from "../../../../modules/classroom/enrollment.ts";
import { enrollSchema } from "../../../../modules/classroom/validation.ts";

const limiter = createRateLimiter({
  ...ENROLLMENT_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

export async function POST(request: Request) {
  try {
    assertTrustedOrigin(request);
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["student"]);
    applyRateLimit(limiter, `enroll:${current.user.id}`);

    const payload = enrollSchema.parse(await request.json());

    const result = await withServerDb((db) =>
      enrollWithClassCode(db, {
        classCode: payload.classCode,
        studentId: current.user.id,
      }),
    );

    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return toErrorResponse(new ValidationError("Data pendaftaran kelas tidak valid."));
    }
    return toErrorResponse(error);
  }
}

export async function GET(request: Request) {
  try {
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher", "student"]);
    const url = new URL(request.url);
    const classId = url.searchParams.get("classId");
    if (!classId || !z.string().uuid().safeParse(classId).success) {
      throw new ValidationError("Parameter classId wajib berupa UUID.");
    }

    const result = await withServerDb(async (db) => {
      const [classRow] = await db
        .select({ id: classes.id, teacherId: classes.teacherId })
        .from(classes)
        .where(eq(classes.id, classId))
        .limit(1);
      if (!classRow) {
        throw new NotFoundError("Kelas tidak ditemukan.");
      }

      if (current.user.role === "admin" || classRow.teacherId === current.user.id) {
        return db
          .select()
          .from(classMembers)
          .where(eq(classMembers.classId, classId));
      }

      if (current.user.role === "student") {
        return db
          .select()
          .from(classMembers)
          .where(eq(classMembers.studentId, current.user.id));
      }

      throw new NotFoundError("Kelas tidak ditemukan.");
    });

    return Response.json({ data: result });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
