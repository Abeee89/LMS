import { defineConfig } from "drizzle-kit";

import { parseDatabaseEnv } from "./src/lib/env";

const env = parseDatabaseEnv();

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./src/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DIRECT_DATABASE_URL,
  },
  strict: true,
  verbose: true,
});
