import { eq } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../../../db/server.ts";
import { classes } from "../../../../../../db/schema/index.ts";
import {
  NotFoundError,
  toErrorResponse,
  ValidationError,
} from "../../../../../../lib/errors.ts";
import { requireRoleSession } from "../../../../../../modules/auth/guards.ts";
import { getRequestSession } from "../../../../../../modules/auth/session.ts";
import { listClassMembers } from "../../../../../../modules/analytics/queries.ts";

export async function GET(
  request: Request,
  context: { params: Promise<{ classId: string }> },
) {
  try {
    const session = await getRequestSession(request);
    const current = requireRoleSession(session, ["admin", "teacher"]);
    const { classId } = await context.params;
    if (!z.string().uuid().safeParse(classId).success) {
      throw new ValidationError("ID kelas tidak valid.");
    }

    const url = new URL(request.url);
    const statusParam = url.searchParams.get("status") ?? "active";
    if (statusParam !== "active" && statusParam !== "removed") {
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
      if (current.user.role === "teacher" && classRow.teacherId !== current.user.id) {
        throw new NotFoundError("Kelas tidak ditemukan.");
      }
      return listClassMembers(db, classId, statusParam);
    });

    return Response.json({ data: members });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
