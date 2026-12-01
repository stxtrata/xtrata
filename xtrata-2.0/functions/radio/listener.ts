import { gate, type PppEnv } from '../lib/radio-listening-wallet';
import { applyListener, listenerOf, listenerView } from '../lib/radio-listener';
import { isMainnetStandardAddress } from '../../src/lib/listening-wallet/link';
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

/**
 * Wallets under one player (claude/listener-umbrella-plan.md).
 * GET  /radio/listener?listener=SP…  → the player's public view: its listed wallets, main name, cooling-off (public)
 * GET  /radio/listener?wallet=SP…    → { listener } the player a wallet is listed under, or null (hidden ones are not said)
 * POST /radio/listener               → { request, walletSignature?, listenerSignature? }: join, leave, primary, hide, show,
 *                                      or read (the player's own view, hidden wallets included). Same origin only.
 */
export async function onRequest({ request, env }: { request: Request; env: PppEnv }) {
  try {
    if (request.method === 'GET') {
      const url = new URL(request.url);
      const listener = url.searchParams.get('listener'), wallet = url.searchParams.get('wallet');
      if (listener !== null) {
        if (!isMainnetStandardAddress(listener)) return reply({ error: 'Mainnet wallet address required' }, 400);
        return reply({ view: await listenerView(env, listener, false) });
      }
      if (!isMainnetStandardAddress(wallet)) return reply({ error: 'Mainnet wallet address required' }, 400);
      return reply({ listener: await listenerOf(env, wallet!) });
    }
    if (request.method !== 'POST') return reply({ error: 'GET or POST required' }, 405);
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin || request.headers.get('sec-fetch-site') === 'cross-site') return reply({ error: 'Same origin required' }, 403);
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'JSON required' }, 415);
    const text = await request.text();
    if (text.length > 4000) return reply({ error: 'Too large' }, 413);
    let body: any;
    try { body = JSON.parse(text); } catch { return reply({ error: 'Invalid JSON' }, 400); }
    const g = gate(env, null, request);
    if (!g.enabled || !g.here) return reply({ error: 'Wallets are joined on the pay-per-play radio only.' }, 403);
    return reply({ view: await applyListener(env, body) });
  } catch (error) {
    const e = error as { status?: number; message?: string };
    if (e.status) return reply({ error: e.message }, e.status);
    console.warn('[radio:listener]', { reason: 'listener-failed' });
    return reply({ error: 'Could not change the wallets under this player right now. Nothing changed.' }, 500);
  }
}
