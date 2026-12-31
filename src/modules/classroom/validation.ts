import { z } from "zod";

export const classCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{6,16}$/, "Kode kelas harus 6-16 karakter alfanumerik.");

export const createClassSchema = z.object({
  name: z.string().trim().min(3).max(120),
  subjectId: z.string().uuid(),
  academicYear: z.string().trim().min(4).max(20),
});

export const createClassCodeSchema = z.object({
  maxUses: z.number().int().min(1).max(500).optional(),
  expiresAt: z.string().datetime().optional(),
  deactivatePrevious: z.boolean().optional(),
});

export const enrollSchema = z.object({
  classCode: classCodeSchema,
});

export const registerStudentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(128),
  classCode: classCodeSchema,
});
