import { Router, Request, Response } from 'express';
import { userService } from '../services';
import { requireAuth, requireAdmin, requireAdminOrKepsek } from '../middlewares';
import { sendSuccess, sendNoContent, sendPaginated } from '../utils/response';
import { updateUserSchema } from '../utils/validators';

const router = Router();

// GET /api/users - List all users (Admin, Kepala Sekolah)
router.get('/', requireAuth, requireAdminOrKepsek, async (req: Request, res: Response) => {
  const { search, role, status, page, limit } = req.query;
  
  const result = await userService.findAll({
    search: search as string,
    role: role as 'admin' | 'kepala_sekolah' | 'guru',
    status: status as 'active' | 'inactive' | 'pending',
    page: page ? parseInt(page as string, 10) : undefined,
    limit: limit ? parseInt(limit as string, 10) : undefined,
  });

  sendPaginated(
    res,
    result.items,
    result.total,
    parseInt(page as string, 10) || 1,
    parseInt(limit as string, 10) || 10
  );
});

// GET /api/users/teachers - List teachers only
router.get('/teachers', requireAuth, requireAdminOrKepsek, async (req: Request, res: Response) => {
  const { search, page, limit } = req.query;
  
  const result = await userService.getTeachers({
    search: search as string,
    page: page ? parseInt(page as string, 10) : undefined,
    limit: limit ? parseInt(limit as string, 10) : undefined,
  });

  sendPaginated(
    res,
    result.items,
    result.total,
    parseInt(page as string, 10) || 1,
    parseInt(limit as string, 10) || 10
  );
});

// GET /api/users/stats - Get user statistics
router.get('/stats', requireAuth, requireAdminOrKepsek, async (req: Request, res: Response) => {
  const stats = await userService.getStats();
  sendSuccess(res, stats);
});

// GET /api/users/me - Get current user
router.get('/me', requireAuth, async (req: Request, res: Response) => {
  const user = await userService.findById(req.user!.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: 'User not found',
    });
  }

  sendSuccess(res, user);
});

// GET /api/users/:id - Get user by ID
router.get('/:id', requireAuth, async (req: Request, res: Response) => {
  // Users can only view themselves, admins can view anyone
  if (req.user!.role !== 'admin' && req.user!.role !== 'kepala_sekolah' && req.user!.id !== req.params.id) {
    return res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'You can only view your own profile',
    });
  }

  const user = await userService.findById(req.params.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: 'User not found',
    });
  }

  sendSuccess(res, user);
});

// PUT /api/users/:id - Update user
router.put('/:id', requireAuth, async (req: Request, res: Response) => {
  // Users can update themselves, admins can update anyone
  const isAdmin = req.user!.role === 'admin';
  const isSelf = req.user!.id === req.params.id;
  
  if (!isAdmin && !isSelf) {
    return res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'You can only update your own profile',
    });
  }

  const validation = updateUserSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  // Non-admins cannot change their own role or status
  if (!isAdmin) {
    delete validation.data.role;
    delete validation.data.status;
  }

  const user = await userService.update(req.params.id, validation.data);
  sendSuccess(res, user, 'User updated successfully');
});

// DELETE /api/users/:id - Delete user (Admin only)
router.delete('/:id', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  // Prevent deleting self
  if (req.user!.id === req.params.id) {
    return res.status(400).json({
      success: false,
      error: 'Bad Request',
      message: 'You cannot delete your own account',
    });
  }

  await userService.delete(req.params.id);
  sendNoContent(res);
});

export default router;
