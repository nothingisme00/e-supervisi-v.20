import { db } from '../config/database';
import { users, User, NewUser } from '../db/schema';
import { eq, ilike, and, count, desc } from 'drizzle-orm';
import { AppError } from '../middlewares';
import { auth } from '../config/auth';

export class UserService {
  /**
   * Get all users with optional filtering
   */
  async findAll(params: {
    search?: string;
    role?: 'admin' | 'kepala_sekolah' | 'guru';
    status?: 'active' | 'inactive' | 'pending';
    page?: number;
    limit?: number;
  }) {
    const { search, role, status, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (search) {
      conditions.push(ilike(users.name, `%${search}%`));
    }
    if (role) {
      conditions.push(eq(users.role, role));
    }
    if (status) {
      conditions.push(eq(users.status, status));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get items
    const items = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        nik: users.nik,
        role: users.role,
        status: users.status,
        subjectId: users.subjectId,
        levelId: users.levelId,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(whereClause)
      .limit(limit)
      .offset(offset)
      .orderBy(desc(users.createdAt));

    // Get total count
    const [{ total }] = await db
      .select({ total: count() })
      .from(users)
      .where(whereClause);

    return { items, total };
  }

  /**
   * Get a user by ID
   */
  async findById(id: string): Promise<Omit<User, 'emailVerified' | 'image'> | null> {
    const [user] = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        nik: users.nik,
        role: users.role,
        status: users.status,
        subjectId: users.subjectId,
        levelId: users.levelId,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return user || null;
  }

  /**
   * Update a user
   */
  async update(id: string, data: Partial<Omit<NewUser, 'email'>>): Promise<User> {
    const existing = await this.findById(id);
    if (!existing) {
      throw AppError.notFound('User not found');
    }

    const [updated] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    return updated;
  }

  /**
   * Delete a user
   */
  async delete(id: string): Promise<void> {
    const existing = await this.findById(id);
    if (!existing) {
      throw AppError.notFound('User not found');
    }

    await db.delete(users).where(eq(users.id, id));
  }

  /**
   * Get teachers only
   */
  async getTeachers(params: { search?: string; page?: number; limit?: number }) {
    return this.findAll({ ...params, role: 'guru', status: 'active' });
  }

  /**
   * Get dashboard statistics
   */
  async getStats() {
    const [totalUsers] = await db.select({ count: count() }).from(users);
    const [activeUsers] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.status, 'active'));
    const [pendingUsers] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.status, 'pending'));
    const [teachers] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.role, 'guru'));

    return {
      total: totalUsers.count,
      active: activeUsers.count,
      pending: pendingUsers.count,
      teachers: teachers.count,
    };
  }
}

export const userService = new UserService();
