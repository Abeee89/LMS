import { z } from "zod";

export const uuidSchema = z.string().uuid();

export const classCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{6,16}$/, "Kode kelas harus 6-16 karakter alfanumerik.");

export const classNameSchema = z
  .string()
  .trim()
  .min(2, "Nama kelas minimal 2 karakter.")
  .max(120, "Nama kelas maksimal 120 karakter.");

export const academicYearSchema = z
  .string()
  .trim()
  .min(4, "Tahun ajaran minimal 4 karakter.")
  .max(20, "Tahun ajaran maksimal 20 karakter.");

export const createClassSchema = z.object({
  name: classNameSchema,
  subjectId: z.string().uuid(),
  academicYear: academicYearSchema,
});

export const updateClassSchema = z
  .object({
    name: classNameSchema.optional(),
    isActive: z.literal(false).optional(),
  })
  .refine((value) => value.name !== undefined || value.isActive === false, {
    message: "Sertakan nama kelas atau arsipkan kelas.",
  });

export const createClassCodeSchema = z.object({
  maxUses: z.number().int().min(1).max(500).optional(),
  expiresAt: z.string().datetime().optional(),
  deactivatePrevious: z.boolean().optional(),
});

export const enrollSchema = z.object({
  classCode: classCodeSchema,
});

export const memberStatusFilterSchema = z.enum(["active", "removed"]);

export const registerStudentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(128),
  classCode: classCodeSchema,
});
