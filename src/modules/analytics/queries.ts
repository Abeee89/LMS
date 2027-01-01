import { and, asc, count, desc, eq, sql } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import {
  classMembers,
  classCodes,
  classes,
  learningMaterials,
  learningModules,
  subjects,
  users,
} from "../../db/schema/index.ts";
import { listActiveClassCodes } from "../classroom/class-lifecycle.ts";

export interface TeacherClassSummary {
  id: string;
  name: string;
  academicYear: string;
  subjectId: string;
  isActive: boolean;
  createdAt: string;
  activeStudentCount: number;
  activeCode: string | null;
}

export interface TeacherDashboardData {
  teacher: { id: string; name: string };
  classes: TeacherClassSummary[];
  totals: {
    activeClasses: number;
    activeStudents: number;
    publishedModules: number;
    materials: number;
  };
}

export interface SubjectOption {
  id: string;
  code: string;
  name: string;
}

export interface TeacherClassDetail {
  id: string;
  name: string;
  academicYear: string;
  subjectId: string;
  subjectName: string;
  isActive: boolean;
  createdAt: string;
  activeCodes: Awaited<ReturnType<typeof listActiveClassCodes>>;
}

export async function listSubjects(db: ServerDb): Promise<SubjectOption[]> {
  return db
    .select({ id: subjects.id, code: subjects.code, name: subjects.name })
    .from(subjects)
    .orderBy(asc(subjects.name));
}

export async function getTeacherClassDetail(
  db: ServerDb,
  classId: string,
  teacherId: string,
): Promise<TeacherClassDetail | null> {
  const [row] = await db
    .select({
      id: classes.id,
      name: classes.name,
      academicYear: classes.academicYear,
      subjectId: classes.subjectId,
      subjectName: subjects.name,
      isActive: classes.isActive,
      createdAt: classes.createdAt,
    })
    .from(classes)
    .innerJoin(subjects, eq(subjects.id, classes.subjectId))
    .where(and(eq(classes.id, classId), eq(classes.teacherId, teacherId)))
    .limit(1);
  if (!row) {
    return null;
  }

  const activeCodes = await listActiveClassCodes(db, row.id);
  return {
    id: row.id,
    name: row.name,
    academicYear: row.academicYear,
    subjectId: row.subjectId,
    subjectName: row.subjectName,
    isActive: row.isActive,
    createdAt: row.createdAt.toISOString(),
    activeCodes,
  };
}

export async function getTeacherClasses(
  db: ServerDb,
  teacherId: string,
): Promise<TeacherClassSummary[]> {
  const rows = await db
    .select({
      id: classes.id,
      name: classes.name,
      academicYear: classes.academicYear,
      subjectId: classes.subjectId,
      isActive: classes.isActive,
      createdAt: classes.createdAt,
    })
    .from(classes)
    .where(eq(classes.teacherId, teacherId))
    .orderBy(desc(classes.createdAt));

  if (rows.length === 0) {
    return [];
  }

  const memberCounts = await db
    .select({
      classId: classMembers.classId,
      total: count(),
    })
    .from(classMembers)
    .where(
      and(
        eq(classMembers.status, "active"),
        sql`${classMembers.classId} in (${sql.join(
          rows.map((row) => sql`${row.id}`),
          sql`, `,
        )})`,
      ),
    )
    .groupBy(classMembers.classId);

  const activeCodes = await db
    .select({ classId: classCodes.classId, code: classCodes.code })
    .from(classCodes)
    .where(
      and(
        eq(classCodes.isActive, true),
        sql`${classCodes.classId} in (${sql.join(
          rows.map((row) => sql`${row.id}`),
          sql`, `,
        )})`,
      ),
    )
    .orderBy(desc(classCodes.createdAt));

  const countByClass = new Map(memberCounts.map((row) => [row.classId, row.total]));
  const codeByClass = new Map<string, string>();
  for (const row of activeCodes) {
    if (!codeByClass.has(row.classId)) {
      codeByClass.set(row.classId, row.code);
    }
  }

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    academicYear: row.academicYear,
    subjectId: row.subjectId,
    isActive: row.isActive,
    createdAt: row.createdAt.toISOString(),
    activeStudentCount: Number(countByClass.get(row.id) ?? 0),
    activeCode: codeByClass.get(row.id) ?? null,
  }));
}

export async function getTeacherDashboard(
  db: ServerDb,
  teacherId: string,
  teacherName: string,
): Promise<TeacherDashboardData> {
  const teacherClasses = await getTeacherClasses(db, teacherId);

  const [publishedModules] = await db
    .select({ total: count() })
    .from(learningModules)
    .where(
      and(
        eq(learningModules.createdBy, teacherId),
        eq(learningModules.status, "published"),
      ),
    );

  const [materials] = await db
    .select({ total: count() })
    .from(learningMaterials)
    .innerJoin(learningModules, eq(learningMaterials.moduleId, learningModules.id))
    .where(eq(learningModules.createdBy, teacherId));

  const activeStudents = teacherClasses.reduce(
    (sum, item) => sum + item.activeStudentCount,
    0,
  );
  const activeClasses = teacherClasses.filter((item) => item.isActive).length;

  return {
    teacher: { id: teacherId, name: teacherName },
    classes: teacherClasses,
    totals: {
      activeClasses,
      activeStudents,
      publishedModules: Number(publishedModules?.total ?? 0),
      materials: Number(materials?.total ?? 0),
    },
  };
}

export async function listClassMembers(
  db: ServerDb,
  classId: string,
  status: "active" | "removed" = "active",
) {
  const rows = await db
    .select({
      memberId: classMembers.id,
      studentId: classMembers.studentId,
      name: users.name,
      email: users.email,
      status: classMembers.status,
      joinedAt: classMembers.joinedAt,
    })
    .from(classMembers)
    .innerJoin(users, eq(users.id, classMembers.studentId))
    .where(and(eq(classMembers.classId, classId), eq(classMembers.status, status)))
    .orderBy(desc(classMembers.joinedAt));

  return rows.map((row) => ({
    memberId: row.memberId,
    studentId: row.studentId,
    name: row.name,
    email: row.email,
    status: row.status,
    joinedAt: row.joinedAt.toISOString(),
  }));
}

export async function getAdminSummary(db: ServerDb) {
  const [students] = await db
    .select({ total: count() })
    .from(users)
    .where(eq(users.role, "student"));
  const [teachers] = await db
    .select({ total: count() })
    .from(users)
    .where(eq(users.role, "teacher"));
  const [classTotal] = await db.select({ total: count() }).from(classes);
  const [moduleTotal] = await db.select({ total: count() }).from(learningModules);
  const [materialTotal] = await db.select({ total: count() }).from(learningMaterials);

  return {
    students: Number(students?.total ?? 0),
    teachers: Number(teachers?.total ?? 0),
    classes: Number(classTotal?.total ?? 0),
    modules: Number(moduleTotal?.total ?? 0),
    materials: Number(materialTotal?.total ?? 0),
  };
}
