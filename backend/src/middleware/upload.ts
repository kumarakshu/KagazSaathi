import multer from 'multer';
import { env } from '../config/env.js';

export const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const maxBytes = env.MAX_FILE_SIZE_MB * 1024 * 1024;

// Memory storage only: uploaded documents are processed in RAM and never written to disk.
export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: maxBytes,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(
        new AppHttpError(
          400,
          'INVALID_FILE_TYPE',
          'Unsupported file type. Please upload a PDF, JPG, PNG, or WEBP document.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

/**
 * Verifies file magic bytes against declared MIME type so disguised or
 * corrupted files are rejected before calling Vertex AI.
 */
export function validateUploadedFileSignature(
  buffer: Buffer,
  mimeType: string
): void {
  if (!buffer || buffer.length === 0) {
    throw new AppHttpError(
      400,
      'EMPTY_FILE',
      'Uploaded file is empty. Please choose a valid document.'
    );
  }

  let matches = false;
  if (mimeType === 'application/pdf') {
    matches = buffer.subarray(0, 5).toString('ascii') === '%PDF-';
  } else if (mimeType === 'image/jpeg') {
    matches =
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;
  } else if (mimeType === 'image/png') {
    matches =
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a;
  } else if (mimeType === 'image/webp') {
    matches =
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  }

  if (!matches) {
    throw new AppHttpError(
      400,
      'INVALID_FILE_SIGNATURE',
      'The file content does not match a valid PDF, JPG, PNG, or WEBP document.'
    );
  }
}

export class AppHttpError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.name = 'AppHttpError';
  }
}
