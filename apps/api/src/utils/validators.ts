import { z } from 'zod';

// Common validators
export const uuidSchema = z.string().uuid();

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

// User validators
export const createUserSchema = z.object({
  name: z.string().min(2).max(255),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  nik: z.string().length(18).optional(),
  role: z.enum(['admin', 'kepala_sekolah', 'guru']).default('guru'),
  status: z.enum(['active', 'inactive', 'pending']).default('pending'),
  subjectId: z.string().uuid().optional(),
  levelId: z.string().uuid().optional(),
});

export const updateUserSchema = createUserSchema.partial().omit({ password: true });

// Subject validators
export const createSubjectSchema = z.object({
  name: z.string().min(2).max(255),
  code: z.string().min(2).max(20),
  level: z.enum(['SD', 'SMP', 'SMA']).default('SD'),
  status: z.enum(['aktif', 'inaktif']).default('aktif'),
});

export const updateSubjectSchema = createSubjectSchema.partial();

// Level validators
export const createLevelSchema = z.object({
  category: z.string().min(2).max(50),
  name: z.string().min(2).max(100),
  order: z.number().int().min(0).default(0),
  status: z.enum(['aktif', 'inaktif']).default('aktif'),
});

export const updateLevelSchema = createLevelSchema.partial();

// Supervision validators
export const createSupervisionSchema = z.object({
  subjectId: z.string().uuid(),
  levelId: z.string().uuid(),
  academicYear: z.string().regex(/^\d{4}\/\d{4}$/),
  semester: z.enum(['ganjil', 'genap']),
  location: z.string().max(255).optional(),
});

export const reviewSupervisionSchema = z.object({
  score: z.number().min(0).max(100),
  grade: z.string().max(10),
  note: z.string().optional(),
});

// Announcement validators
export const createAnnouncementSchema = z.object({
  title: z.string().min(2).max(255),
  content: z.string().min(10),
  target: z.enum(['semua', 'guru', 'kepala_sekolah', 'admin']).default('semua'),
});

export const updateAnnouncementSchema = createAnnouncementSchema.partial();

// Settings validators
export const updateSettingsSchema = z.object({
  schoolName: z.string().min(2).max(255).optional(),
  npsn: z.string().max(20).optional(),
  principalName: z.string().max(255).optional(),
  academicYear: z.string().max(20).optional(),
  semester: z.enum(['ganjil', 'genap']).optional(),
  address: z.string().optional(),
  phone: z.string().max(50).optional(),
  email: z.string().email().optional(),
  website: z.string().url().optional(),
});

// Reflection validators
export const supervisionReflectionsSchema = z.array(z.object({
  question: z.string().min(5),
  answer: z.string().min(10),
  order: z.number().int().min(0),
}));
