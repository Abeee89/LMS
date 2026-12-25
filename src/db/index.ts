import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { parseDatabaseEnv } from "../lib/env";
import * as schema from "./schema";

const env = parseDatabaseEnv();

export const sql = neon(env.DATABASE_URL);
export const db = drizzle(sql, { schema });
