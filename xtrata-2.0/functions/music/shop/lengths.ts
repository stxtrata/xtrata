import type { Env } from '../../lib/db';
import { reportLength } from '../../lib/shop-catalogue';
import { ipHash } from '../../lib/radio-gifts';

/**
 * POST /music/shop/lengths {id, seconds} — a visitor's browser reports a song's running length the first time it
 * loads that song and the catalogue only had an estimate. See reportLength for the checks. No IP is stored, only a
 * salted hash used for the per-address limit and to count each visitor once per song.
 */
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });

export async function onRequest({ request, env }: { request: Request; env: Env }) {
  if (request.method !== 'POST') return reply({ error: 'POST required' }, 405);
  let body: { id?: unknown; seconds?: unknown };
  try { body = await request.json(); } catch { return reply({ error: 'JSON body required' }, 400); }
  const id = Number(body?.id), seconds = Number(body?.seconds);
  const who = ipHash(env as never, request.headers.get('cf-connecting-ip')) ?? 'unknown';
  try {
    const r = await reportLength(env, id, seconds, who);
    return r.ok ? reply({ id, seconds: r.seconds, stored: r.stored }) : reply({ error: r.error }, r.status);
  } catch {
    return reply({ error: 'Could not store the length right now' }, 503);
  }
}
