import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { Pool } from "@neondatabase/serverless";
import { betterAuth } from "better-auth";
import { drizzle } from "drizzle-orm/neon-serverless";

import * as schema from "../db/schema/index.ts";
import { parseAuthEnv, parseRuntimeDatabaseEnv } from "./env.ts";

const authSchema = {
  user: schema.users,
  session: schema.sessions,
  account: schema.accounts,
  verification: schema.verifications,
};

export function createAuth(
  source: Record<string, string | undefined> = process.env,
  options: { allowSignUp?: boolean } = {},
) {
  const authEnv = parseAuthEnv(source);
  const databaseEnv = parseRuntimeDatabaseEnv(source);
  const pool = new Pool({ connectionString: databaseEnv.DATABASE_URL, max: 1 });

  try {
    const authDb = drizzle(pool, { schema });
    const auth = betterAuth({
      secret: authEnv.BETTER_AUTH_SECRET,
      baseURL: authEnv.BETTER_AUTH_URL,
      trustedOrigins: [authEnv.APP_ORIGIN],
      emailAndPassword: {
        enabled: true,
        disableSignUp: options.allowSignUp !== true,
      },
      user: {
        additionalFields: {
          role: {
            type: "string",
            required: false,
            input: false,
            defaultValue: "student",
          },
          status: {
            type: "string",
            required: false,
            input: false,
            defaultValue: "active",
          },
        },
      },
      database: drizzleAdapter(authDb, {
        provider: "pg",
        schema: authSchema,
        usePlural: false,
        transaction: true,
      }),
      advanced: {
        database: { generateId: "uuid" },
        defaultCookieAttributes: {
          httpOnly: true,
          secure: source.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        },
      },
    });

    return {
      auth,
      close: async () => {
        await pool.end();
      },
    };
  } catch (error) {
    void pool.end().catch(() => {});
    throw error;
  }
}
