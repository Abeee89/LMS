import { and, eq } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import { classMembers } from "../../db/schema/index.ts";
import { NotFoundError } from "../../lib/errors.ts";

export type MemberRemovalDecision = "not_found" | "already_removed" | "remove";

export interface MemberRemovalResult {
  classId: string;
  studentId: string;
  memberId: string;
  status: "removed";
  alreadyRemoved: boolean;
}

export function decideMemberRemoval(
  membership: { status: string } | null | undefined,
): MemberRemovalDecision {
  if (!membership) return "not_found";
  return membership.status === "removed" ? "already_removed" : "remove";
}

export async function removeClassMember(
  db: ServerDb,
  input: { classId: string; studentId: string },
): Promise<MemberRemovalResult> {
  return db.transaction(async (tx) => {
    const [member] = await tx
      .select({ id: classMembers.id, status: classMembers.status })
      .from(classMembers)
      .where(
        and(
          eq(classMembers.classId, input.classId),
          eq(classMembers.studentId, input.studentId),
        ),
      )
      .for("update")
      .limit(1);

    const decision = decideMemberRemoval(member);
    if (!member || decision === "not_found") {
      throw new NotFoundError("Siswa tidak terdaftar di kelas ini.");
    }
    if (decision === "already_removed") {
      return {
        classId: input.classId,
        studentId: input.studentId,
        memberId: member.id,
        status: "removed",
        alreadyRemoved: true,
      };
    }

    const [updated] = await tx
      .update(classMembers)
      .set({ status: "removed" })
      .where(and(eq(classMembers.id, member.id), eq(classMembers.status, "active")))
      .returning({ id: classMembers.id });
    if (!updated) {
      throw new NotFoundError("Siswa tidak terdaftar di kelas ini.");
    }

    return {
      classId: input.classId,
      studentId: input.studentId,
      memberId: member.id,
      status: "removed",
      alreadyRemoved: false,
    };
  });
}
