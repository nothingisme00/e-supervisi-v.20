import { Router, Request, Response } from 'express';
import { levelService } from '../services';
import { requireAuth, requireAdmin } from '../middlewares';
import { sendSuccess, sendCreated, sendNoContent, sendPaginated } from '../utils/response';
import { createLevelSchema, updateLevelSchema } from '../utils/validators';

const router = Router();

// GET /api/levels - List all levels (public)
router.get('/', async (req: Request, res: Response) => {
  const { search, category, status, page, limit } = req.query;
  
  const result = await levelService.findAll({
    search: search as string,
    category: category as string,
    status: status as 'aktif' | 'inaktif',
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

// GET /api/levels/categories - Get unique categories (public)
router.get('/categories', async (req: Request, res: Response) => {
  const categories = await levelService.getCategories();
  sendSuccess(res, categories);
});

// GET /api/levels/:id - Get level by ID (public)
router.get('/:id', async (req: Request, res: Response) => {
  const level = await levelService.findById(req.params.id);
  
  if (!level) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: 'Level not found',
    });
  }

  sendSuccess(res, level);
});

// POST /api/levels - Create level (Admin only)
router.post('/', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  const validation = createLevelSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  const level = await levelService.create(validation.data);
  sendCreated(res, level, 'Level created successfully');
});

// PUT /api/levels/:id - Update level (Admin only)
router.put('/:id', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  const validation = updateLevelSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  const level = await levelService.update(req.params.id, validation.data);
  sendSuccess(res, level, 'Level updated successfully');
});

// DELETE /api/levels/:id - Delete level (Admin only)
router.delete('/:id', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  await levelService.delete(req.params.id);
  sendNoContent(res);
});

export default router;
