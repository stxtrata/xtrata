import { backupFor, gate, saveBackup, type PppEnv } from '../../lib/radio-listening-wallet';
import { isMainnetStandardAddress } from '../../../src/lib/listening-wallet/link';
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

/**
 * Backup proofs (claude/radio-backup-proof.md): a player's own signed statement that its 24 backup words were checked.
 * GET  /radio/listening-wallet/backup?player=SP…  → { backup: { player, at, signature } | null } (public)
 * POST /radio/listening-wallet/backup            → keep a proof signed by the player's own key (same origin only)
 * The wallet box on another device checks the signature itself before it takes a proof back.
 */
export async function onRequest({ request, env }: { request: Request; env: PppEnv }) {
  try {
    if (request.method === 'GET') {
      const player = new URL(request.url).searchParams.get('player');
      if (!isMainnetStandardAddress(player)) return reply({ error: 'Mainnet wallet address required' }, 400);
      return reply({ backup: await backupFor(env, player!) });
    }
    if (request.method !== 'POST') return reply({ error: 'GET or POST required' }, 405);
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin || request.headers.get('sec-fetch-site') === 'cross-site') return reply({ error: 'Same origin required' }, 403);
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'JSON required' }, 415);
    const text = await request.text();
    if (text.length > 2000) return reply({ error: 'Too large' }, 413);
    let body: unknown;
    try { body = JSON.parse(text); } catch { return reply({ error: 'Invalid JSON' }, 400); }
    const g = gate(env, null, request);
    if (!g.enabled || !g.here) return reply({ error: 'Backups are kept on the pay-per-play radio only.' }, 403);
    return reply({ backup: await saveBackup(env, body) });
  } catch (error) {
    const e = error as { status?: number; message?: string };
    if (e.status) return reply({ error: e.message }, e.status);
    console.warn('[radio:listening-wallet]', { reason: 'backup-failed' });
    return reply({ error: 'Could not keep the backup proof right now. Nothing changed.' }, 500);
  }
}
