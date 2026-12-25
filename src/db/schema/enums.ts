import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "admin",
  "teacher",
  "student",
]);

export const userStatusEnum = pgEnum("user_status", [
  "active",
  "inactive",
  "suspended",
]);

export const classMemberStatusEnum = pgEnum("class_member_status", [
  "active",
  "removed",
]);

export const publishStatusEnum = pgEnum("publish_status", [
  "draft",
  "published",
  "archived",
]);

export const validationStatusEnum = pgEnum("validation_status", [
  "REQUIRING_SCHOOL_VALIDATION",
  "VALIDATED",
]);

export const materialTypeEnum = pgEnum("material_type", [
  "text",
  "diagram",
  "video",
  "pdf",
]);
