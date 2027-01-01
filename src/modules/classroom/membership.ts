import { and, asc, eq } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import { classMembers, classes, subjects, users } from "../../db/schema/index.ts";

export interface StudentClassMembership {
  id: string;
  name: string;
  academicYear: string;
  subjectName: string;
  teacherName: string;
  joinedAt: string;
}

export async function listActiveStudentClasses(
  db: ServerDb,
  studentId: string,
): Promise<StudentClassMembership[]> {
  const rows = await db
    .select({
      id: classes.id,
      name: classes.name,
      academicYear: classes.academicYear,
      subjectName: subjects.name,
      teacherName: users.name,
      joinedAt: classMembers.joinedAt,
    })
    .from(classMembers)
    .innerJoin(classes, eq(classes.id, classMembers.classId))
    .innerJoin(subjects, eq(subjects.id, classes.subjectId))
    .innerJoin(users, eq(users.id, classes.teacherId))
    .where(
      and(
        eq(classMembers.studentId, studentId),
        eq(classMembers.status, "active"),
      ),
    )
    .orderBy(asc(classes.name));

  return rows.map((row) => ({
    ...row,
    joinedAt: row.joinedAt.toISOString(),
  }));
}
