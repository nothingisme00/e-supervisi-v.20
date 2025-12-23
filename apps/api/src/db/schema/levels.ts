import { pgTable, uuid, varchar, integer, timestamp, pgEnum } from 'drizzle-orm/pg-core';

// Reuse status enum from subjects or define locally
export const levelStatusEnum = pgEnum('level_status', ['aktif', 'inaktif']);

// Levels table (Tingkat Kelas)
export const levels = pgTable('levels', {
  id: uuid('id').primaryKey().defaultRandom(),
  category: varchar('category', { length: 50 }).notNull(), // e.g., "Kelas X", "Kelas XI"
  name: varchar('name', { length: 100 }).notNull(),        // e.g., "MIPA 1", "IPS 2"
  order: integer('order').notNull().default(0),
  status: levelStatusEnum('status').notNull().default('aktif'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Types
export type Level = typeof levels.$inferSelect;
export type NewLevel = typeof levels.$inferInsert;
