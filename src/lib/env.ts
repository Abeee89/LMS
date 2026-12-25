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

      if (parsed.searchParams.get("sslmode") !== "require") {
        context.addIssue({
          code: "custom",
          message: `${fieldName} must include sslmode=require`,
        });
      }
    });
}

export const databaseEnvSchema = z.object({
  DATABASE_URL: postgresConnectionUrl("DATABASE_URL"),
  DIRECT_DATABASE_URL: postgresConnectionUrl("DIRECT_DATABASE_URL"),
});

export type DatabaseEnv = z.infer<typeof databaseEnvSchema>;

export function parseDatabaseEnv(
  source: Record<string, string | undefined> = process.env,
): DatabaseEnv {
  const result = databaseEnvSchema.safeParse({
    DATABASE_URL: source.DATABASE_URL,
    DIRECT_DATABASE_URL: source.DIRECT_DATABASE_URL,
  });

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
