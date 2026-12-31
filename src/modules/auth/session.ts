import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool } from "@neondatabase/serverless";

import * as schema from "../../db/schema/index.ts";
import { parseRuntimeDatabaseEnv } from "../../lib/env.ts";
import type { SessionUser, UserRole, UserStatus } from "../../lib/rbac.ts";
import { createAuth } from "../../lib/auth.ts";

export interface SessionWithToken {
  user: SessionUser;
  token: string;
  expiresAt: Date;
}

type SessionDb = ReturnType<typeof drizzle>;

export interface SessionDeps {
  lookupSession(cookieHeader: string): Promise<{ userId: string; token: string } | null>;
  findUserById(userId: string): Promise<{
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
  } | null>;
  findSessionByToken(token: string): Promise<{
    token: string;
    userId: string;
    expiresAt: Date;
  } | null>;
  now?: () => number;
}

export function toSessionUser(row: {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}): SessionUser | null {
  if (row.role !== "admin" && row.role !== "teacher" && row.role !== "student") {
    return null;
  }
  const status: UserStatus =
    row.status === "active" || row.status === "inactive" || row.status === "suspended"
      ? row.status
      : "inactive";
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role as UserRole,
    status,
  };
}

export async function resolveSessionWithDeps(
  cookieHeader: string | null,
  deps: SessionDeps,
): Promise<SessionWithToken | null> {
  if (!cookieHeader) {
    return null;
  }
  const found = await deps.lookupSession(cookieHeader);
  if (!found) {
    return null;
  }
  const userRow = await deps.findUserById(found.userId);
  if (!userRow) {
    return null;
  }
  const sessionRow = await deps.findSessionByToken(found.token);
  const now = (deps.now ?? Date.now)();
  if (!sessionRow || sessionRow.expiresAt.getTime() <= now) {
    return null;
  }
  if (sessionRow.userId !== userRow.id) {
    return null;
  }
  const user = toSessionUser(userRow);
  if (!user) {
    return null;
  }
  return { user, token: sessionRow.token, expiresAt: sessionRow.expiresAt };
}

export async function resolveSession(input: {
  cookieHeader: string | null;
  db: SessionDb;
  lookupSession: (cookieHeader: string) => Promise<{ userId: string; token: string } | null>;
}): Promise<SessionWithToken | null> {
  if (!input.cookieHeader) {
    return null;
  }
  return resolveSessionWithDeps(input.cookieHeader, {
    lookupSession: input.lookupSession,
    async findUserById(userId) {
      const [row] = await input.db
        .select()
        .from(schema.users)
        .where(eq(schema.users.id, userId))
        .limit(1);
      return row ?? null;
    },
    async findSessionByToken(token) {
      const [row] = await input.db
        .select({
          token: schema.sessions.token,
          userId: schema.sessions.userId,
          expiresAt: schema.sessions.expiresAt,
        })
        .from(schema.sessions)
        .where(eq(schema.sessions.token, token))
        .limit(1);
      return row ?? null;
    },
  });
}

let cachedAuth: ReturnType<typeof createAuth> | null = null;

function authInstance(): ReturnType<typeof createAuth> {
  cachedAuth ??= createAuth();
  return cachedAuth;
}

async function lookupBetterAuthSession(cookieHeader: string) {
  const { auth } = authInstance();
  const result = await auth.api.getSession({
    headers: new Headers({ cookie: cookieHeader }),
  });
  if (!result) {
    return null;
  }
  return { userId: result.user.id, token: result.session.token };
}

async function withPool<T>(handler: (db: SessionDb) => Promise<T>): Promise<T> {
  const env = parseRuntimeDatabaseEnv();
  const pool = new Pool({ connectionString: env.DATABASE_URL, max: 1 });
  try {
    const db = drizzle(pool, { schema });
    return await handler(db);
  } finally {
    await pool.end().catch(() => {});
  }
}

async function sessionFromCookieHeader(
  cookieHeader: string | null,
): Promise<SessionWithToken | null> {
  if (!cookieHeader) {
    return null;
  }
  return withPool((db) =>
    resolveSession({ cookieHeader, db, lookupSession: lookupBetterAuthSession }),
  );
}

export async function getServerSession(): Promise<SessionWithToken | null> {
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((entry) => `${entry.name}=${entry.value}`)
    .join("; ");
  return sessionFromCookieHeader(cookieHeader);
}

export async function getRequestSession(
  request: Request,
): Promise<SessionWithToken | null> {
  return sessionFromCookieHeader(request.headers.get("cookie"));
}

export async function getOptionalSessionUser(): Promise<SessionUser | null> {
  try {
    const session = await getServerSession();
    return session?.user ?? null;
  } catch {
    return null;
  }
}

export async function revokeUserSessions(userId: string): Promise<number> {
  return withPool(async (db) => {
    const deleted = await db
      .delete(schema.sessions)
      .where(eq(schema.sessions.userId, userId))
      .returning({ id: schema.sessions.id });
    return deleted.length;
  });
}
