import { db } from '../config/database';
import { subjects, Subject, NewSubject } from '../db/schema';
import { eq, ilike, and, count } from 'drizzle-orm';
import { AppError } from '../middlewares';

export class SubjectService {
  /**
   * Get all subjects with optional filtering
   */
  async findAll(params: {
    search?: string;
    level?: 'SD' | 'SMP' | 'SMA';
    status?: 'aktif' | 'inaktif';
    page?: number;
    limit?: number;
  }) {
    const { search, level, status, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (search) {
      conditions.push(ilike(subjects.name, `%${search}%`));
    }
    if (level) {
      conditions.push(eq(subjects.level, level));
    }
    if (status) {
      conditions.push(eq(subjects.status, status));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get items
    const items = await db
      .select()
      .from(subjects)
      .where(whereClause)
      .limit(limit)
      .offset(offset)
      .orderBy(subjects.name);

    // Get total count
    const [{ total }] = await db
      .select({ total: count() })
      .from(subjects)
      .where(whereClause);

    return { items, total };
  }

  /**
   * Get a subject by ID
   */
  async findById(id: string): Promise<Subject | null> {
    const [subject] = await db
      .select()
      .from(subjects)
      .where(eq(subjects.id, id))
      .limit(1);

    return subject || null;
  }

  /**
   * Create a new subject
   */
  async create(data: NewSubject): Promise<Subject> {
    // Check if code already exists
    const [existing] = await db
      .select()
      .from(subjects)
      .where(eq(subjects.code, data.code))
      .limit(1);

    if (existing) {
      throw AppError.conflict(`Subject with code "${data.code}" already exists`);
    }

    const [subject] = await db.insert(subjects).values(data).returning();
    return subject;
  }

  /**
   * Update a subject
   */
  async update(id: string, data: Partial<NewSubject>): Promise<Subject> {
    // Check if subject exists
    const existing = await this.findById(id);
    if (!existing) {
      throw AppError.notFound('Subject not found');
    }

    // If updating code, check for conflicts
    if (data.code && data.code !== existing.code) {
      const [conflict] = await db
        .select()
        .from(subjects)
        .where(eq(subjects.code, data.code))
        .limit(1);

      if (conflict) {
        throw AppError.conflict(`Subject with code "${data.code}" already exists`);
      }
    }

    const [updated] = await db
      .update(subjects)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(subjects.id, id))
      .returning();

    return updated;
  }

  /**
   * Delete a subject
   */
  async delete(id: string): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) {
      throw AppError.notFound('Subject not found');
    }

    await db.delete(subjects).where(eq(subjects.id, id));
  }
}

export const subjectService = new SubjectService();
