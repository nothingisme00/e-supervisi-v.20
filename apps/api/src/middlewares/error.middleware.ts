import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';

interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

/**
 * Global error handler middleware
 */
export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err);

  // Default error values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let error = 'Internal Server Error';

  // Handle specific error types
  if (err.code === 'VALIDATION_ERROR') {
    statusCode = 400;
    error = 'Validation Error';
  } else if (err.code === 'NOT_FOUND') {
    statusCode = 404;
    error = 'Not Found';
  } else if (err.code === 'UNAUTHORIZED') {
    statusCode = 401;
    error = 'Unauthorized';
  } else if (err.code === 'FORBIDDEN') {
    statusCode = 403;
    error = 'Forbidden';
  } else if (err.code === 'CONFLICT') {
    statusCode = 409;
    error = 'Conflict';
  }

  // Don't leak error details in production
  if (env.isProd && statusCode === 500) {
    message = 'An unexpected error occurred';
  }

  res.status(statusCode).json({
    success: false,
    error,
    message,
    ...(env.isDev && { stack: err.stack }),
  });
};

/**
 * 404 handler for unmatched routes
 */
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`,
  });
};

/**
 * Custom error class for application errors
 */
export class AppError extends Error {
  statusCode: number;
  code: string;

  constructor(message: string, statusCode: number = 500, code: string = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string) {
    return new AppError(message, 400, 'VALIDATION_ERROR');
  }

  static unauthorized(message: string = 'Unauthorized') {
    return new AppError(message, 401, 'UNAUTHORIZED');
  }

  static forbidden(message: string = 'Forbidden') {
    return new AppError(message, 403, 'FORBIDDEN');
  }

  static notFound(message: string = 'Resource not found') {
    return new AppError(message, 404, 'NOT_FOUND');
  }

  static conflict(message: string) {
    return new AppError(message, 409, 'CONFLICT');
  }
}
