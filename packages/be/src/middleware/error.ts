import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error({ error: err.message, stack: err.stack }, 'Error occurred');

  // Prisma errors
  if (err.name === 'PrismaClientKnownRequestError') {
    return res.status(400).json({
      statusCode: 400,
      message: 'Database error occurred',
    });
  }

  // Zod errors (should be handled by validation middleware)
  if (err.name === 'ZodError') {
    return res.status(400).json({
      statusCode: 400,
      message: 'Validation error',
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      statusCode: 401,
      message: 'Invalid token',
    });
  }

  // Default error
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    statusCode,
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
  });
}
