import { z } from "zod";

export const MODULE_STATUSES = ["draft", "published", "archived"] as const;
export const CREATABLE_MODULE_STATUSES = ["draft", "published"] as const;
export const MATERIAL_TYPES = ["text", "diagram", "video", "pdf"] as const;

export type ModuleStatus = (typeof MODULE_STATUSES)[number];
export type MaterialType = (typeof MATERIAL_TYPES)[number];

export const uuidSchema = z.string().uuid();

export const moduleTitleSchema = z
  .string()
  .trim()
  .min(3, "Judul modul minimal 3 karakter.")
  .max(200, "Judul modul maksimal 200 karakter.");

export const materialTitleSchema = z
  .string()
  .trim()
  .min(3, "Judul materi minimal 3 karakter.")
  .max(200, "Judul materi maksimal 200 karakter.");

const DANGEROUS_BLOCK_PATTERN =
  /<\s*(script|iframe|object|embed|style|form)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;
const DANGEROUS_TAG_PATTERN =
  /<\s*\/?\s*(script|iframe|object|embed|style|form|link|meta|base)\b[^>]*>/gi;
const INLINE_EVENT_HANDLER_PATTERN =
  /\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const DANGEROUS_PROTOCOL_PATTERN = /(?:javascript|vbscript)\s*:/gi;
const DANGEROUS_DATA_HTML_PATTERN = /data\s*:\s*text\/html/gi;

export function sanitizeMarkdown(input: string): string {
  return input
    .replace(DANGEROUS_BLOCK_PATTERN, "")
    .replace(DANGEROUS_TAG_PATTERN, "")
    .replace(INLINE_EVENT_HANDLER_PATTERN, "")
    .replace(DANGEROUS_PROTOCOL_PATTERN, "")
    .replace(DANGEROUS_DATA_HTML_PATTERN, "")
    .trim();
}

export function isAllowedMediaUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    if (!parsed.hostname) return false;
    return true;
  } catch {
    return false;
  }
}

export const createModuleSchema = z.object({
  subjectId: uuidSchema,
  learningObjectiveId: uuidSchema,
  title: moduleTitleSchema,
  summary: z.string().trim().max(2000, "Ringkasan maksimal 2000 karakter.").optional(),
  estimatedMinutes: z.number().int().min(1).max(600).default(30),
  status: z.enum(CREATABLE_MODULE_STATUSES).default("draft"),
});

export type CreateModulePayload = z.infer<typeof createModuleSchema>;

export const moduleListQuerySchema = z.object({
  subjectId: uuidSchema.optional(),
  status: z.enum(MODULE_STATUSES).optional(),
});

export type ModuleListQuery = z.infer<typeof moduleListQuerySchema>;

const contentMarkdownSchema = z
  .string()
  .max(20000, "Konten materi maksimal 20000 karakter.")
  .transform((value) => sanitizeMarkdown(value));

const mediaUrlSchema = z
  .string()
  .trim()
  .min(1, "URL media wajib diisi.")
  .max(2048, "URL media terlalu panjang.")
  .refine((value) => isAllowedMediaUrl(value), {
    message: "URL media harus menggunakan https:// tanpa kredensial.",
  });

export const createMaterialSchema = z
  .object({
    title: materialTitleSchema,
    type: z.enum(MATERIAL_TYPES),
    contentMarkdown: contentMarkdownSchema.optional(),
    mediaUrl: mediaUrlSchema.optional(),
    sortOrder: z.number().int().min(0).max(10000).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.type === "text") {
      if (!value.contentMarkdown || value.contentMarkdown.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["contentMarkdown"],
          message: "Materi bertipe teks wajib memiliki konten Markdown.",
        });
      }
      return;
    }
    if (!value.mediaUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["mediaUrl"],
        message: "Materi diagram, video, atau PDF wajib memiliki URL media https://.",
      });
    }
  });

export type CreateMaterialPayload = z.infer<typeof createMaterialSchema>;
