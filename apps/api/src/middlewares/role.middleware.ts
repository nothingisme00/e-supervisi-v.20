import { Request, Response, NextFunction } from 'express';

type Role = 'admin' | 'kepala_sekolah' | 'guru';

/**
 * Middleware factory to require specific roles
 */
export const requireRole = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'You must be logged in to access this resource',
      });
    }

    const userRole = req.user.role as Role;

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: `Access denied. Required roles: ${allowedRoles.join(', ')}`,
      });
    }

    next();
  };
};

/**
 * Shorthand middlewares for common role checks
 */
export const requireAdmin = requireRole('admin');
export const requireKepsek = requireRole('kepala_sekolah');
export const requireAdminOrKepsek = requireRole('admin', 'kepala_sekolah');
export const requireGuru = requireRole('guru');
export const requireAnyRole = requireRole('admin', 'kepala_sekolah', 'guru');
