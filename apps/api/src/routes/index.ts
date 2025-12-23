import { Router } from 'express';
import authRoutes from './auth.routes';
import usersRoutes from './users.routes';
import subjectsRoutes from './subjects.routes';
import levelsRoutes from './levels.routes';
import supervisionsRoutes from './supervisions.routes';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/subjects', subjectsRoutes);
router.use('/levels', levelsRoutes);
router.use('/supervisions', supervisionsRoutes);

export default router;
