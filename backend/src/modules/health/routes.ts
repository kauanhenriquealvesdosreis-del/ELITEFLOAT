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
      steam: config.steamApiKey ? 'configured' : 'not_configured',
      payments: config.paymentProvider !== 'none' ? 'configured' : 'not_configured',
    },
    notes: [
      'Backend core scaffold. No real Steam/payment/DB integration wired yet.',
      'Marketplace endpoints currently serve DEMO data only.',
    ],
  });
});
