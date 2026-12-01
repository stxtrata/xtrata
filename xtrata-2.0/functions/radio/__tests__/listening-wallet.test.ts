import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { createStacksPrivateKey, getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, signMessageHashRsv, TransactionVersion } from '@stacks/transactions';
import { onRequest as config } from '../listening-wallet/config';
import { onRequest as link } from '../listening-wallet/link';
import { onRequest as backup } from '../listening-wallet/backup';
import { signBackupProof } from '../../../src/lib/listening-wallet/backup';
import { ensureSlotTable } from '../../lib/radio-listening-wallet';
import { onRequest as chainLikes, mergeLinkedRows } from '../chain-likes';
import { resetChainReadState } from '../../lib/radio-chain-likes';
import { Cl, serializeCV } from '@stacks/transactions';
import { linkHash } from '../../../src/lib/listening-wallet/link';

const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const sign = (l: object, k: string) => signMessageHashRsv({ messageHash: linkHash(l as any), privateKey: createStacksPrivateKey(k) }).data;
const NOW = Date.parse('2026-10-12T12:00:00Z');
let db: any, env: any;
const mainKey = key(), listeningKey = key(), MAIN = addr(mainKey), LISTENING = addr(listeningKey);

beforeEach(() => {
  vi.spyOn(Date, 'now').mockReturnValue(NOW);
  db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../../migrations/026_radio_listening_wallets.sql', import.meta.url), 'utf8'));
  env = {
    RADIO_PPP_ENABLED: '1', RADIO_PPP_ALLOWLIST: MAIN, RADIO_LISTENING_WALLET_ORIGIN: 'https://wallet.xtrata.xyz', RADIO_PPP_HOST: 'radio.xtrata.test',
    DB: { prepare(sql: string) { let binds: any[] = []; return { bind(...a: any[]) { binds = a; return this; }, async all() { return { results: db.prepare(sql).all(...binds) }; }, async run() { return db.prepare(sql).run(...binds); } }; } }
  };
});
afterEach(() => { db.close(); vi.restoreAllMocks(); });

