import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CORS_ORIGIN: z.string().default('http://localhost:5173,http://127.0.0.1:5173'),
  CORS_ALLOW_GITHUB_PAGES: z.coerce.boolean().default(true),
  PUBLIC_BASE_URL: z.string().optional(),
  FRONTEND_BASE_URL: z.string().optional(),
  DATABASE_URL: z.string().optional(),
  SESSION_SECRET: z.string().default('dev-only-replace-me'),
  STEAM_API_KEY: z.string().optional(),
  STEAM_OPENID_RETURN_URL: z.string().optional(),
  PAYMENT_PROVIDER: z.string().default('none'),
  PAYMENT_WEBHOOK_SECRET: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const env = parsed.data;

export const config = {
  nodeEnv: env.NODE_ENV,
  port: env.PORT,
  corsOrigins: env.CORS_ORIGIN.split(',').map((s) => s.trim()).filter(Boolean),
  corsAllowGithubPages: env.CORS_ALLOW_GITHUB_PAGES,
  publicBaseUrl: env.PUBLIC_BASE_URL || '',
  frontendBaseUrl: env.FRONTEND_BASE_URL || '',
  databaseUrl: env.DATABASE_URL || '',
  sessionSecret: env.SESSION_SECRET,
  steamApiKey: env.STEAM_API_KEY || '',
  steamOpenIdReturnUrl: env.STEAM_OPENID_RETURN_URL || '',
  paymentProvider: env.PAYMENT_PROVIDER,
  paymentWebhookSecret: env.PAYMENT_WEBHOOK_SECRET || '',
  isProduction: env.NODE_ENV === 'production',
};

export function isOriginAllowed(origin: string): boolean {
  if (config.corsOrigins.includes(origin)) return true;
  if (config.corsAllowGithubPages) {
    try {
      const url = new URL(origin);
      if (url.protocol === 'https:' && url.hostname.endsWith('.github.io')) return true;
    } catch { /* ignore */ }
  }
  return false;
}
