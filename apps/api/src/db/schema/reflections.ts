import { pgTable, uuid, text, integer, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { supervisions } from './supervisions';

// Supervision Reflections table
export const supervisionReflections = pgTable('supervision_reflections', {
  id: uuid('id').primaryKey().defaultRandom(),
  supervisionId: uuid('supervision_id').notNull().references(() => supervisions.id, { onDelete: 'cascade' }),
  
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  order: integer('order').notNull().default(0),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const supervisionReflectionsRelations = relations(supervisionReflections, ({ one }) => ({
  supervision: one(supervisions, {
    fields: [supervisionReflections.supervisionId],
    references: [supervisions.id],
  }),
}));

// Types
export type SupervisionReflection = typeof supervisionReflections.$inferSelect;
export type NewSupervisionReflection = typeof supervisionReflections.$inferInsert;
