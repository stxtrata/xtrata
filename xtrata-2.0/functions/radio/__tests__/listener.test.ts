import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import { onRequest as listener } from '../listener';
import { signListenerStatement, LISTENER_COOLING_MS, type ListenerAction } from '../../../src/lib/listening-wallet/listener';
import { linkHash } from '../../../src/lib/listening-wallet/link';
import { createStacksPrivateKey, signMessageHashRsv } from '@stacks/transactions';

const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const DAY = 24 * 3600_000;
let now = Date.parse('2026-12-01T12:00:00Z');
let db: any, env: any;
const P = key(), Q = key(), A = key(), B = key(), C = key(), LINKED = key();
const host = 'radio.xtrata.test';

beforeEach(() => {
  now = Date.parse('2026-12-01T12:00:00Z');
  vi.spyOn(Date, 'now').mockImplementation(() => now);
  db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../../migrations/026_radio_listening_wallets.sql', import.meta.url), 'utf8'));
  env = {
    RADIO_PPP_ENABLED: '1', RADIO_PPP_ALLOWLIST: 'all', RADIO_LISTENING_WALLET_ORIGIN: 'https://wallet.xtrata.xyz', RADIO_PPP_HOST: host,
    DB: { prepare(sql: string) { let binds: any[] = []; return { bind(...a: any[]) { binds = a; return this; }, async all() { return { results: db.prepare(sql).all(...binds) }; }, async run() { return db.prepare(sql).run(...binds); } }; } }
  };
});
afterEach(() => { db.close(); vi.restoreAllMocks(); });

/** A statement signed by the wallet, the player, or both. */
const signed = (action: ListenerAction, player: string, wallet: string, by: { wallet?: boolean; player?: boolean } = { wallet: true, player: true }, listenerAddr = addr(player)) => {
  const request = { action, listener: listenerAddr, wallet: action === 'read' ? addr(player) : addr(wallet), issued: now };
  return { request, ...(by.wallet ? { walletSignature: signListenerStatement(request, wallet) } : {}), ...(by.player ? { listenerSignature: signListenerStatement(request, player) } : {}) };
};
const post = async (body: unknown) => {
  const r = await listener({ env, request: new Request(`https://${host}/radio/listener`, { method: 'POST', headers: { origin: `https://${host}`, 'content-type': 'application/json' }, body: JSON.stringify(body) }) });
  return { status: r.status, body: await r.json() };
};
const view = async (player: string) => (await (await listener({ env, request: new Request(`https://${host}/radio/listener?listener=${addr(player)}`) })).json()).view;
const later = (ms: number) => { now += ms; };
const link = (player: string, main: string) => {
  const l = { main: addr(main), listening: addr(player), issued: now };
  const sig = (k: string) => signMessageHashRsv({ messageHash: linkHash(l), privateKey: createStacksPrivateKey(k) }).data;
  db.prepare('INSERT INTO radio_listening_wallets(listening,main,issued,main_signature,listening_signature,created_at,updated_at) VALUES(?,?,?,?,?,?,?)').run(l.listening, l.main, l.issued, sig(main), sig(player), now, now);
};

