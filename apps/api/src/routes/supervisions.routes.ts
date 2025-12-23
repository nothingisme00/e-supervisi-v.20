import { Router, Request, Response } from 'express';
import { supervisionService } from '../services';
import { requireAuth, requireGuru, requireKepsek, requireAdminOrKepsek } from '../middlewares';
import { sendSuccess, sendCreated, sendPaginated } from '../utils/response';
import { createSupervisionSchema, reviewSupervisionSchema } from '../utils/validators';

const router = Router();

// GET /api/supervisions - List supervisions
router.get('/', requireAuth, async (req: Request, res: Response) => {
  const { status, academicYear, page, limit } = req.query;
  
  // Teachers can only see their own supervisions
  const teacherId = req.user!.role === 'guru' ? req.user!.id : (req.query.teacherId as string);
  
  const result = await supervisionService.findAll({
    teacherId,
    status: status as 'draft' | 'menunggu' | 'revisi' | 'selesai',
    academicYear: academicYear as string,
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

// GET /api/supervisions/pending - List pending reviews (Kepala Sekolah)
router.get('/pending', requireAuth, requireAdminOrKepsek, async (req: Request, res: Response) => {
  const { page, limit } = req.query;
  
  const result = await supervisionService.findPending({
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

// GET /api/supervisions/stats - Get statistics
router.get('/stats', requireAuth, requireAdminOrKepsek, async (req: Request, res: Response) => {
  const stats = await supervisionService.getStats();
  sendSuccess(res, stats);
});

// GET /api/supervisions/:id - Get supervision by ID
router.get('/:id', requireAuth, async (req: Request, res: Response) => {
  const supervision = await supervisionService.findById(req.params.id);
  
  if (!supervision) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: 'Supervision not found',
    });
  }

  // Teachers can only view their own supervisions
  if (req.user!.role === 'guru' && supervision.teacherId !== req.user!.id) {
    return res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'You can only view your own supervisions',
    });
  }

  sendSuccess(res, supervision);
});

// POST /api/supervisions - Create supervision (Guru only)
router.post('/', requireAuth, requireGuru, async (req: Request, res: Response) => {
  const validation = createSupervisionSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  const supervision = await supervisionService.create(validation.data, req.user!.id);
  sendCreated(res, supervision, 'Supervision created successfully');
});

// POST /api/supervisions/:id/submit - Submit for review (Guru)
router.post('/:id/submit', requireAuth, requireGuru, async (req: Request, res: Response) => {
  const supervision = await supervisionService.submit(req.params.id, req.user!.id);
  sendSuccess(res, supervision, 'Supervision submitted for review');
});

// POST /api/supervisions/:id/review - Review supervision (Kepala Sekolah)
router.post('/:id/review', requireAuth, requireKepsek, async (req: Request, res: Response) => {
  const validation = reviewSupervisionSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Invalid input data',
      details: validation.error.flatten(),
    });
  }

  const supervision = await supervisionService.review(
    req.params.id,
    req.user!.id,
    validation.data
  );
  sendSuccess(res, supervision, 'Supervision reviewed successfully');
});

// POST /api/supervisions/:id/request-revision - Request revision (Kepala Sekolah)
router.post('/:id/request-revision', requireAuth, requireKepsek, async (req: Request, res: Response) => {
  const { note } = req.body;
  
  if (!note || typeof note !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Note is required',
    });
  }

  const supervision = await supervisionService.requestRevision(req.params.id, req.user!.id, note);
  sendSuccess(res, supervision, 'Revision requested');
});

export default router;
