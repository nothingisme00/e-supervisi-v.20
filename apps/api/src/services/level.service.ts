import { db } from '../config/database';
import { levels, Level, NewLevel } from '../db/schema';
import { eq, ilike, and, count, asc } from 'drizzle-orm';
import { AppError } from '../middlewares';

export class LevelService {
  /**
   * Get all levels with optional filtering
   */
  async findAll(params: {
    search?: string;
    category?: string;
    status?: 'aktif' | 'inaktif';
    page?: number;
    limit?: number;
  }) {
    const { search, category, status, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (search) {
      conditions.push(ilike(levels.name, `%${search}%`));
    }
    if (category) {
      conditions.push(eq(levels.category, category));
    }
    if (status) {
      conditions.push(eq(levels.status, status));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get items
    const items = await db
      .select()
      .from(levels)
      .where(whereClause)
      .limit(limit)
      .offset(offset)
      .orderBy(asc(levels.category), asc(levels.order));

    // Get total count
    const [{ total }] = await db
      .select({ total: count() })
      .from(levels)
      .where(whereClause);

    return { items, total };
  }

  /**
   * Get a level by ID
   */
  async findById(id: string): Promise<Level | null> {
    const [level] = await db
      .select()
      .from(levels)
      .where(eq(levels.id, id))
      .limit(1);

    return level || null;
  }

  /**
   * Create a new level
   */
  async create(data: NewLevel): Promise<Level> {
    const [level] = await db.insert(levels).values(data).returning();
    return level;
  }

  /**
   * Update a level
   */
  async update(id: string, data: Partial<NewLevel>): Promise<Level> {
    const existing = await this.findById(id);
    if (!existing) {
      throw AppError.notFound('Level not found');
    }

    const [updated] = await db
      .update(levels)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(levels.id, id))
      .returning();

    return updated;
  }

  /**
   * Delete a level
   */
  async delete(id: string): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) {
      throw AppError.notFound('Level not found');
    }

    await db.delete(levels).where(eq(levels.id, id));
  }

  /**
   * Get all unique categories
   */
  async getCategories(): Promise<string[]> {
    const results = await db
      .selectDistinct({ category: levels.category })
      .from(levels)
      .orderBy(asc(levels.category));

    return results.map(r => r.category);
  }
}

export const levelService = new LevelService();