const get = (path: string, host = 'radio.xtrata.test') => new Request(`https://${host}` + path);
const post = (body: unknown, headers: Record<string, string> = {}, host = 'radio.xtrata.test') => link({ env, request: new Request(`https://${host}/radio/listening-wallet/link`, { method: 'POST', headers: { origin: `https://${host}`, 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }) });
const submission = (issued = NOW, m = mainKey, l = listeningKey) => {
  const msg = { main: addr(m), listening: addr(l), issued };
  return { ...msg, mainSignature: sign(msg, m), listeningSignature: sign(msg, l) };
};

describe('pay-per-play canary gate', () => {
  it('is off unless the switch and wallet origin are both set', async () => {
    expect(await (await config({ env: {}, request: get('/x?main=' + MAIN) })).json()).toMatchObject({ enabled: false, allowed: false, walletOrigin: null });
    expect(await (await config({ env: { ...env, RADIO_LISTENING_WALLET_ORIGIN: 'http://bad' }, request: get('/x?main=' + MAIN) })).json()).toMatchObject({ enabled: false });
    expect(await (await config({ env: { ...env, RADIO_PPP_ENABLED: '0' }, request: get('/x?main=' + MAIN) })).json()).toMatchObject({ enabled: false, allowed: false });
  });
  it('runs only on the dedicated radio host; elsewhere it points there and exposes no wallet origin', async () => {
    expect(await (await config({ env, request: get('/x?main=' + MAIN, 'xtrata.test') })).json()).toMatchObject({ enabled: true, here: false, walletOrigin: null, radioUrl: 'https://radio.xtrata.test/radio.html' });
    expect(await (await config({ env: { ...env, RADIO_PPP_HOST: '' }, request: get('/x?main=' + MAIN) })).json()).toMatchObject({ enabled: false, here: false });
  });
  it('passkey-only is off unless its own switch is "1", and only on the radio host', async () => {
    const flag = async (e: object, host?: string) => (await (await config({ env: { ...env, ...e }, request: get('/x?main=' + MAIN, host) })).json()).passkeyOnly;
    expect(await flag({})).toBe(false);
    expect(await flag({ RADIO_PPP_PASSKEY_ONLY: '0' })).toBe(false);
    expect(await flag({ RADIO_PPP_PASSKEY_ONLY: 'true' })).toBe(false);
    expect(await flag({ RADIO_PPP_PASSKEY_ONLY: '1' })).toBe(true);
    expect(await flag({ RADIO_PPP_PASSKEY_ONLY: '1' }, 'xtrata.test')).toBe(false);
    expect(await flag({ RADIO_PPP_PASSKEY_ONLY: '1', RADIO_PPP_ENABLED: '0' })).toBe(false);
    // it needs no main wallet and does not widen the allowlist
    const body = await (await config({ env: { ...env, RADIO_PPP_PASSKEY_ONLY: '1' }, request: get('/x') })).json();
    expect(body).toMatchObject({ passkeyOnly: true, allowed: false });
  });
  it('admits only allowlisted wallets during the canary, everyone with "all"', async () => {
    expect(await (await config({ env, request: get('/x?main=' + MAIN) })).json()).toMatchObject({ enabled: true, allowed: true, here: true, canary: true, walletOrigin: 'https://wallet.xtrata.xyz', limits: { playFee: '300', sessionHours: 168 } });
    expect(await (await config({ env, request: get('/x?main=' + LISTENING) })).json()).toMatchObject({ enabled: true, allowed: false });
    expect(await (await config({ env: { ...env, RADIO_PPP_ALLOWLIST: 'all' }, request: get('/x?main=' + LISTENING) })).json()).toMatchObject({ allowed: true, canary: false });
  });
});

describe('listening wallet links', () => {
  it('stores a dual-signed link and returns it publicly for other devices', async () => {
    const r = await post(submission());
    expect(r.status).toBe(200);
    const links = await (await link({ env, request: get('/radio/listening-wallet/link?main=' + MAIN) })).json();
    expect(links.links).toEqual([{ listening: LISTENING, issued: NOW, mainSignature: submission().mainSignature }]);
  });
  it('rejects a missing or wrong signature on either side', async () => {
    const s = submission();
    expect((await post({ ...s, mainSignature: s.listeningSignature })).status).toBe(400);
    expect((await post({ ...s, listeningSignature: s.mainSignature })).status).toBe(400);
    expect(db.prepare('SELECT COUNT(*) n FROM radio_listening_wallets').get().n).toBe(0);
  });
  it('rejects stale links, cross-site posts, wallets outside the canary and the kill switch', async () => {
    expect((await post(submission(NOW - 16 * 60_000))).status).toBe(400);
    expect((await post(submission(), { origin: 'https://evil.test' })).status).toBe(403);
    expect((await post(submission(), {}, 'xtrata.test')).status).toBe(403); // only on the radio host
    const outsider = key();
    expect((await post(submission(NOW, outsider))).status).toBe(403);
    env.RADIO_PPP_ENABLED = '0';
    expect((await post(submission())).status).toBe(503);
  });
  it('allows a newer re-link signed by both sides, refuses an older replay', async () => {
    expect((await post(submission(NOW - 60_000))).status).toBe(200);
    expect((await post(submission(NOW - 120_000))).status).toBe(409);
    expect((await post(submission(NOW))).status).toBe(200);
    expect(db.prepare('SELECT issued FROM radio_listening_wallets').get().issued).toBe(NOW);
  });
  it('keeps only the newest five listening wallets per main wallet', async () => {
    const keys = Array.from({ length: 6 }, key);
    for (let i = 0; i < 6; i++) expect((await post(submission(NOW - (6 - i) * 1000, mainKey, keys[i]))).status).toBe(200);
    const rows = db.prepare('SELECT listening FROM radio_listening_wallets WHERE main=? ORDER BY issued').all(MAIN).map((r: any) => r.listening);
    expect(rows).toEqual(keys.slice(1).map(addr));
  });
});

describe('listening-wallet actions credited to the main wallet', () => {
  it('looks up the main wallet for listening wallets (public, up to 100)', async () => {
    await post(submission());
    const r = await (await link({ env, request: get(`/radio/listening-wallet/link?listening=${LISTENING},${MAIN}`) })).json();
    expect(r.links).toEqual([{ listening: LISTENING, main: MAIN }]);
    expect((await link({ env, request: get('/radio/listening-wallet/link?listening=' + Array(101).fill(LISTENING).join(',')) })).status).toBe(400);
  });

  it('credits a numbered wallet to the main wallet its passkey is linked to, with no link of its own', async () => {
    await post(submission());
    const slotA = addr(key()), slotB = addr(key()), orphan = addr(key()), unlinkedRoot = addr(key()), under = addr(key());
    await ensureSlotTable(env);
    const bind = db.prepare('INSERT INTO radio_listening_slots(address, root, slot, issued, root_signature, slot_signature, created_at) VALUES(?,?,?,?,?,?,?)');
    bind.run(slotA, LISTENING, 1, NOW, 'r', 's', NOW);
    bind.run(slotB, LISTENING, 2, NOW, 'r', 's', NOW);
    bind.run(under, unlinkedRoot, 1, NOW, 'r', 's', NOW); // its passkey has no link: nothing to credit
    const r = await (await link({ env, request: get(`/radio/listening-wallet/link?listening=${slotA},${slotB},${LISTENING},${under},${orphan}`) })).json();
    expect(r.links).toEqual(expect.arrayContaining([{ listening: slotA, main: MAIN }, { listening: slotB, main: MAIN }, { listening: LISTENING, main: MAIN }]));
    expect(r.links).toHaveLength(3);
    // a direct link on the numbered wallet itself wins over its passkey's
    const other = key(), otherMain = addr(other);
    db.prepare('INSERT INTO radio_listening_wallets(listening, main, issued, main_signature, listening_signature, created_at, updated_at) VALUES(?,?,?,?,?,?,?)').run(slotB, otherMain, NOW, 'm', 'l', NOW, NOW);
    const again = await (await link({ env, request: get(`/radio/listening-wallet/link?listening=${slotA},${slotB}`) })).json();
    expect(again.links).toEqual(expect.arrayContaining([{ listening: slotA, main: MAIN }, { listening: slotB, main: otherMain }]));
  });

  it('merges likes: liked if the main wallet or a linked listening wallet liked it, and says which', () => {
    const own = [{ id: 1, liked: true, total: '2' }, { id: 2, liked: false, total: '1' }, { id: 3, liked: false, total: '0' }];
    const merged = mergeLinkedRows(MAIN, own, [{ listening: LISTENING, rows: [{ id: 1, liked: true, total: '2' }, { id: 2, liked: true, total: '1' }, { id: 3, liked: false, total: '0' }] }]);
    expect(merged).toEqual([
      { id: 1, liked: true, total: '2', by: [MAIN, LISTENING] },
      { id: 2, liked: true, total: '1', by: [LISTENING] },
      { id: 3, liked: false, total: '0', by: [] }
    ]);
  });

  it("returns a main wallet's likes including its linked listening wallets' likes", async () => {
    await post(submission());
    const contract = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0';
    const enc = (cv: any) => '0x' + Array.from(serializeCV(cv)).map((b) => b.toString(16).padStart(2, '0')).join('');
    const mainArg = enc(Cl.standardPrincipal(MAIN));
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
      if (url.endsWith('get-config')) return new Response(JSON.stringify({ okay: true, result: enc(Cl.ok(Cl.tuple({ version: Cl.uint(1), core: Cl.contractPrincipal('SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X', 'xtrata-v3-2-3'), 'batch-limit': Cl.uint(25), 'platform-fee': Cl.uint(0) }))) }));
      const listener = JSON.parse(String(init.body)).arguments[1];
      const liked = listener === mainArg ? [true, false] : [false, true];
      return new Response(JSON.stringify({ okay: true, result: enc(Cl.ok(Cl.list([7, 8].map((id, i) => Cl.tuple({ id: Cl.uint(id), liked: Cl.bool(liked[i]), total: Cl.uint(1) }))))) }));
    }));
    try {
      const r = await (await chainLikes({ env: { ...env, RADIO_LIKES_CONTRACT: contract, HIRO_API_KEY: 'k' }, request: get('/radio/chain-likes?ids=7,8&wallet=' + MAIN) })).json();
      expect(r.rows).toEqual([{ id: 7, liked: true, total: '1', by: [MAIN] }, { id: 8, liked: true, total: '1', by: [LISTENING] }]);
      expect(r.linked).toEqual([LISTENING]);
    } finally { vi.unstubAllGlobals(); resetChainReadState(); }
  });
});

