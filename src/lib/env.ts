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
