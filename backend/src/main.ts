import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config, isOriginAllowed } from './shared/config.js';
import { AppError } from './shared/errors.js';
import { healthRouter } from './modules/health/routes.js';
import { marketplaceRouter } from './modules/marketplace/routes.js';
import { eventsRouter } from './modules/realtime/events.js';
import { intentsRouter } from './modules/marketplace/intents.js';
import { steamRouter } from './modules/steam/routes.js';
import { authRouter } from './modules/auth/routes.js';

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
  credentials: true,
}));

app.get('/api', (_req, res) => {
  res.json({
    name: 'EliteFloat API',
    version: '0.3.0',
    status: 'scaffold-online',
    docs: '/api/health',
    endpoints: [
      '/api/health',
      '/api/marketplace/listings',
      '/api/marketplace/listings/:id',
      '/api/marketplace/fee?grossCents=10000',
      '/api/marketplace/intents',
      '/api/steam/priceoverview?appid=730&currency=7&market_hash_name=...',
      '/api/auth/steam',
      '/api/auth/steam/callback',
      '/api/auth/me',
      '/api/auth/logout',
      '/api/events (SSE)',
      '/api/events/status',
    ],
    notes: [
      'Steam priceoverview proxy is public (no key) with cache; subject to Steam rate limits/CORS on client side (use backend).',
      'Steam OpenID login is implemented (real verification). Session is DEMO in-memory (use DB for production).',
      'Marketplace/intents are DEMO in-memory unless DB/auth are implemented.',
    ],
  });
});

app.use('/api', healthRouter);
app.use('/api', eventsRouter);
app.use('/api', authRouter);
app.use('/api/steam', steamRouter);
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
