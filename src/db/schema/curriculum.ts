import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

import {
  materialTypeEnum,
  publishStatusEnum,
  validationStatusEnum,
} from "./enums.ts";
import { users } from "./identity.ts";

export const subjects = pgTable("subjects", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: varchar("code", { length: 32 }).notNull().unique(),
  name: varchar("name", { length: 150 }).notNull(),
  gradeLevel: varchar("grade_level", { length: 20 }).notNull().default("X"),
  phase: varchar("phase", { length: 20 }).notNull().default("Phase E"),
  schoolName: varchar("school_name", { length: 150 })
    .notNull()
    .default("SMK Nasional Berbah"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const learningObjectives = pgTable(
  "learning_objectives",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    subjectId: uuid("subject_id")
      .notNull()
      .references(() => subjects.id),
    code: varchar("code", { length: 32 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    description: text("description").notNull(),
    cpReference: varchar("cp_reference", { length: 100 }),
    atpReference: varchar("atp_reference", { length: 100 }),
    validationStatus: validationStatusEnum("validation_status")
      .notNull()
      .default("REQUIRING_SCHOOL_VALIDATION"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [
    unique("learning_objectives_subject_id_code_unique").on(
      table.subjectId,
      table.code,
    ),
  ],
);

export const learningModules = pgTable(
  "learning_modules",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    subjectId: uuid("subject_id")
      .notNull()
      .references(() => subjects.id),
    learningObjectiveId: uuid("learning_objective_id")
      .notNull()
      .references(() => learningObjectives.id),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id),
    title: varchar("title", { length: 200 }).notNull(),
    summary: text("summary"),
    estimatedMinutes: integer("estimated_minutes").notNull().default(30),
    sortOrder: integer("sort_order").notNull().default(0),
    status: publishStatusEnum("status").notNull().default("draft"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("idx_modules_subject_status").on(
      table.subjectId,
      table.status,
      table.sortOrder,
    ),
  ],
);

export const learningMaterials = pgTable("learning_materials", {
  id: uuid("id").primaryKey().defaultRandom(),
  moduleId: uuid("module_id")
    .notNull()
    .references(() => learningModules.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 200 }).notNull(),
  type: materialTypeEnum("type").notNull().default("text"),
  contentMarkdown: text("content_markdown"),
  mediaUrl: text("media_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
