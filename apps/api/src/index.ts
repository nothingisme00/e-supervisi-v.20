import 'dotenv/config';
import app from './app';
import { env } from './config/env';

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🚀 E-Supervisi API Server                          ║
║                                                       ║
║   Environment: ${env.NODE_ENV.padEnd(38)}║
║   Port: ${String(PORT).padEnd(45)}║
║   URL: http://localhost:${String(PORT).padEnd(29)}║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
