import { eq } from "drizzle-orm";

import { withServerDb } from "../../../../../../db/server.ts";
import { classes } from "../../../../../../db/schema/index.ts";
import { NotFoundError, toErrorResponse, ValidationError } from "../../../../../../lib/errors.ts";
import { requireOwnerSession, requireRoleSession } from "../../../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../../../modules/auth/session.ts";
import { listClassMembers } from "../../../../../../modules/analytics/queries.ts";
import {
  memberStatusFilterSchema,
  uuidSchema,
} from "../../../../../../modules/classroom/validation.ts";

export async function GET(
  request: Request,
  context: { params: Promise<{ classId: string }> },
) {
  try {
    const session = await getRequestSession(request);
    requireRoleSession(session, ["admin", "teacher"]);
    const { classId } = await context.params;
    if (!uuidSchema.safeParse(classId).success) {
      throw new ValidationError("ID kelas tidak valid.");
    }

    const url = new URL(request.url);
    const statusParam = memberStatusFilterSchema.safeParse(
      url.searchParams.get("status") ?? "active",
    );
    if (!statusParam.success) {
      throw new ValidationError("Status harus active atau removed.");
    }

    const members = await withServerDb(async (db) => {
      const [classRow] = await db
        .select({ id: classes.id, teacherId: classes.teacherId })
        .from(classes)
        .where(eq(classes.id, classId))
        .limit(1);
      if (!classRow) {
        throw new NotFoundError("Kelas tidak ditemukan.");
      }
      requireOwnerSession(session, classRow);
      return listClassMembers(db, classRow.id, statusParam.data);
    });

    return Response.json({ data: members });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
