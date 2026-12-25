import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config, isOriginAllowed } from './shared/config.js';
import { AppError } from './shared/errors.js';
import { healthRouter } from './modules/health/routes.js';
import { marketplaceRouter } from './modules/marketplace/routes.js';
import { eventsRouter } from './modules/realtime/events.js';
import { intentsRouter } from './modules/marketplace/intents.js';

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '100kb' }));
app.use(cors({
  origin(origin, cb) {
    // Allow no-origin (curl/local) and configured origins / GitHub Pages.
    if (!origin || isOriginAllowed(origin)) return cb(null, true);
    return cb(null, false);
  },
}));

app.get('/api', (_req, res) => {
  res.json({
    name: 'EliteFloat API',
    version: '0.2.0',
    status: 'scaffold-online',
    docs: '/api/health',
    endpoints: [
      '/api/health',
      '/api/marketplace/listings',
      '/api/marketplace/listings/:id',
      '/api/marketplace/fee?grossCents=10000',
      '/api/marketplace/intents',
      '/api/events (SSE)',
      '/api/events/status',
    ],
    notes: [
      'Marketplace/intents are DEMO in-memory unless DB/auth are implemented.',
      'Configure CORS_ORIGIN / CORS_ALLOW_GITHUB_PAGES for your frontend origin.',
    ],
  });
});

app.use('/api', healthRouter);
app.use('/api', eventsRouter);
app.use('/api/marketplace', marketplaceRouter);
app.use('/api/marketplace', intentsRouter);

app.use((_req, _res, next) => next(new AppError(404, 'NOT_FOUND', 'Route not found')));

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: { code: err.code, message: err.message, details: err.details ?? null } });
  }
  console.error('[unhandled_error]', err);
  return res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } });
});

app.listen(config.port, () => {
  console.log(`EliteFloat backend listening on http://localhost:${config.port} (${config.nodeEnv})`);
});

export default app;
