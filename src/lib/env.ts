import { z } from "zod";

function postgresConnectionUrl(fieldName: string) {
  return z
    .string()
    .trim()
    .min(1, `${fieldName} is required`)
    .superRefine((value, context) => {
      let parsed: URL;

      try {
        parsed = new URL(value);
      } catch {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must be a valid PostgreSQL connection URL`,
        });
        return;
      }

      if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must use the postgres or postgresql protocol`,
        });
      }

      if (!parsed.hostname) {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must include a database host`,
        });
      }

      if (!parsed.username || !parsed.password) {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must include database credentials`,
        });
      }

      if (!parsed.pathname || parsed.pathname === "/") {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must include a database name`,
        });
      }

      const sslmodes = parsed.searchParams.getAll("sslmode");
      if (sslmodes.length !== 1 || sslmodes[0] !== "require") {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must include sslmode=require as its only sslmode value`,
        });
      }
    });
}

function absoluteOriginUrl(fieldName: string) {
  return z
    .string()
    .trim()
    .min(1, `${fieldName} is required`)
    .superRefine((value, context) => {
      let parsed: URL;

      try {
        parsed = new URL(value);
      } catch {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must be a valid absolute URL`,
        });
        return;
      }

      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must use the http or https protocol`,
        });
      }

      if (parsed.pathname !== "/" || parsed.search || parsed.hash) {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must be an origin without a path, query, or hash`,
        });
      }
    });
}

export const authEnvSchema = z.object({
  BETTER_AUTH_SECRET: z
    .string()
    .min(32, "BETTER_AUTH_SECRET must be at least 32 characters")
    .refine((value) => value.trim().length === value.length, {
      message: "BETTER_AUTH_SECRET must not have leading or trailing whitespace",
    }),
  BETTER_AUTH_URL: absoluteOriginUrl("BETTER_AUTH_URL"),
  APP_ORIGIN: absoluteOriginUrl("APP_ORIGIN"),
});

export type AuthEnv = z.infer<typeof authEnvSchema>;

export const runtimeDatabaseEnvSchema = z.object({
  DATABASE_URL: postgresConnectionUrl("DATABASE_URL"),
});

export const migrationDatabaseEnvSchema = z.object({
  DIRECT_DATABASE_URL: postgresConnectionUrl("DIRECT_DATABASE_URL"),
});

export const databaseEnvSchema = z.object({
  DATABASE_URL: postgresConnectionUrl("DATABASE_URL"),
  DIRECT_DATABASE_URL: postgresConnectionUrl("DIRECT_DATABASE_URL"),
});

export type RuntimeDatabaseEnv = z.infer<typeof runtimeDatabaseEnvSchema>;
export type MigrationDatabaseEnv = z.infer<typeof migrationDatabaseEnvSchema>;
export type DatabaseEnv = z.infer<typeof databaseEnvSchema>;

function parseEnvSchema<T extends z.ZodTypeAny>(
  schema: T,
  source: Record<string, string | undefined>,
): z.infer<T> {
  const result = schema.safeParse(source);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const field = issue.path.join(".") || "environment";
        return `${field}: ${issue.message}`;
      })
      .join("; ");

    throw new Error(`Invalid database environment configuration: ${details}`);
  }

  return result.data;
}

export function parseDatabaseEnv(
  source: Record<string, string | undefined> = process.env,
): DatabaseEnv {
  return parseEnvSchema(databaseEnvSchema, source);
}

export function parseRuntimeDatabaseEnv(
  source: Record<string, string | undefined> = process.env,
): RuntimeDatabaseEnv {
  return parseEnvSchema(runtimeDatabaseEnvSchema, source);
}

export function parseMigrationDatabaseEnv(
  source: Record<string, string | undefined> = process.env,
): MigrationDatabaseEnv {
  return parseEnvSchema(migrationDatabaseEnvSchema, source);
}

export function parseAuthEnv(
  source: Record<string, string | undefined> = process.env,
): AuthEnv {
  const result = authEnvSchema.safeParse(source);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const field = issue.path.join(".") || "environment";
        return `${field}: ${issue.message}`;
      })
      .join("; ");

    throw new Error(`Invalid authentication environment configuration: ${details}`);
  }

  return result.data;
}
