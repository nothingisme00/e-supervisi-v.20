import 'dotenv/config';

export const env = {
  // Database
  DATABASE_URL: process.env.DATABASE_URL || '',
  
  // Better Auth
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET || '',
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || 'http://localhost:3001',
  
  // App
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3001', 10),
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  
  // File Storage
  UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
  MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB default
  
  isDev: process.env.NODE_ENV === 'development',
  isProd: process.env.NODE_ENV === 'production',
};

// Validate required env vars
const requiredEnvVars = ['DATABASE_URL', 'BETTER_AUTH_SECRET'] as const;
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.error(`
╔═══════════════════════════════════════════════════════════════════╗
║  ❌ Missing Required Environment Variables                        ║
╠═══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  The following environment variables are required:                ║
║  ${missingVars.map(v => `  - ${v}`).join('\n║  ').padEnd(64)}║
║                                                                   ║
║  Please create a .env file in apps/api/ with:                    ║
║                                                                   ║
║    # Copy from .env.example and configure:                       ║
║    cp .env.example .env                                          ║
║                                                                   ║
║  Or set these environment variables directly.                    ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
  `);
  process.exit(1);
}
