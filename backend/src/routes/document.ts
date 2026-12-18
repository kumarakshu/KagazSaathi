import { Router } from 'express';
import {
  AppHttpError,
  uploadMiddleware,
  validateUploadedFileSignature,
} from '../middleware/upload.js';
import { askRequestSchema, replyRequestSchema } from '../schemas/document.schema.js';
import { analyzeUploadedDocument } from '../services/documentAnalyzer.js';
import { askAboutDocument } from '../services/documentChat.js';
import { generateDocumentReply } from '../services/replyGenerator.js';

export const documentRouter = Router();

documentRouter.post(
  '/analyze',
  uploadMiddleware.single('document'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        throw new AppHttpError(
          400,
          'MISSING_FILE',
          'Please upload an image or PDF document under the "document" field.'
        );
      }

      validateUploadedFileSignature(req.file.buffer, req.file.mimetype);

      const analysis = await analyzeUploadedDocument(
        req.file.buffer,
        req.file.mimetype
      );

      const meta = {
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
        analyzedAt: new Date().toISOString(),
      };

      // Release in-memory buffer reference immediately after processing.
      req.file.buffer = Buffer.alloc(0);

      res.json({
        success: true,
        meta,
        analysis,
      });
    } catch (error) {
      if (req.file?.buffer) {
        req.file.buffer = Buffer.alloc(0);
      }
      next(error);
    }
  }
);

documentRouter.post('/reply', async (req, res, next) => {
  try {
    const parsed = replyRequestSchema.parse(req.body);
    const reply = await generateDocumentReply(parsed);

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    next(error);
  }
});

documentRouter.post('/ask', async (req, res, next) => {
  try {
    const parsed = askRequestSchema.parse(req.body);
    const result = await askAboutDocument(parsed);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
});
