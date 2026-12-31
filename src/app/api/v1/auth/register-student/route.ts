import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { withServerDb } from "../../../../../db/server.ts";
import {
  classCodes,
  classMembers,
  classes,
  users,
} from "../../../../../db/schema/index.ts";
import { createAuth } from "../../../../../lib/auth.ts";
import { assertTrustedOrigin } from "../../../../../lib/csrf.ts";
import {
  ConflictError,
  InvalidClassCodeError,
  RateLimitError,
  toErrorResponse,
  ValidationError,
} from "../../../../../lib/errors.ts";
import {
  AUTH_RATE_LIMIT,
  createRateLimiter,
  getDefaultRateLimitStore,
} from "../../../../../lib/rate-limit.ts";
import { recordAuditEvent } from "../../../../../modules/auth/audit.ts";
import { registerStudentSchema } from "../../../../../modules/classroom/validation.ts";

const limiter = createRateLimiter({
  ...AUTH_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

function isCodeUsable(code: {
  isActive: boolean;
  expiresAt: Date | null;
  maxUses: number | null;
  usedCount: number;
}): boolean {
  if (!code.isActive) return false;
  if (code.expiresAt !== null && code.expiresAt.getTime() <= Date.now()) return false;
  if (code.maxUses !== null && code.usedCount >= code.maxUses) return false;
  return true;
}

export async function POST(request: Request) {
  try {
    assertTrustedOrigin(request);

    const limit = limiter.check(`register:${clientIp(request)}`);
    if (!limit.allowed) {
      throw new RateLimitError(limit.retryAfterSeconds);
    }

    const body = registerStudentSchema.parse(await request.json());
    const email = body.email.toLowerCase();

    return await withServerDb(async (db) => {
      const [existing] = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, email))
        .limit(1);
      if (existing) {
        throw new ConflictError("Email sudah terdaftar.");
      }

      const [enrollmentTarget] = await db
        .select({
          classId: classes.id,
          className: classes.name,
          code: classCodes,
        })
        .from(classCodes)
        .innerJoin(classes, eq(classes.id, classCodes.classId))
        .where(and(eq(classCodes.code, body.classCode), eq(classCodes.isActive, true)))
        .limit(1);
      if (!enrollmentTarget || !isCodeUsable(enrollmentTarget.code)) {
        throw new InvalidClassCodeError();
      }

      const { auth, close } = createAuth(process.env, { allowSignUp: true });
      let createdUserId: string;
      let setCookies: string[];
      try {
        const result = await auth.api.signUpEmail({
          body: { name: body.name, email, password: body.password },
          returnHeaders: true,
        });
        createdUserId = result.response.user.id;
        setCookies = result.headers.getSetCookie();
      } finally {
        await close();
      }

      try {
        await db.transaction(async (tx) => {
          const [freshCode] = await tx
            .select()
            .from(classCodes)
            .where(eq(classCodes.id, enrollmentTarget.code.id))
            .for("update")
            .limit(1);
          if (!freshCode || !isCodeUsable(freshCode)) {
            throw new InvalidClassCodeError();
          }

          await tx
            .update(users)
            .set({ role: "student", status: "active" })
            .where(eq(users.id, createdUserId));

          await tx.insert(classMembers).values({
            classId: enrollmentTarget.classId,
            studentId: createdUserId,
            joinedViaCodeId: freshCode.id,
            status: "active",
          });

          await tx
            .update(classCodes)
            .set({ usedCount: sql`${classCodes.usedCount} + 1` })
            .where(eq(classCodes.id, freshCode.id));
        });
      } catch (error) {
        await db.delete(users).where(eq(users.id, createdUserId));
        throw error;
      }

      await recordAuditEvent({
        action: "STUDENT_REGISTERED",
        actorId: createdUserId,
        targetId: enrollmentTarget.classId,
        metadata: { classId: enrollmentTarget.classId },
      });

      const headers = new Headers({ "content-type": "application/json" });
      for (const cookie of setCookies) {
        headers.append("set-cookie", cookie);
      }

      return new Response(
        JSON.stringify({
          data: {
            user: { id: createdUserId, name: body.name, role: "student" },
            enrolledClass: {
              id: enrollmentTarget.classId,
              name: enrollmentTarget.className,
            },
          },
        }),
        { status: 201, headers },
      );
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return toErrorResponse(new ValidationError("Data pendaftaran tidak valid."));
    }
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
