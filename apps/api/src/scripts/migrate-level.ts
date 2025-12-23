import postgres from 'postgres';

const sql = postgres('postgresql://postgres:Nothingisme_00@localhost:5432/e_supervisi2');

async function migrate() {
  console.log('Running migration...');
  
  try {
    // Create enum type if not exists
    await sql.unsafe(`
      DO $$ BEGIN
        CREATE TYPE level_type AS ENUM ('SD', 'SMP', 'SMA');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);
    console.log('✅ Enum level_type created or already exists');

    // Add level column to subjects table
    await sql.unsafe(`
      ALTER TABLE subjects ADD COLUMN IF NOT EXISTS level level_type NOT NULL DEFAULT 'SD';
    `);
    console.log('✅ Column level added to subjects table');

    console.log('\\n🎉 Migration completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    await sql.end();
  }
}

migrate();
