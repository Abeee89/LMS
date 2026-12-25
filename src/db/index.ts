import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { parseRuntimeDatabaseEnv } from "../lib/env";
import * as schema from "./schema";

const env = parseRuntimeDatabaseEnv();

export const sql = neon(env.DATABASE_URL);
export const db = drizzle(sql, { schema });
