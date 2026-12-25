import { Router } from 'express';
import type { Request, Response } from 'express';

type EventName = 'hello' | 'listing.created' | 'listing.updated' | 'market.intent';
export interface ServerEvent {
  id: string;
  event: EventName;
  data: unknown;
  at: string;
}

const clients = new Set<Response>();
let seq = 0;

function nextId() { seq += 1; return `${Date.now()}-${seq}`; }

export function publish(event: EventName, data: unknown): ServerEvent {
  const payload: ServerEvent = { id: nextId(), event, data, at: new Date().toISOString() };
  const block = `id: ${payload.id}\nevent: ${payload.event}\ndata: ${JSON.stringify(payload.data)}\n\n`;
  for (const res of clients) {
    res.write(block);
  }
  return payload;
}

export const eventsRouter = Router();

// SSE stream: clients receive real-time marketplace events.
eventsRouter.get('/events', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  res.write(`event: hello\ndata: ${JSON.stringify({ ok: true, at: new Date().toISOString(), note: 'EliteFloat SSE connected' })}\n\n`);
  clients.add(res);
  const keep = setInterval(() => { res.write(': keepalive\n\n'); }, 25000);
  req.on('close', () => { clearInterval(keep); clients.delete(res); });
});

eventsRouter.get('/events/status', (_req, res) => {
  res.json({ clients: clients.size, ok: true });
});
