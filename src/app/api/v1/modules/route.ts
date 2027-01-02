import { z } from "zod";

import { withServerDb } from "../../../../db/server.ts";
import { applyRateLimit } from "../../../../lib/http.ts";
import { toErrorResponse, ValidationError } from "../../../../lib/errors.ts";
import {
  createRateLimiter,
  getDefaultRateLimitStore,
  STANDARD_RATE_LIMIT,
} from "../../../../lib/rate-limit.ts";
import { assertTrustedOrigin } from "../../../../lib/csrf.ts";
import { recordAuditEvent } from "../../../../modules/auth/audit.ts";
import { requireRoleSession } from "../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../modules/auth/session.ts";
import { listModules, createModule } from "../../../../modules/curriculum/modules.ts";
import {
  createModuleSchema,
  moduleListQuerySchema,
} from "../../../../modules/curriculum/validation.ts";

const limiter = createRateLimiter({
  ...STANDARD_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

export async function GET(request: Request) {
  try {
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher", "student"]);

    const url = new URL(request.url);
    const parsedQuery = moduleListQuerySchema.safeParse({
      subjectId: url.searchParams.get("subjectId") ?? undefined,
      status: url.searchParams.get("status") ?? undefined,
    });
    if (!parsedQuery.success) {
      throw new ValidationError("Parameter daftar modul tidak valid.");
    }

    const data = await withServerDb((db) =>
      listModules(db, current.user, parsedQuery.data),
    );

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
    applyRateLimit(limiter, `module-create:${current.user.id}`);

    let payload: z.infer<typeof createModuleSchema>;
    try {
      payload = createModuleSchema.parse(await request.json());
    } catch (error) {
      if (error instanceof z.ZodError || error instanceof SyntaxError) {
        throw new ValidationError("Data modul tidak valid.");
      }
      throw error;
    }

    const result = await withServerDb((db) =>
      createModule(db, current.user, payload),
    );

    await recordAuditEvent({
      action: "MODULE_CREATED",
      actorId: current.user.id,
      targetId: result.id,
      metadata: {
        subjectId: payload.subjectId,
        status: payload.status,
      },
    });

    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
