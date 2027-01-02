export interface AuditEvent {
  action:
    | "USER_ROLE_CHANGED"
    | "USER_DEACTIVATED"
    | "CLASS_CREATED"
    | "CLASS_UPDATED"
    | "CLASS_ARCHIVED"
    | "CLASS_CODE_CREATED"
    | "LOGIN_FAILED"
    | "STUDENT_ENROLLED"
    | "STUDENT_REGISTERED"
    | "CLASS_MEMBER_REMOVED"
    | "MODULE_CREATED"
    | "MATERIAL_CREATED";
  actorId: string | null;
  targetId?: string | null;
  metadata?: Record<string, string | number | boolean | null>;
}

const FORBIDDEN_KEYS = /password|token|secret|code|credential/i;

export function sanitizeAuditMetadata(
  metadata: Record<string, unknown> | undefined,
): Record<string, string | number | boolean | null> {
  const safe: Record<string, string | number | boolean | null> = {};
  if (!metadata) {
    return safe;
  }
  for (const [key, value] of Object.entries(metadata)) {
    if (FORBIDDEN_KEYS.test(key)) {
      continue;
    }
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null
    ) {
      safe[key] = value;
    }
  }
  return safe;
}

export function buildAuditRecord(event: AuditEvent): {
  action: AuditEvent["action"];
  actorId: string | null;
  targetId: string | null;
  metadata: Record<string, string | number | boolean | null>;
} {
  return {
    action: event.action,
    actorId: event.actorId,
    targetId: event.targetId ?? null,
    metadata: sanitizeAuditMetadata(event.metadata),
  };
}

export async function recordAuditEvent(event: AuditEvent): Promise<void> {
  // audit_logs table belongs to C01-03C (not implemented); keep a sanitized
  // structured record without secrets until the table exists.
  const record = buildAuditRecord(event);
  void record;
}
