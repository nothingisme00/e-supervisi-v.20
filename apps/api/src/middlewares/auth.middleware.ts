import { Request, Response, NextFunction } from 'express';
import { auth } from '../config/auth';
import { env } from '../config/env';

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        name: string;
        role: string;
        status: string;
        nik?: string;
        subjectId?: string;
        levelId?: string;
      };
      session?: {
        id: string;
        userId: string;
        expiresAt: Date;
      };
    }
  }
}

/**
 * Middleware to require authentication
 * In development mode, also accepts X-User-* headers for localStorage-based auth
 */
export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // First try better-auth session
    const session = await auth.api.getSession({
      headers: req.headers as Record<string, string>,
    });

    if (session) {
      // Check if user is active
      if (session.user.status !== 'active') {
        return res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'Your account is not active. Please contact an administrator.',
        });
      }

      req.user = session.user as any;
      req.session = session.session as any;
      return next();
    }

    // Development mode: Allow X-User headers for localStorage-based auth
    if (env.isDev) {
      const userId = req.headers['x-user-id'] as string;
      const userRole = req.headers['x-user-role'] as string;
      const userName = req.headers['x-user-name'] as string;

      if (userId && userRole) {
        req.user = {
          id: userId,
          email: '',
          name: userName || 'Dev User',
          role: userRole,
          status: 'active',
        };
        return next();
      }
    }

    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'You must be logged in to access this resource',
    });
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Authentication failed',
    });
  }
};

/**
 * Middleware to optionally get user if authenticated
 */
export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const session = await auth.api.getSession({
      headers: req.headers as Record<string, string>,
    });

    if (session && session.user.status === 'active') {
      req.user = session.user as any;
      req.session = session.session as any;
    }
    next();
  } catch (error) {
    // Continue without auth
    next();
  }
};
