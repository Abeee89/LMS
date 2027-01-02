import { eq } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../../../db/server.ts";
import { learningModules } from "../../../../../../db/schema/index.ts";
import { assertTrustedOrigin } from "../../../../../../lib/csrf.ts";
import { NotFoundError, toErrorResponse, ValidationError } from "../../../../../../lib/errors.ts";
import { applyRateLimit } from "../../../../../../lib/http.ts";
import {
  createRateLimiter,
  getDefaultRateLimitStore,
  STANDARD_RATE_LIMIT,
} from "../../../../../../lib/rate-limit.ts";
import { recordAuditEvent } from "../../../../../../modules/auth/audit.ts";
import { requireRoleSession } from "../../../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../../../modules/auth/session.ts";
import { assertModuleOwner, createMaterial } from "../../../../../../modules/curriculum/modules.ts";
import {
  createMaterialSchema,
  uuidSchema,
} from "../../../../../../modules/curriculum/validation.ts";

const limiter = createRateLimiter({
  ...STANDARD_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ moduleId: string }> },
) {
  try {
    assertTrustedOrigin(request);
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["teacher", "admin"]);
    applyRateLimit(limiter, `material-create:${current.user.id}`);

    const { moduleId } = await context.params;
    if (!uuidSchema.safeParse(moduleId).success) {
      throw new ValidationError("ID modul tidak valid.");
    }

    let payload: z.infer<typeof createMaterialSchema>;
    try {
      payload = createMaterialSchema.parse(await request.json());
    } catch (error) {
      if (error instanceof z.ZodError || error instanceof SyntaxError) {
        throw new ValidationError("Data materi tidak valid.");
      }
      throw error;
    }

    const result = await withServerDb(async (db) => {
      const [moduleRow] = await db
        .select({ id: learningModules.id, createdBy: learningModules.createdBy })
        .from(learningModules)
        .where(eq(learningModules.id, moduleId))
        .limit(1);
      if (!moduleRow) {
        throw new NotFoundError("Modul tidak ditemukan.");
      }
      assertModuleOwner(current.user, moduleRow);
      return createMaterial(db, current.user, moduleRow, payload);
    });

    await recordAuditEvent({
      action: "MATERIAL_CREATED",
      actorId: current.user.id,
      targetId: result.id,
      metadata: {
        moduleId,
        type: result.type,
      },
    });

    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
