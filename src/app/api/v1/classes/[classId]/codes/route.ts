import { eq } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../../../db/server.ts";
import { classes } from "../../../../../../db/schema/index.ts";
import { assertTrustedOrigin } from "../../../../../../lib/csrf.ts";
import { applyRateLimit } from "../../../../../../lib/http.ts";
import {
  NotFoundError,
  toErrorResponse,
  ValidationError,
} from "../../../../../../lib/errors.ts";
import {
  CLASS_CODE_RATE_LIMIT,
  createRateLimiter,
  getDefaultRateLimitStore,
} from "../../../../../../lib/rate-limit.ts";
import { recordAuditEvent } from "../../../../../../modules/auth/audit.ts";
import { requireOwnerSession } from "../../../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../../../modules/auth/session.ts";
import { createClassCode } from "../../../../../../modules/classroom/class-lifecycle.ts";
import { createClassCodeSchema } from "../../../../../../modules/classroom/validation.ts";

const limiter = createRateLimiter({
  ...CLASS_CODE_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ classId: string }> },
) {
  try {
    assertTrustedOrigin(request);
    const session = await getRequestSession(request);
    const { classId } = await context.params;
    if (!z.string().uuid().safeParse(classId).success) {
      throw new ValidationError("ID kelas tidak valid.");
    }
    const payload = createClassCodeSchema.parse(await request.json());

    const result = await withServerDb(async (db) => {
      const [classRow] = await db
        .select({ id: classes.id, teacherId: classes.teacherId })
        .from(classes)
        .where(eq(classes.id, classId))
        .limit(1);
      if (!classRow) {
        throw new NotFoundError("Kelas tidak ditemukan.");
      }

      const current = requireOwnerSession(session, classRow);
      applyRateLimit(limiter, `class-code:${current.user.id}`);

      const expiresAt = payload.expiresAt ? new Date(payload.expiresAt) : undefined;
      if (expiresAt && expiresAt.getTime() <= Date.now()) {
        throw new ValidationError("Waktu kedaluwarsa harus di masa depan.");
      }

      return createClassCode(db, {
        classId: classRow.id,
        createdBy: current.user.id,
        maxUses: payload.maxUses,
        expiresAt,
        deactivatePrevious: payload.deactivatePrevious,
      });
    });

    await recordAuditEvent({
      action: "CLASS_CODE_CREATED",
      actorId: session?.user.id ?? null,
      targetId: classId,
    });

    return Response.json({ data: { ...result, isActive: true } }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return toErrorResponse(new ValidationError("Data kode kelas tidak valid."));
    }
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
