import { pgTable, uuid, varchar, text, integer, timestamp } from 'drizzle-orm/pg-core';

// Login Carousel Images table
export const loginCarouselImages = pgTable('login_carousel_images', {
  id: uuid('id').primaryKey().defaultRandom(),
  imageUrl: text('image_url').notNull(),
  caption: varchar('caption', { length: 255 }),
  order: integer('order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Types
export type LoginCarouselImage = typeof loginCarouselImages.$inferSelect;
export type NewLoginCarouselImage = typeof loginCarouselImages.$inferInsert;
