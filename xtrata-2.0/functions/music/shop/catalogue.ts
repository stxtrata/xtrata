import type { Env } from '../../lib/db';
import { loadCatalogue } from '../../lib/shop-catalogue';

/**
 * GET /music/shop/catalogue — the 3D record shop's catalogue, built live from the songs the radio has verified on
 * chain (functions/lib/shop-catalogue.ts). Edge-cached for 30 s, so a new song, an artist edition or a newly learnt running length
 * appears within about half a minute. The shop falls back to its built-in snapshot if this is unreachable.
 */
const headers = (cache: string) => ({ 'content-type': 'application/json', 'cache-control': cache, 'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff' });

export async function onRequest(context: { request: Request; env: Env; waitUntil?: (p: Promise<unknown>) => void }) {
  const { request, env } = context;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...headers('no-store'), 'access-control-allow-methods': 'GET,OPTIONS' } });
  if (request.method !== 'GET') return new Response(JSON.stringify({ error: 'GET required' }), { status: 405, headers: headers('no-store') });
  const url = new URL(request.url);
  const key = new Request(url.origin + '/music/shop/catalogue', { method: 'GET' });
  const edge = (globalThis as { caches?: { default?: Cache } }).caches?.default ?? null;
  if (edge) { const hit = await edge.match(key); if (hit) return hit; }
  try {
    const body = new Response(JSON.stringify(await loadCatalogue(env)), { status: 200, headers: headers('public, max-age=15, s-maxage=30, stale-while-revalidate=120') });
    if (edge) { const put = edge.put(key, body.clone()).catch(() => undefined); if (context.waitUntil) context.waitUntil(put); else await put; }
    return body;
  } catch {
    // the shop then keeps its built-in catalogue
    return new Response(JSON.stringify({ error: 'Catalogue unavailable' }), { status: 503, headers: headers('no-store') });
  }
}
