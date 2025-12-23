import { pgTable, text, timestamp, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { subjects } from './subjects';
import { levels } from './levels';

// Enums
export const userRoleEnum = pgEnum('user_role', ['admin', 'kepala_sekolah', 'guru']);
export const userStatusEnum = pgEnum('user_status', ['active', 'inactive', 'pending']);

// Users table (Better Auth compatible - uses text ID)
export const users = pgTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').default(false),
  image: text('image'),
  
  // Extended fields
  nik: text('nik').unique(),
  role: userRoleEnum('role').notNull().default('guru'),
  status: userStatusEnum('status').notNull().default('pending'),
  subjectId: text('subject_id'),
  levelId: text('level_id'),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ one }) => ({
  subject: one(subjects, {
    fields: [users.subjectId],
    references: [subjects.id],
  }),
  level: one(levels, {
    fields: [users.levelId],
    references: [levels.id],
  }),
}));

// Types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
