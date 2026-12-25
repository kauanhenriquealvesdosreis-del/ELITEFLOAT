import { Router } from 'express';
import crypto from 'node:crypto';
import { config } from '../../shared/config.js';
import { badRequest } from '../../shared/errors.js';

export const authRouter = Router();

const STEAM_OPENID_ENDPOINT = 'https://steamcommunity.com/openid/login';
const STEAM_ID_RE = /^https:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/;

type Session = { id: string; steamId64: string; createdAt: string };
const sessions = new Map<string, Session>(); // DEMO in-memory. Production: DB + secure session store.

function makeSessionId() { return crypto.randomBytes(24).toString('hex'); }
function parseCookies(header?: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (!k) continue;
    out[k] = decodeURIComponent(rest.join('=') || '');
  }
  return out;
}
function getSession(req: any): Session | null {
  const cookies = parseCookies(req.headers.cookie);
  const sid = cookies['ef_session'];
  if (!sid) return null;
  return sessions.get(sid) || null;
}
function setSessionCookie(res: any, sid: string) {
  // Cross-site (GitHub Pages -> API) requires SameSite=None; Secure in production.
  const sameSite = config.isProduction ? 'None' : 'Lax';
  const secure = config.isProduction ? '; Secure' : '';
  res.setHeader('Set-Cookie', `ef_session=${encodeURIComponent(sid)}; HttpOnly; Path=/; SameSite=${sameSite}; Max-Age=${60 * 60 * 24 * 7}${secure}`);
}
function clearSessionCookie(res: any) {
  res.setHeader('Set-Cookie', `ef_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
}

function getBaseUrl(req: any): string {
  // Prefer explicit config, else infer.
  if (config.publicBaseUrl) return config.publicBaseUrl.replace(/\/+$/, '');
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `${proto}://${host}`;
}

authRouter.get('/auth/steam', (req, res) => {
  const base = getBaseUrl(req);
  const returnTo = `${base}/api/auth/steam/callback`;
  const realm = `${base}/`;
  const params = new URLSearchParams({
    'openid.ns': 'http://specs.openid.net/auth/2.0',
    'openid.mode': 'checkid_setup',
    'openid.return_to': returnTo,
    'openid.realm': realm,
    'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
    'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
  });
  res.redirect(`${STEAM_OPENID_ENDPOINT}?${params.toString()}`);
});

authRouter.get('/auth/steam/callback', async (req, res, next) => {
  try {
    const query = req.query as Record<string, string | undefined>;
    const claimedId = query['openid.claimed_id'];
    const identity = query['openid.identity'];
    const returnTo = query['openid.return_to'];
    const opEndpoint = query['openid.op_endpoint'];
    const mode = query['openid.mode'];
    const base = getBaseUrl(req);
    const expectedReturn = `${base}/api/auth/steam/callback`;

    if (mode !== 'id_res') throw badRequest('Invalid OpenID mode');
    if (!claimedId || !identity || claimedId !== identity) throw badRequest('Invalid OpenID identity');
    const m = claimedId.match(STEAM_ID_RE);
    if (!m) throw badRequest('Invalid SteamID');
    if (!returnTo || !returnTo.startsWith(expectedReturn)) throw badRequest('Invalid return_to');
    if (opEndpoint !== STEAM_OPENID_ENDPOINT) throw badRequest('Invalid OP endpoint');

    // Verify with Steam (server-to-server)
    const body = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) {
      if (typeof v === 'string') body.set(k, v);
    }
    body.set('openid.mode', 'check_authentication');

    const verifyRes = await fetch(STEAM_OPENID_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'text/plain' },
      body,
    });
    const text = await verifyRes.text();
    const isValid = /is_valid\s*:\s*true/i.test(text);
    if (!isValid) throw badRequest('Steam OpenID verification failed');

    const steamId64 = m[1];
    const sid = makeSessionId();
    sessions.set(sid, { id: sid, steamId64, createdAt: new Date().toISOString() });
    setSessionCookie(res, sid);

    const frontend = config.frontendBaseUrl || '/';
    const redirect = new URL(frontend, frontend.startsWith('http') ? undefined : `${base}/`);
    redirect.hash = '#/conta';
    redirect.searchParams.set('steam_login', 'ok');
    res.redirect(redirect.toString());
  } catch (err) { next(err); }
});

authRouter.get('/auth/me', (req, res) => {
  const session = getSession(req);
  if (!session) return res.status(401).json({ authenticated: false });
  res.json({
    authenticated: true,
    source: 'DEMO_IN_MEMORY_SESSION',
    user: {
      steamId64: session.steamId64,
      profileUrl: `https://steamcommunity.com/profiles/${session.steamId64}`,
    },
  });
});

authRouter.post('/auth/logout', (req, res) => {
  const session = getSession(req);
  if (session) sessions.delete(session.id);
  clearSessionCookie(res);
  res.json({ ok: true });
});