describe('backup proofs (claude/radio-backup-proof.md)', () => {
  const send = (body: unknown, headers: Record<string, string> = {}, host = 'radio.xtrata.test') =>
    backup({ env, request: new Request(`https://${host}/radio/listening-wallet/backup`, { method: 'POST', headers: { origin: `https://${host}`, 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }) });
  const read = async (player: string) => (await (await backup({ env, request: get('/radio/listening-wallet/backup?player=' + player) })).json()).backup;
  const proof = (at = NOW - 60_000, k = listeningKey) => ({ player: addr(k), at, signature: signBackupProof({ player: addr(k), at }, k) });

  it('keeps a proof signed by the player itself, and anyone can read it; the first proof stays', async () => {
    expect(await read(LISTENING)).toBeNull();
    const p = proof();
    const r = await send(p);
    expect(r.status).toBe(200);
    expect(await read(LISTENING)).toEqual(p);
    await send(proof(NOW - 1000));
    expect(await read(LISTENING)).toEqual(p);
  });

  it('refuses a proof signed by anyone else, a made-up time, another site, and a bad request', async () => {
    const p = proof();
    expect((await send({ ...p, signature: proof(NOW - 60_000, key()).signature })).status).toBe(403);
    expect((await send({ ...p, at: NOW + 3_600_000, signature: signBackupProof({ player: LISTENING, at: NOW + 3_600_000 }, listeningKey) })).status).toBe(400);
    expect((await send({ player: LISTENING })).status).toBe(400);
    expect((await send(p, { origin: 'https://evil.test' })).status).toBe(403);
    expect((await send('not json')).status).toBe(400);
    expect((await backup({ env, request: get('/radio/listening-wallet/backup?player=nope') })).status).toBe(400);
    expect(await read(LISTENING)).toBeNull();
  });
});
