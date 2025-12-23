import { pgTable, uuid, varchar, timestamp, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const statusEnum = pgEnum('master_status', ['aktif', 'inaktif']);
export const levelTypeEnum = pgEnum('level_type', ['SD', 'SMP', 'SMA']);

// Subjects table (Mata Pelajaran)
export const subjects = pgTable('subjects', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  code: varchar('code', { length: 20 }).notNull().unique(),
  level: levelTypeEnum('level').notNull().default('SD'),
  status: statusEnum('status').notNull().default('aktif'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Types
export type Subject = typeof subjects.$inferSelect;
export type NewSubject = typeof subjects.$inferInsert;