describe('wallets under one player', () => {
  it('a wallet joins only when it and the player both sign; then it is listed', async () => {
    expect((await post(signed('join', P, A, { wallet: true }))).status).toBe(400);
    expect((await post(signed('join', P, A, { player: true }))).status).toBe(400);
    // Someone else's signature in the wallet's place does not count.
    const forged = signed('join', P, A); forged.walletSignature = signListenerStatement(forged.request, B);
    expect((await post(forged)).status).toBe(400);
    const r = await post(signed('join', P, A));
    expect(r.status).toBe(200);
    expect(r.body.view).toMatchObject({ listener: addr(P), members: [{ wallet: addr(A), joinedAt: now }], own: true });
    expect((await view(P)).members.map((m: any) => m.wallet)).toEqual([addr(A)]);
  });
  it('the same statement cannot be applied twice, and old ones expire', async () => {
    const s = signed('join', P, A);
    expect((await post(s)).status).toBe(200);
    expect((await post(signed('leave', P, A, { player: true }))).status).toBe(200);
    expect((await post(s)).status).toBe(409); // replaying the old join does not bring it back
    const old = signed('join', P, A); later(16 * 60_000);
    expect((await post(old)).status).toBe(400);
  });
  it('one player per wallet: it has to leave before joining another', async () => {
    await post(signed('join', P, A));
    const r = await post(signed('join', Q, A));
    expect(r).toMatchObject({ status: 409, body: { error: expect.stringMatching(/another player/) } });
    later(1000);
    expect((await post(signed('join', P, A))).body.error).toMatch(/already under this player/);
    later(1000);
    expect((await post(signed('leave', P, A, { wallet: true }))).status).toBe(200);
    later(1000);
    expect((await post(signed('join', Q, A))).status).toBe(200);
  });
  it('either side can leave alone; the wallet can leave without naming the player', async () => {
    await post(signed('join', P, A)); await post(signed('join', P, B));
    later(1000);
    expect((await post(signed('leave', P, A, { player: true }))).body.view.members.map((m: any) => m.wallet)).toEqual([addr(B)]);
    const blind = signed('leave', P, B, { wallet: true }, '');
    const r = await post(blind);
    expect(r.status).toBe(200);
    expect(r.body.view).toMatchObject({ listener: addr(P), members: [], own: false });
    // A player cannot take out a wallet that is under someone else.
    await post(signed('join', Q, C)); later(1000);
    expect((await post(signed('leave', P, C, { player: true }))).status).toBe(404);
  });
  it('a leave signed before the wallet joined again does not count', async () => {
    await post(signed('join', P, A)); later(1000);
    const early = signed('leave', P, A, { player: true });
    later(1000); await post(signed('leave', P, A, { wallet: true })); later(1000);
    await post(signed('join', P, A)); later(1000);
    expect((await post(early)).status).toBe(409);
  });
  it('up to 10 wallets', async () => {
    for (let i = 0; i < 10; i++) expect((await post(signed('join', P, key()))).status).toBe(200);
    expect((await post(signed('join', P, key()))).body.error).toMatch(/up to 10/);
  });
  it('the linked wallet is the main name until another is chosen, with no prompt', async () => {
    link(P, LINKED);
    expect(await view(P)).toMatchObject({ linked: addr(LINKED), primary: { wallet: addr(LINKED), source: 'linked' } });
    expect((await post(signed('join', P, LINKED))).body.error).toMatch(/linked wallet/);
  });
  it('the main name: both sign, 7 days after joining, once a week, and the old name is shown for 7 days', async () => {
    link(P, LINKED);
    await post(signed('join', P, A)); await post(signed('join', P, B));
    expect((await post(signed('primary', P, A, { player: true }))).status).toBe(400);
    expect((await post(signed('primary', P, A))).body.error).toMatch(/7 days after it joins/);
    later(7 * DAY);
    const r = await post(signed('primary', P, A));
    expect(r.status).toBe(200);
    expect(r.body.view).toMatchObject({ primary: { wallet: addr(A), source: 'chosen' }, previous: { wallet: addr(LINKED), until: now + LISTENER_COOLING_MS }, nextPrimaryAt: now + LISTENER_COOLING_MS });
    later(DAY);
    expect((await post(signed('primary', P, B))).body.error).toMatch(/once a week/);
    expect((await post(signed('primary', P, A))).body.error).toMatch(/already the main name/);
    later(6 * DAY);
    expect((await view(P)).previous).toBeNull();
    expect((await post(signed('primary', P, B))).status).toBe(200);
    // Only a wallet under this player.
    later(8 * DAY);
    expect((await post(signed('primary', P, C))).body.error).toMatch(/Only a wallet under this player/);
    // The linked wallet can be chosen back at once (it has been the player's all along).
    expect((await post(signed('primary', P, LINKED))).status).toBe(200);
  });
  it('the main name leaving falls back to the linked wallet and the cooling-off still holds', async () => {
    link(P, LINKED);
    await post(signed('join', P, A)); await post(signed('join', P, B)); later(7 * DAY);
    await post(signed('primary', P, A)); later(1000);
    const r = await post(signed('leave', P, A, { wallet: true }));
    expect(r.body.view).toMatchObject({ primary: { wallet: addr(LINKED), source: 'linked' }, previous: { wallet: addr(A) } });
    later(7 * DAY - 2000);
    expect((await post(signed('primary', P, B))).body.error).toMatch(/once a week/);
    later(2000);
    expect((await post(signed('primary', P, B))).status).toBe(200);
  });
  it('hidden wallets: off the public list and the lookup, still the player’s; the main name stays shown', async () => {
    await post(signed('join', P, A)); later(1000);
    expect((await post(signed('hide', P, A, { wallet: true }))).status).toBe(200);
    expect(await view(P)).toMatchObject({ members: [], hiddenCount: 1 });
    expect((await (await listener({ env, request: new Request(`https://${host}/radio/listener?wallet=${addr(A)}`) })).json()).listener).toBeNull();
    // The player's own read shows it, marked hidden; a read needs the player's own signature.
    const own = await post(signed('read', P, P, { player: true }));
    expect(own.body.view).toMatchObject({ members: [{ wallet: addr(A), hidden: true }], hiddenCount: 0, own: true });
    expect((await post(signed('read', P, P, { wallet: false, player: false }))).status).toBe(400);
    // Still under the player: another player cannot take it.
    expect((await post(signed('join', Q, A))).status).toBe(409);
    later(1000);
    await post(signed('show', P, A, { player: true }));
    expect((await (await listener({ env, request: new Request(`https://${host}/radio/listener?wallet=${addr(A)}`) })).json()).listener).toBe(addr(P));
    later(7 * DAY); await post(signed('primary', P, A)); later(1000);
    expect((await post(signed('hide', P, A, { player: true }))).body.error).toMatch(/always shown/);
  });
  it('changes come from the radio page only; reads are public', async () => {
    const r = await listener({ env, request: new Request(`https://${host}/radio/listener`, { method: 'POST', headers: { origin: 'https://evil.test', 'content-type': 'application/json' }, body: '{}' }) });
    expect(r.status).toBe(403);
    expect((await listener({ env, request: new Request(`https://${host}/radio/listener?listener=nope`) })).status).toBe(400);
    expect((await post({ request: { action: 'join' } })).status).toBe(400);
  });
});

