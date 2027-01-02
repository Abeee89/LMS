import { and, asc, eq, inArray, sql } from "drizzle-orm";

import type { ServerDb } from "../../db/server.ts";
import {
  classMembers,
  classes,
  learningMaterials,
  learningModules,
  learningObjectives,
  subjects,
} from "../../db/schema/index.ts";
import { ForbiddenError, NotFoundError, ValidationError } from "../../lib/errors.ts";
import type { SessionUser, UserRole } from "../../lib/rbac.ts";
import type { ModuleStatus } from "./validation.ts";

export interface ModuleListFilters {
  subjectId?: string;
  status?: ModuleStatus;
}

export interface ModuleListItem {
  id: string;
  title: string;
  learningObjective: {
    id: string;
    code: string;
    validationStatus: "REQUIRING_SCHOOL_VALIDATION" | "VALIDATED";
  };
  estimatedMinutes: number;
  status: ModuleStatus;
}

export interface CreatedModule {
  id: string;
  title: string;
  status: ModuleStatus;
}

export interface CreatedMaterial {
  id: string;
  moduleId: string;
  title: string;
  type: "text" | "diagram" | "video" | "pdf";
}

export interface ModuleOwnership {
  id: string;
  createdBy: string;
}

export function decideModuleStatusFilter(
  role: UserRole,
  requestedStatus: ModuleStatus | undefined,
): ModuleStatus | undefined {
  if (role === "student") {
    return "published";
  }
  return requestedStatus;
}

export function assertModuleOwner(
  user: Pick<SessionUser, "id" | "role">,
  moduleRow: ModuleOwnership,
): void {
  if (user.role === "admin") {
    return;
  }
  if (user.role !== "teacher" || moduleRow.createdBy !== user.id) {
    throw new ForbiddenError();
  }
}

export async function listModules(
  db: ServerDb,
  user: Pick<SessionUser, "id" | "role">,
  filters: ModuleListFilters,
): Promise<ModuleListItem[]> {
  const statusFilter = decideModuleStatusFilter(user.role, filters.status);

  const conditions = [];
  if (filters.subjectId) {
    conditions.push(eq(learningModules.subjectId, filters.subjectId));
  }
  if (statusFilter) {
    conditions.push(eq(learningModules.status, statusFilter));
  }

  if (user.role === "teacher") {
    conditions.push(eq(learningModules.createdBy, user.id));
  }

  if (user.role === "student") {
    const enrolledSubjects = db
      .select({ subjectId: classes.subjectId })
      .from(classes)
      .innerJoin(
        classMembers,
        and(
          eq(classMembers.classId, classes.id),
          eq(classMembers.studentId, user.id),
          eq(classMembers.status, "active"),
        ),
      )
      .where(eq(classes.isActive, true));
    conditions.push(inArray(learningModules.subjectId, enrolledSubjects));
  }

  const rows = await db
    .select({
      id: learningModules.id,
      title: learningModules.title,
      estimatedMinutes: learningModules.estimatedMinutes,
      status: learningModules.status,
      objectiveId: learningObjectives.id,
      objectiveCode: learningObjectives.code,
      validationStatus: learningObjectives.validationStatus,
    })
    .from(learningModules)
    .innerJoin(
      learningObjectives,
      eq(learningObjectives.id, learningModules.learningObjectiveId),
    )
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(
      asc(learningModules.sortOrder),
      asc(learningModules.createdAt),
      asc(learningModules.id),
    );

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    learningObjective: {
      id: row.objectiveId,
      code: row.objectiveCode,
      validationStatus: row.validationStatus,
    },
    estimatedMinutes: row.estimatedMinutes,
    status: row.status,
  }));
}

export async function createModule(
  db: ServerDb,
  user: Pick<SessionUser, "id">,
  input: {
    subjectId: string;
    learningObjectiveId: string;
    title: string;
    summary?: string;
    estimatedMinutes: number;
    status: "draft" | "published";
  },
): Promise<CreatedModule> {
  const [subjectRow] = await db
    .select({ id: subjects.id })
    .from(subjects)
    .where(eq(subjects.id, input.subjectId))
    .limit(1);
  if (!subjectRow) {
    throw new NotFoundError("Mata pelajaran tidak ditemukan.");
  }

  const [objective] = await db
    .select({
      id: learningObjectives.id,
      subjectId: learningObjectives.subjectId,
    })
    .from(learningObjectives)
    .where(eq(learningObjectives.id, input.learningObjectiveId))
    .limit(1);
  if (!objective) {
    throw new NotFoundError("Tujuan pembelajaran tidak ditemukan.");
  }
  if (objective.subjectId !== input.subjectId) {
    throw new ValidationError("Tujuan pembelajaran tidak sesuai dengan mata pelajaran.");
  }

  const [nextOrder] = await db
    .select({ maxOrder: sql<number>`coalesce(max(${learningModules.sortOrder}), -1)::int` })
    .from(learningModules)
    .where(eq(learningModules.subjectId, input.subjectId));

  const [created] = await db
    .insert(learningModules)
    .values({
      subjectId: input.subjectId,
      learningObjectiveId: input.learningObjectiveId,
      createdBy: user.id,
      title: input.title,
      summary: input.summary && input.summary.length > 0 ? input.summary : null,
      estimatedMinutes: input.estimatedMinutes,
      sortOrder: (nextOrder?.maxOrder ?? -1) + 1,
      status: input.status,
      updatedAt: new Date(),
    })
    .returning({
      id: learningModules.id,
      title: learningModules.title,
      status: learningModules.status,
    });

  return created;
}

export async function createMaterial(
  db: ServerDb,
  user: Pick<SessionUser, "id" | "role">,
  moduleRow: ModuleOwnership,
  input: {
    title: string;
    type: "text" | "diagram" | "video" | "pdf";
    contentMarkdown?: string;
    mediaUrl?: string;
    sortOrder?: number;
  },
): Promise<CreatedMaterial> {
  assertModuleOwner(user, moduleRow);

  const [nextOrder] = await db
    .select({
      maxOrder: sql<number>`coalesce(max(${learningMaterials.sortOrder}), -1)::int`,
    })
    .from(learningMaterials)
    .where(eq(learningMaterials.moduleId, moduleRow.id));

  const [created] = await db
    .insert(learningMaterials)
    .values({
      moduleId: moduleRow.id,
      title: input.title,
      type: input.type,
      contentMarkdown:
        input.contentMarkdown && input.contentMarkdown.length > 0
          ? input.contentMarkdown
          : null,
      mediaUrl: input.mediaUrl && input.mediaUrl.length > 0 ? input.mediaUrl : null,
      sortOrder: input.sortOrder ?? (nextOrder?.maxOrder ?? -1) + 1,
    })
    .returning({
      id: learningMaterials.id,
      moduleId: learningMaterials.moduleId,
      title: learningMaterials.title,
      type: learningMaterials.type,
    });

  return created;
}
