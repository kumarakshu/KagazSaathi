import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { ZodError } from 'zod';
import { env } from '../config/env.js';
import { AppHttpError } from './upload.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Never log req.body or req.file contents to avoid leaking sensitive document data.
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      res.status(413).json({
        error: 'FILE_TOO_LARGE',
        message: `File exceeds the ${env.MAX_FILE_SIZE_MB} MB size limit.`,
      });
      return;
    }
    res.status(400).json({
      error: 'UPLOAD_ERROR',
      message: err.message,
    });
    return;
  }

  if (err instanceof AppHttpError) {
    res.status(err.statusCode).json({
      error: err.code,
      message: err.message,
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Invalid request payload.',
      details: err.errors.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  const safeMessage =
    err instanceof Error ? err.message : 'An unexpected error occurred.';
  console.error('[API Error]', safeMessage);

  res.status(500).json({
    error: 'INTERNAL_ERROR',
    message:
      env.NODE_ENV === 'production'
        ? 'Unable to process request right now. Please try again.'
        : safeMessage,
  });
}
