import { pgTable, uuid, varchar, text, integer, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { supervisions } from './supervisions';
import { users } from './users';

// Supervision Documents table
export const supervisionDocuments = pgTable('supervision_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  supervisionId: uuid('supervision_id').notNull().references(() => supervisions.id, { onDelete: 'cascade' }),
  uploaderId: uuid('uploader_id').notNull().references(() => users.id),
  
  filename: varchar('filename', { length: 255 }).notNull(),
  fileUrl: text('file_url').notNull(),
  fileType: varchar('file_type', { length: 50 }).notNull(), // MIME type
  fileSize: integer('file_size').notNull(), // bytes
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const supervisionDocumentsRelations = relations(supervisionDocuments, ({ one }) => ({
  supervision: one(supervisions, {
    fields: [supervisionDocuments.supervisionId],
    references: [supervisions.id],
  }),
  uploader: one(users, {
    fields: [supervisionDocuments.uploaderId],
    references: [users.id],
  }),
}));

// Types
export type SupervisionDocument = typeof supervisionDocuments.$inferSelect;
export type NewSupervisionDocument = typeof supervisionDocuments.$inferInsert;