describe('stage 2: credit goes to the chosen main name', () => {
  it('a player that chose a main name is credited to it, album wallets too; until then, its linked wallet', async () => {
    const { mainsFor, ensureSlotTable } = await import('../../lib/radio-listening-wallet');
    const { listenersCrediting } = await import('../../lib/radio-listener');
    link(P, LINKED);
    await ensureSlotTable(env);
    const album = addr(key());
    db.prepare('INSERT INTO radio_listening_slots(address, root, slot, issued, root_signature, slot_signature, created_at) VALUES(?,?,?,?,?,?,?)').run(album, addr(P), 1, now, 'x', 'y', now);
    expect(await mainsFor(env, [addr(P), album])).toEqual([{ listening: addr(P), main: addr(LINKED) }, { listening: album, main: addr(LINKED) }]);
    await post(signed('join', P, A)); later(7 * DAY);
    await post(signed('primary', P, A));
    expect(await mainsFor(env, [addr(P), album])).toEqual([{ listening: addr(P), main: addr(A) }, { listening: album, main: addr(A) }]);
    expect(await listenersCrediting(env, addr(A))).toEqual([addr(P)]);
    // The main name leaving: credit goes back to the linked wallet.
    later(1000); await post(signed('leave', P, A, { wallet: true }));
    expect((await mainsFor(env, [addr(P)]))[0].main).toBe(addr(LINKED));
    expect(await listenersCrediting(env, addr(A))).toEqual([]);
  });
  it('a player with no linked wallet is credited to its chosen main name', async () => {
    const { mainsFor } = await import('../../lib/radio-listening-wallet');
    expect(await mainsFor(env, [addr(Q)])).toEqual([]);
    await post(signed('join', Q, B)); later(7 * DAY);
    await post(signed('primary', Q, B));
    expect(await mainsFor(env, [addr(Q)])).toEqual([{ listening: addr(Q), main: addr(B) }]);
  });
});
