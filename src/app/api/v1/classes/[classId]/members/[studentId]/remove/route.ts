import { eq } from "drizzle-orm";

import { withServerDb } from "../../../../../../../../db/server.ts";
import { classes } from "../../../../../../../../db/schema/index.ts";
import { assertTrustedOrigin } from "../../../../../../../../lib/csrf.ts";
import { NotFoundError, toErrorResponse, ValidationError } from "../../../../../../../../lib/errors.ts";
import { applyRateLimit } from "../../../../../../../../lib/http.ts";
import {
  STANDARD_RATE_LIMIT,
  createRateLimiter,
  getDefaultRateLimitStore,
} from "../../../../../../../../lib/rate-limit.ts";
import { recordAuditEvent } from "../../../../../../../../modules/auth/audit.ts";
import {
  requireOwnerSession,
  requireRoleSession,
} from "../../../../../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../../../../../modules/auth/session.ts";
import { removeClassMember } from "../../../../../../../../modules/classroom/roster.ts";
import { uuidSchema } from "../../../../../../../../modules/classroom/validation.ts";

const limiter = createRateLimiter({
  ...STANDARD_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ classId: string; studentId: string }> },
) {
  try {
    assertTrustedOrigin(request);
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher"]);
    const { classId, studentId } = await context.params;
    if (!uuidSchema.safeParse(classId).success) {
      throw new ValidationError("ID kelas tidak valid.");
    }
    if (!uuidSchema.safeParse(studentId).success) {
      throw new ValidationError("ID siswa tidak valid.");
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
      requireOwnerSession(session, classRow);
      applyRateLimit(limiter, `class-member-remove:${current.user.id}`);
      return removeClassMember(db, { classId: classRow.id, studentId });
    });

    await recordAuditEvent({
      action: "CLASS_MEMBER_REMOVED",
      actorId: current.user.id,
      targetId: result.memberId,
      metadata: {
        classId: result.classId,
        studentId: result.studentId,
        alreadyRemoved: result.alreadyRemoved,
      },
    });

    return Response.json({
      data: {
        classId: result.classId,
        studentId: result.studentId,
        status: result.status,
        alreadyRemoved: result.alreadyRemoved,
      },
    });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
