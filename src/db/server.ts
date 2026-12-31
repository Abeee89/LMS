import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool } from "@neondatabase/serverless";

import { parseRuntimeDatabaseEnv } from "../lib/env.ts";
import * as schema from "./schema/index.ts";

export type ServerDb = ReturnType<typeof drizzle<typeof schema>>;

export async function withServerDb<T>(
  handler: (db: ServerDb) => Promise<T>,
): Promise<T> {
  const env = parseRuntimeDatabaseEnv();
  const pool = new Pool({ connectionString: env.DATABASE_URL, max: 1 });
  try {
    const db = drizzle(pool, { schema });
    return await handler(db);
  } finally {
    await pool.end().catch(() => {});
  }
}
