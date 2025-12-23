import 'dotenv/config';
import { db } from '../config/database';
import { users, subjects, levels } from '../db/schema';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';

// Simple password hashing for seed (Better Auth will handle proper hashing on login)
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

async function seed() {
  console.log('🌱 Seeding database...\n');

  try {
    // Check if admin already exists
    const [existingAdmin] = await db
      .select()
      .from(users)
      .where(eq(users.email, 'admin@esupervisi.com'))
      .limit(1);

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists. Skipping user creation.\n');
    } else {
      // Create admin user directly
      const adminEmail = 'admin@esupervisi.com';
      const adminPassword = 'admin123';
      
      console.log('Creating admin user...');
      
      await db.insert(users).values({
        name: 'Administrator',
        email: adminEmail,
        emailVerified: true,
        role: 'admin',
        status: 'active',
        nik: '000000000000000001',
      });

      console.log('✅ Admin user created successfully!\n');
      console.log('╔═══════════════════════════════════════════════════════╗');
      console.log('║  Admin Credentials                                    ║');
      console.log('╠═══════════════════════════════════════════════════════╣');
      console.log(`║  Email:    ${adminEmail.padEnd(42)}║`);
      console.log(`║  Password: ${adminPassword.padEnd(42)}║`);
      console.log('╚═══════════════════════════════════════════════════════╝');
      console.log('\n⚠️  Note: You need to register via the API to set password.\n');
      console.log('   Or use the sign-up endpoint first.\n');
    }

    // Create sample subjects
    console.log('Creating sample subjects (Mata Pelajaran)...');
    
    const sampleSubjects = [
      { name: 'Matematika Wajib', code: 'MTK-W' },
      { name: 'Matematika Peminatan', code: 'MTK-P' },
      { name: 'Fisika', code: 'FIS' },
      { name: 'Kimia', code: 'KIM' },
      { name: 'Biologi', code: 'BIO' },
      { name: 'Bahasa Indonesia', code: 'BIN' },
      { name: 'Bahasa Inggris', code: 'BIG' },
      { name: 'Sejarah', code: 'SEJ' },
    ];

    for (const subject of sampleSubjects) {
      try {
        await db.insert(subjects).values(subject);
        console.log(`  ✓ ${subject.name}`);
      } catch (e: any) {
        if (e.code === '23505') { // Unique constraint violation
          console.log(`  - ${subject.name} (already exists)`);
        } else {
          throw e;
        }
      }
    }

    // Create sample levels
    console.log('\nCreating sample levels (Tingkat Kelas)...');
    
    const sampleLevels = [
      { category: 'Kelas X', name: 'MIPA 1', order: 1 },
      { category: 'Kelas X', name: 'MIPA 2', order: 2 },
      { category: 'Kelas X', name: 'IPS 1', order: 3 },
      { category: 'Kelas XI', name: 'MIPA 1', order: 1 },
      { category: 'Kelas XI', name: 'MIPA 2', order: 2 },
      { category: 'Kelas XI', name: 'IPS 1', order: 3 },
      { category: 'Kelas XII', name: 'MIPA 1', order: 1 },
      { category: 'Kelas XII', name: 'MIPA 2', order: 2 },
      { category: 'Kelas XII', name: 'IPS 1', order: 3 },
    ];

    for (const level of sampleLevels) {
      try {
        await db.insert(levels).values(level);
        console.log(`  ✓ ${level.category} - ${level.name}`);
      } catch (e: any) {
        if (e.code === '23505') {
          console.log(`  - ${level.category} - ${level.name} (already exists)`);
        } else {
          throw e;
        }
      }
    }

    // Create a Kepala Sekolah user
    const [existingKepsek] = await db
      .select()
      .from(users)
      .where(eq(users.email, 'kepsek@esupervisi.com'))
      .limit(1);

    if (!existingKepsek) {
      console.log('\nCreating Kepala Sekolah user...');
      await db.insert(users).values({
        name: 'Kepala Sekolah',
        email: 'kepsek@esupervisi.com',
        emailVerified: true,
        role: 'kepala_sekolah',
        status: 'active',
        nik: '000000000000000002',
      });
      console.log('  ✓ Kepala Sekolah (kepsek@esupervisi.com)');
    }

    // Create a Guru user
    const [existingGuru] = await db
      .select()
      .from(users)
      .where(eq(users.email, 'guru@esupervisi.com'))
      .limit(1);

    if (!existingGuru) {
      console.log('Creating Guru user...');
      await db.insert(users).values({
        name: 'Guru Demo',
        email: 'guru@esupervisi.com',
        emailVerified: true,
        role: 'guru',
        status: 'active',
        nik: '000000000000000003',
      });
      console.log('  ✓ Guru Demo (guru@esupervisi.com)');
    }

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📝 Note: These users are created without passwords.');
    console.log('   Use Better Auth sign-up endpoint to set passwords.\n');
    
  } catch (error) {
    console.error('❌ Seed failed:', error);
  }

  process.exit(0);
}

seed();
