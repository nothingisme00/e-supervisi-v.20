import { db } from '../config/database';
import { 
  supervisions, 
  supervisionTimeline, 
  supervisionDocuments,
  supervisionReflections,
  Supervision, 
  NewSupervision,
  users,
  subjects,
  levels
} from '../db/schema';
import { eq, and, count, desc, sql } from 'drizzle-orm';
import { AppError } from '../middlewares';

export class SupervisionService {
  /**
   * Generate a unique supervision code
   */
  private async generateCode(): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `SUP-${year}`;
    
    // Get the highest number for this year
    const [latest] = await db
      .select({ code: supervisions.code })
      .from(supervisions)
      .where(sql`${supervisions.code} LIKE ${prefix + '-%'}`)
      .orderBy(desc(supervisions.code))
      .limit(1);

    let nextNumber = 1;
    if (latest) {
      const parts = latest.code.split('-');
      nextNumber = parseInt(parts[2], 10) + 1;
    }

    return `${prefix}-${String(nextNumber).padStart(3, '0')}`;
  }

  /**
   * Get all supervisions with optional filtering
   */
  async findAll(params: {
    teacherId?: string;
    reviewerId?: string;
    status?: 'draft' | 'menunggu' | 'revisi' | 'selesai';
    academicYear?: string;
    page?: number;
    limit?: number;
  }) {
    const { teacherId, reviewerId, status, academicYear, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (teacherId) {
      conditions.push(eq(supervisions.teacherId, teacherId));
    }
    if (reviewerId) {
      conditions.push(eq(supervisions.reviewerId, reviewerId));
    }
    if (status) {
      conditions.push(eq(supervisions.status, status));
    }
    if (academicYear) {
      conditions.push(eq(supervisions.academicYear, academicYear));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get items with joins
    const items = await db
      .select({
        id: supervisions.id,
        code: supervisions.code,
        teacherId: supervisions.teacherId,
        teacherName: users.name,
        subjectId: supervisions.subjectId,
        subjectName: subjects.name,
        levelId: supervisions.levelId,
        levelName: levels.name,
        academicYear: supervisions.academicYear,
        semester: supervisions.semester,
        status: supervisions.status,
        score: supervisions.score,
        grade: supervisions.grade,
        createdAt: supervisions.createdAt,
      })
      .from(supervisions)
      .leftJoin(users, eq(supervisions.teacherId, users.id))
      .leftJoin(subjects, eq(supervisions.subjectId, subjects.id))
      .leftJoin(levels, eq(supervisions.levelId, levels.id))
      .where(whereClause)
      .limit(limit)
      .offset(offset)
      .orderBy(desc(supervisions.createdAt));

    // Get total count
    const [{ total }] = await db
      .select({ total: count() })
      .from(supervisions)
      .where(whereClause);

    return { items, total };
  }

  /**
   * Get pending supervisions (for Kepala Sekolah)
   */
  async findPending(params: { page?: number; limit?: number }) {
    return this.findAll({ ...params, status: 'menunggu' });
  }

  /**
   * Get a supervision by ID with full details
   */
  async findById(id: string) {
    const [supervision] = await db
      .select()
      .from(supervisions)
      .where(eq(supervisions.id, id))
      .limit(1);

    if (!supervision) {
      return null;
    }

    // Get related data
    const [teacher] = await db
      .select({ id: users.id, name: users.name, email: users.email, nik: users.nik })
      .from(users)
      .where(eq(users.id, supervision.teacherId))
      .limit(1);

    const reviewer = supervision.reviewerId
      ? (await db
          .select({ id: users.id, name: users.name })
          .from(users)
          .where(eq(users.id, supervision.reviewerId))
          .limit(1))[0]
      : null;

    const [subject] = await db
      .select()
      .from(subjects)
      .where(eq(subjects.id, supervision.subjectId))
      .limit(1);

    const [level] = await db
      .select()
      .from(levels)
      .where(eq(levels.id, supervision.levelId))
      .limit(1);

    const documents = await db
      .select()
      .from(supervisionDocuments)
      .where(eq(supervisionDocuments.supervisionId, id))
      .orderBy(desc(supervisionDocuments.createdAt));

    const reflections = await db
      .select()
      .from(supervisionReflections)
      .where(eq(supervisionReflections.supervisionId, id))
      .orderBy(supervisionReflections.order);

    const timeline = await db
      .select()
      .from(supervisionTimeline)
      .where(eq(supervisionTimeline.supervisionId, id))
      .orderBy(desc(supervisionTimeline.createdAt));

    return {
      ...supervision,
      teacher,
      reviewer,
      subject,
      level,
      documents,
      reflections,
      timeline,
    };
  }

  /**
   * Create a new supervision
   */
  async create(data: Omit<NewSupervision, 'code'>, teacherId: string): Promise<Supervision> {
    const code = await this.generateCode();

    const [supervision] = await db
      .insert(supervisions)
      .values({
        ...data,
        code,
        teacherId,
        status: 'draft',
      })
      .returning();

    // Add timeline entry
    await db.insert(supervisionTimeline).values({
      supervisionId: supervision.id,
      actorId: teacherId,
      action: 'created',
      note: 'Supervisi dibuat',
    });

    return supervision;
  }

  /**
   * Submit supervision for review
   */
  async submit(id: string, teacherId: string): Promise<Supervision> {
    const supervision = await this.findById(id);
    if (!supervision) {
      throw AppError.notFound('Supervision not found');
    }

    if (supervision.teacherId !== teacherId) {
      throw AppError.forbidden('You can only submit your own supervisions');
    }

    if (supervision.status !== 'draft' && supervision.status !== 'revisi') {
      throw AppError.badRequest('Only draft or revision supervisions can be submitted');
    }

    const [updated] = await db
      .update(supervisions)
      .set({
        status: 'menunggu',
        submittedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(supervisions.id, id))
      .returning();

    // Add timeline entry
    await db.insert(supervisionTimeline).values({
      supervisionId: id,
      actorId: teacherId,
      action: 'submitted',
      note: 'Supervisi dikirim untuk review',
    });

    return updated;
  }

  /**
   * Review a supervision (Kepala Sekolah)
   */
  async review(
    id: string,
    reviewerId: string,
    data: { score: number; grade: string; note?: string }
  ): Promise<Supervision> {
    const supervision = await this.findById(id);
    if (!supervision) {
      throw AppError.notFound('Supervision not found');
    }

    if (supervision.status !== 'menunggu') {
      throw AppError.badRequest('Only pending supervisions can be reviewed');
    }

    const [updated] = await db
      .update(supervisions)
      .set({
        reviewerId,
        status: 'selesai',
        score: String(data.score),
        grade: data.grade,
        reviewedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(supervisions.id, id))
      .returning();

    // Add timeline entry
    await db.insert(supervisionTimeline).values({
      supervisionId: id,
      actorId: reviewerId,
      action: 'reviewed',
      note: data.note || `Nilai: ${data.score} (${data.grade})`,
    });

    return updated;
  }

  /**
   * Request revision
   */
  async requestRevision(id: string, reviewerId: string, note: string): Promise<Supervision> {
    const supervision = await this.findById(id);
    if (!supervision) {
      throw AppError.notFound('Supervision not found');
    }

    if (supervision.status !== 'menunggu') {
      throw AppError.badRequest('Only pending supervisions can be sent for revision');
    }

    const [updated] = await db
      .update(supervisions)
      .set({
        reviewerId,
        status: 'revisi',
        updatedAt: new Date(),
      })
      .where(eq(supervisions.id, id))
      .returning();

    // Add timeline entry
    await db.insert(supervisionTimeline).values({
      supervisionId: id,
      actorId: reviewerId,
      action: 'revision_requested',
      note: note || 'Perlu revisi',
    });

    return updated;
  }

  /**
   * Get dashboard statistics
   */
  async getStats() {
    const [total] = await db.select({ count: count() }).from(supervisions);
    const [pending] = await db
      .select({ count: count() })
      .from(supervisions)
      .where(eq(supervisions.status, 'menunggu'));
    const [completed] = await db
      .select({ count: count() })
      .from(supervisions)
      .where(eq(supervisions.status, 'selesai'));

    return {
      total: total.count,
      pending: pending.count,
      completed: completed.count,
    };
  }
}

export const supervisionService = new SupervisionService();
