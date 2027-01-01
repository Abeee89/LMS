import { OriginNotAllowedError } from "./csrf.ts";

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "INVALID_CLASS_CODE"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export interface ApiErrorBody {
  error: {
    code: ApiErrorCode;
    message: string;
    details?: Record<string, unknown>;
    requestId: string;
  };
}

export class AppError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly details?: Record<string, unknown>;

  constructor(
    status: number,
    code: ApiErrorCode,
    message: string,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = new.target.name;
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message = "Permintaan tidak valid.", details?: Record<string, unknown>) {
    super(400, "VALIDATION_ERROR", message, details);
  }
}

export class InvalidClassCodeError extends AppError {
  constructor(message = "Kode kelas tidak valid atau sudah kedaluwarsa.") {
    super(400, "INVALID_CLASS_CODE", message);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Sesi tidak ditemukan atau sudah berakhir.") {
    super(401, "UNAUTHORIZED", message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Anda tidak memiliki akses ke sumber daya ini.") {
    super(403, "FORBIDDEN", message);
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Sumber daya tidak ditemukan.") {
    super(404, "NOT_FOUND", message);
  }
}

export class ConflictError extends AppError {
  constructor(message = "Terjadi konflik data.") {
    super(409, "CONFLICT", message);
  }
}

export class RateLimitError extends AppError {
  readonly retryAfterSeconds: number;

  constructor(retryAfterSeconds: number) {
    super(429, "RATE_LIMITED", "Terlalu banyak permintaan. Coba lagi nanti.");
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export function createRequestId(): string {
  return `req_${crypto.randomUUID().replaceAll("-", "")}`;
}

export function toErrorResponse(
  error: unknown,
  requestId: string = createRequestId(),
): Response {
  const headers = new Headers({ "content-type": "application/json" });

  if (error instanceof OriginNotAllowedError) {
    return toErrorResponse(new ForbiddenError(error.message), requestId);
  }

  if (error instanceof RateLimitError) {
    headers.set("retry-after", String(error.retryAfterSeconds));
  }

  if (error instanceof AppError && error.status < 500) {
    const body: ApiErrorBody = {
      error: {
        code: error.code,
        message: error.message,
        requestId,
        ...(error.details ? { details: error.details } : {}),
      },
    };
    return new Response(JSON.stringify(body), { status: error.status, headers });
  }

  const body: ApiErrorBody = {
    error: {
      code: "INTERNAL_ERROR",
      message: "Terjadi kesalahan pada server.",
      requestId,
    },
  };
  return new Response(JSON.stringify(body), { status: 500, headers });
}

export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}
