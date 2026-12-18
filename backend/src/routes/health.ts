import { Router } from 'express';
import { env } from '../config/env.js';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'kagazsaathi-backend',
    vertexai: env.GOOGLE_GENAI_USE_VERTEXAI,
    project: env.GOOGLE_CLOUD_PROJECT,
    location: env.GOOGLE_CLOUD_LOCATION,
    model: env.GEMINI_MODEL,
    timestamp: new Date().toISOString(),
  });
});
