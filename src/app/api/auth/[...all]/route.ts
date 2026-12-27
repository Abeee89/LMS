import { toNextJsHandler } from "better-auth/next-js";

import { createAuth } from "../../../../lib/auth.ts";

async function handleAuthRequest(request: Request) {
  const { auth, close } = createAuth();

  try {
    return await toNextJsHandler(auth).GET(request);
  } finally {
    await close();
  }
}

export const GET = handleAuthRequest;
export const POST = handleAuthRequest;
export const PATCH = handleAuthRequest;
export const PUT = handleAuthRequest;
export const DELETE = handleAuthRequest;
