import { pgTable, uuid, varchar, text, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { supervisions } from './supervisions';
import { users } from './users';

// Supervision Timeline table
export const supervisionTimeline = pgTable('supervision_timeline', {
  id: uuid('id').primaryKey().defaultRandom(),
  supervisionId: uuid('supervision_id').notNull().references(() => supervisions.id, { onDelete: 'cascade' }),
  actorId: uuid('actor_id').references(() => users.id, { onDelete: 'set null' }),
  
  action: varchar('action', { length: 100 }).notNull(), // e.g., "submit_dokumen", "proses_review"
  note: text('note'),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const supervisionTimelineRelations = relations(supervisionTimeline, ({ one }) => ({
  supervision: one(supervisions, {
    fields: [supervisionTimeline.supervisionId],
    references: [supervisions.id],
  }),
  actor: one(users, {
    fields: [supervisionTimeline.actorId],
    references: [users.id],
  }),
}));

// Types
export type SupervisionTimelineEntry = typeof supervisionTimeline.$inferSelect;
export type NewSupervisionTimelineEntry = typeof supervisionTimeline.$inferInsert;
