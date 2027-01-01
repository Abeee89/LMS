import { z } from "zod";

import { withServerDb } from "../../../../db/server.ts";
import { assertTrustedOrigin } from "../../../../lib/csrf.ts";
import { applyRateLimit } from "../../../../lib/http.ts";
import {
  toErrorResponse,
  ValidationError,
} from "../../../../lib/errors.ts";
import {
  createRateLimiter,
  ENROLLMENT_RATE_LIMIT,
  getDefaultRateLimitStore,
} from "../../../../lib/rate-limit.ts";
import { recordAuditEvent } from "../../../../modules/auth/audit.ts";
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

    let payload: z.infer<typeof enrollSchema>;
    try {
      payload = enrollSchema.parse(await request.json());
    } catch (error) {
      if (error instanceof z.ZodError || error instanceof SyntaxError) {
        throw new ValidationError("Data pendaftaran kelas tidak valid.");
      }
      throw error;
    }

    const result = await withServerDb((db) =>
      enrollWithClassCode(db, {
        classCode: payload.classCode,
        studentId: current.user.id,
      }),
    );

    await recordAuditEvent({
      action: "STUDENT_ENROLLED",
      actorId: current.user.id,
      targetId: result.classId,
      metadata: { classId: result.classId },
    });

    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
