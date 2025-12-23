import { Router, Request, Response } from 'express';
import { subjectService } from '../services';
import { requireAuth, requireAdmin } from '../middlewares';
import { sendSuccess, sendCreated, sendNoContent, sendPaginated } from '../utils/response';
import { createSubjectSchema, updateSubjectSchema } from '../utils/validators';

const router = Router();

// GET /api/subjects - List all subjects (public)
router.get('/', async (req: Request, res: Response) => {
  const { search, level, status, page, limit } = req.query;
  
  const result = await subjectService.findAll({
    search: search as string,
    level: level as 'SD' | 'SMP' | 'SMA',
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

// GET /api/subjects/:id - Get subject by ID (public)
router.get('/:id', async (req: Request, res: Response) => {
  const subject = await subjectService.findById(req.params.id);
  
  if (!subject) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: 'Subject not found',
    });
  }

  sendSuccess(res, subject);
});

// POST /api/subjects - Create subject (Admin only)
router.post('/', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  const validation = createSubjectSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  const subject = await subjectService.create(validation.data);
  sendCreated(res, subject, 'Subject created successfully');
});

// PUT /api/subjects/:id - Update subject (Admin only)
router.put('/:id', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  const validation = updateSubjectSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  const subject = await subjectService.update(req.params.id, validation.data);
  sendSuccess(res, subject, 'Subject updated successfully');
});

// DELETE /api/subjects/:id - Delete subject (Admin only)
router.delete('/:id', requireAuth, requireAdmin, async (req: Request, res: Response) => {
  await subjectService.delete(req.params.id);
  sendNoContent(res);
});

export default router;
