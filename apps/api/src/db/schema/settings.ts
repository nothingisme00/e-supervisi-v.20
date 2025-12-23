import { pgTable, uuid, varchar, text, timestamp, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const settingsSemesterEnum = pgEnum('settings_semester', ['ganjil', 'genap']);

// School Settings table (singleton)
export const schoolSettings = pgTable('school_settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  schoolName: varchar('school_name', { length: 255 }).notNull(),
  npsn: varchar('npsn', { length: 20 }).unique(),
  principalName: varchar('principal_name', { length: 255 }),
  academicYear: varchar('academic_year', { length: 20 }),
  semester: settingsSemesterEnum('semester'),
  address: text('address'),
  phone: varchar('phone', { length: 50 }),
  email: varchar('email', { length: 255 }),
  website: varchar('website', { length: 255 }),
  logoUrl: text('logo_url'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Types
export type SchoolSettings = typeof schoolSettings.$inferSelect;
export type NewSchoolSettings = typeof schoolSettings.$inferInsert;
