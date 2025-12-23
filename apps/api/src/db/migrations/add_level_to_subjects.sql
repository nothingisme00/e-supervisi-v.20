-- Add level_type enum and level column to subjects table
-- Run this in your PostgreSQL database

-- Step 1: Create the enum type if it doesn't exist
DO $$ BEGIN
    CREATE TYPE level_type AS ENUM ('SD', 'SMP', 'SMA');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Step 2: Add the level column to subjects table
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS level level_type NOT NULL DEFAULT 'SD';
