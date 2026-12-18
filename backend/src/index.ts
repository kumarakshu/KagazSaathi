import fs from 'node:fs';
import path from 'node:path';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { createRateLimiter } from './middleware/rateLimit.js';
import { documentRouter } from './routes/document.js';
import { healthRouter } from './routes/health.js';

const app = express();

// Trust first proxy hop (Cloud Run / Vite dev proxy) for accurate client IP rate limiting.
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy:
      env.NODE_ENV === 'production'
        ? {
            directives: {
              defaultSrc: ["'self'"],
              imgSrc: ["'self'", 'data:', 'blob:'],
              styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
              fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
              scriptSrc: ["'self'"],
              connectSrc: ["'self'"],
            },
          }
        : false,
  })
);

const allowedOrigins = new Set(
  env.CORS_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin/non-browser calls (no Origin header) and explicitly allowed origins.
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
  })
);

app.use(express.json({ limit: '2mb' }));

// Privacy-safe access logger: records method, path, status, and duration without bodies or PII.
app.use('/api', (req, res, next) => {
  const startedAt = Date.now();
  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    console.info(
      `[API] ${req.method} ${req.baseUrl}${req.path} -> ${res.statusCode} (${durationMs}ms)`
    );
  });
  next();
});

const generalApiLimiter = createRateLimiter({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  maxRequests: env.RATE_LIMIT_MAX_AI * 5,
  keyPrefix: 'api',
});

const aiEndpointLimiter = createRateLimiter({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  maxRequests: env.RATE_LIMIT_MAX_AI,
  keyPrefix: 'ai',
});

app.use('/api', generalApiLimiter, healthRouter);
app.use('/api/documents', aiEndpointLimiter, documentRouter);

// In production (Cloud Run), serve the compiled React frontend from frontend/dist
const frontendDistDir = path.resolve(process.cwd(), '../frontend/dist');
const altFrontendDistDir = path.resolve(process.cwd(), 'frontend/dist');
const staticDir = fs.existsSync(frontendDistDir)
  ? frontendDistDir
  : fs.existsSync(altFrontendDistDir)
    ? altFrontendDistDir
    : null;

if (env.NODE_ENV === 'production' && staticDir) {
  app.use(express.static(staticDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next();
      return;
    }
    res.sendFile(path.join(staticDir, 'index.html'));
  });
}

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(
    `[KagazSaathi] Backend listening on port ${env.PORT} (project=${env.GOOGLE_CLOUD_PROJECT}, location=${env.GOOGLE_CLOUD_LOCATION}, model=${env.GEMINI_MODEL})`
  );
});
