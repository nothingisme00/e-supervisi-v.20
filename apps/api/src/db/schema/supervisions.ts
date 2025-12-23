import { pgTable, uuid, varchar, text, timestamp, decimal, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { users } from './users';
import { subjects } from './subjects';
import { levels } from './levels';
import { supervisionDocuments } from './documents';
import { supervisionReflections } from './reflections';
import { supervisionTimeline } from './timeline';

// Enums
export const semesterEnum = pgEnum('semester', ['ganjil', 'genap']);
export const supervisionStatusEnum = pgEnum('supervision_status', ['draft', 'menunggu', 'revisi', 'selesai']);

// Supervisions table
export const supervisions = pgTable('supervisions', {
  id: uuid('id').primaryKey().defaultRandom(),
  code: varchar('code', { length: 50 }).notNull().unique(), // e.g., SUP-2025-001
  
  // Relations
  teacherId: uuid('teacher_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  reviewerId: uuid('reviewer_id').references(() => users.id, { onDelete: 'set null' }),
  subjectId: uuid('subject_id').notNull().references(() => subjects.id),
  levelId: uuid('level_id').notNull().references(() => levels.id),
  
  // Academic info
  academicYear: varchar('academic_year', { length: 20 }).notNull(), // e.g., "2024/2025"
  semester: semesterEnum('semester').notNull(),
  location: varchar('location', { length: 255 }),
  
  // Status & scoring
  status: supervisionStatusEnum('status').notNull().default('draft'),
  score: decimal('score', { precision: 5, scale: 2 }),
  grade: varchar('grade', { length: 10 }),
  
  // Timestamps
  submittedAt: timestamp('submitted_at'),
  reviewedAt: timestamp('reviewed_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Relations
export const supervisionsRelations = relations(supervisions, ({ one, many }) => ({
  teacher: one(users, {
    fields: [supervisions.teacherId],
    references: [users.id],
    relationName: 'teacher',
  }),
  reviewer: one(users, {
    fields: [supervisions.reviewerId],
    references: [users.id],
    relationName: 'reviewer',
  }),
  subject: one(subjects, {
    fields: [supervisions.subjectId],
    references: [subjects.id],
  }),
  level: one(levels, {
    fields: [supervisions.levelId],
    references: [levels.id],
  }),
  documents: many(supervisionDocuments),
  reflections: many(supervisionReflections),
  timeline: many(supervisionTimeline),
}));

// Types
export type Supervision = typeof supervisions.$inferSelect;
export type NewSupervision = typeof supervisions.$inferInsert;
