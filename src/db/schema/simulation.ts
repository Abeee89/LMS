import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

import { learningModules } from "./curriculum.ts";
import { users } from "./identity.ts";

export const simulations = pgTable("simulations", {
  id: uuid("id").primaryKey().defaultRandom(),
  moduleId: uuid("module_id")
    .notNull()
    .references(() => learningModules.id),
  code: varchar("code", { length: 32 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  engineType: varchar("engine_type", { length: 64 }).notNull(),
  defaultConfig: jsonb("default_config").notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const simulationAttempts = pgTable("simulation_attempts", {
  id: uuid("id").primaryKey().defaultRandom(),
  simulationId: uuid("simulation_id")
    .notNull()
    .references(() => simulations.id),
  studentId: uuid("student_id")
    .notNull()
    .references(() => users.id),
  inputState: jsonb("input_state").notNull().default({}),
  computedOutput: jsonb("computed_output").notNull().default({}),
  completed: boolean("completed").notNull().default(false),
  durationSeconds: integer("duration_seconds").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
