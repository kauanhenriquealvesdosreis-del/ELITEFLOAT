import { Router } from 'express';
import { config } from '../../shared/config.js';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'elitefloat-backend',
    env: config.nodeEnv,
    time: new Date().toISOString(),
    integrations: {
      database: config.databaseUrl ? 'configured' : 'not_configured',
      steam_openid: 'available (no key required)',
      steam_market_priceoverview: 'available (public, cached)',
      steam_api_key: config.steamApiKey ? 'configured' : 'not_configured',
      payments: config.paymentProvider !== 'none' ? 'configured' : 'not_configured',
    },
    notes: [
      'Steam OpenID login is implemented (real verification).',
      'Steam market priceoverview proxy is implemented (public, no API key, cached).',
      'Marketplace/intents are DEMO in-memory unless DB/auth are implemented.',
    ],
  });
});
