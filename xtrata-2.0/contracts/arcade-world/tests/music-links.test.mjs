// P0 proof: xtrata-listener-links-v1 (draft) checks the radio's own SIP-018 link statements on chain.
// Golden vectors in fixtures/music-listener-vectors.json were made by the radio's real listener.ts
// (@stacks/transactions v6). Fresh statements here are signed with v7, after proving both builders agree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Cl, encodeStructuredData, signMessageHashRsv } from '@stacks/transactions';
import { createHash } from 'node:crypto';
import { boot, pp } from './helpers.mjs';

const SRC = readFileSync(new URL('../drafts/music/xtrata-listener-links-v1.clar', import.meta.url), 'utf8');
const V = JSON.parse(readFileSync(new URL('./fixtures/music-listener-vectors.json', import.meta.url), 'utf8'));
const PURPOSE = {
  join: 'Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission',
  leave: 'Take this wallet out of an Xtrata Music player; no spending permission',
  primary: 'Make this wallet the main name of an Xtrata Music player; no spending permission',
  hide: 'Hide this wallet from the public list of an Xtrata Music player; no spending permission',
  show: 'Show this wallet in the public list of an Xtrata Music player; no spending permission'
};
const sha = (b) => createHash('sha256').update(b).digest();
const hexb = (h) => Buffer.from(h.replace(/^0x/, ''), 'hex');
function digestOf(s) {
  const bytes = encodeStructuredData({
    domain: Cl.tuple({ name: Cl.stringAscii('xtrata.xyz/radio/listener'), version: Cl.stringAscii('1'), 'chain-id': Cl.uint(1) }),
    message: Cl.tuple({ purpose: Cl.stringAscii(PURPOSE[s.action]), action: Cl.stringAscii(s.action), listener: Cl.stringAscii(s.listener), wallet: Cl.stringAscii(s.wallet), issued: Cl.uint(s.issued) })
  });
  return sha(typeof bytes === 'string' ? hexb(bytes) : Buffer.from(bytes)).toString('hex');
}
const sign = (s, key) => signMessageHashRsv({ messageHash: digestOf(s), privateKey: key });
const K = { p: V.keys.player, w: V.keys.wallet, x: V.keys.stranger };

async function world() {
  const { simnet, deployer, W } = await boot({ costs: true });
  simnet.deployContract('links', SRC, { clarityVersion: 4 }, deployer);
  const call = (fn, args, who = deployer) => simnet.callPublicFn('links', fn, args, who);
  const ro = (fn, args = []) => simnet.callReadOnlyFn('links', fn, args, deployer).result;
  const nowMs = () => Number(ro('get-time').value) * 1000;
  return { simnet, deployer, W, call, ro, nowMs };
}
const joinArgs = (P, Wl, issued, ps, ws) => [Cl.principal(P), Cl.principal(Wl), Cl.uint(issued), Cl.bufferFromHex(ps), Cl.bufferFromHex(ws)];
const joinNow = (w, P = K.p, Wl = K.w, pk = K.p.key, wk = K.w.key) => {
  const s = { action: 'join', listener: P.st, wallet: Wl.st, issued: w.nowMs() };
  return w.call('join', joinArgs(P.st, Wl.st, s.issued, sign(s, pk), sign(s, wk)));
};

test('the contract hashes statements byte for byte like the radio (mainnet and testnet addresses, empty listener)', async () => {
  const w = await world();
  for (const v of [...V.mainnet, ...V.testnet]) {
    assert.equal(digestOf(v), v.digest, 'v7 builder == radio');
    const r = w.ro('statement-digest', [Cl.stringAscii(v.action), Cl.stringAscii(v.listener), Cl.stringAscii(v.wallet), Cl.uint(v.issued)]);
    assert.equal(pp(r), `(ok 0x${v.digest})`, `${v.action} ${v.listener.slice(0, 2) || '""'}`);
  }
});

test('a radio-made signature is recognised: right signer yes, stranger no', async () => {
  const w = await world();
  const v = V.testnet[0];
  const by = (sig, who) => pp(w.ro('signed-by', [Cl.bufferFromHex(v.digest), Cl.bufferFromHex(sig), Cl.principal(who)]));
  assert.equal(by(v.sigs.player, K.p.st), 'true');
  assert.equal(by(v.sigs.wallet, K.w.st), 'true');
  assert.equal(by(v.sigs.stranger, K.p.st), 'false');
  assert.equal(by(v.sigs.player, K.w.st), 'false');
});

test('join needs both signatures, then the wallet counts for the player', async () => {
  const w = await world();
  const r = joinNow(w);
  assert.equal(pp(r.result), '(ok true)');
  assert.equal(pp(w.ro('get-player-of', [Cl.principal(K.w.st)])).includes(K.p.st), true);
  assert.equal(pp(w.ro('get-wallets', [Cl.principal(K.p.st)])), `(list '${K.w.st})`);
  assert.equal(pp(w.ro('player-for', [Cl.principal(K.w.st)])), "'" + K.p.st);
  assert.equal(pp(w.ro('player-for', [Cl.principal(K.x.st)])), "'" + K.x.st);
  console.log('    join cost:', JSON.stringify(r.costs?.total ?? null));
});

test('a stranger cannot add a wallet, or add one to a stranger\'s player', async () => {
  const w = await world();
  assert.equal(pp(joinNow(w, K.p, K.w, K.p.key, K.x.key).result), '(err u101)', 'wallet not really signed');
  assert.equal(pp(joinNow(w, K.p, K.w, K.x.key, K.w.key).result), '(err u101)', 'player not really signed');
  assert.equal(pp(joinNow(w, K.p, K.p).result), '(err u104)', 'player joining itself');
});

test('stale statements are refused; a used statement can never be replayed', async () => {
  const w = await world();
  const old = V.testnet[0];
  assert.equal(pp(w.call('join', joinArgs(K.p.st, K.w.st, old.issued, old.sigs.player, old.sigs.wallet)).result), '(err u103)');
  const s = { action: 'join', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  const args = joinArgs(K.p.st, K.w.st, s.issued, sign(s, K.p.key), sign(s, K.w.key));
  assert.equal(pp(w.call('join', args).result), '(ok true)');
  const l = { action: 'leave', listener: '', wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.call('leave', [Cl.principal(K.w.st), Cl.uint(l.issued), Cl.principal(K.w.st), Cl.bufferFromHex(sign(l, K.w.key)), Cl.bool(true)]).result), '(ok true)');
  assert.equal(pp(w.call('join', args).result), '(err u102)', 'same join statement again');
});

test('leave: the wallet alone, or the player alone; never a stranger', async () => {
  const w = await world();
  joinNow(w);
  const l = { action: 'leave', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.call('leave', [Cl.principal(K.w.st), Cl.uint(l.issued), Cl.principal(K.x.st), Cl.bufferFromHex(sign(l, K.x.key)), Cl.bool(false)]).result), '(err u100)');
  assert.equal(pp(w.call('leave', [Cl.principal(K.w.st), Cl.uint(l.issued), Cl.principal(K.p.st), Cl.bufferFromHex(sign(l, K.p.key)), Cl.bool(false)]).result), '(ok true)');
  assert.equal(pp(w.ro('get-wallets', [Cl.principal(K.p.st)])), '(list)');
  assert.equal(pp(w.ro('get-player-of', [Cl.principal(K.w.st)])), 'none');
});

test('one player per wallet; at most 10 wallets per player', async () => {
  const w = await world();
  joinNow(w);
  assert.equal(pp(joinNow(w, K.x, K.w, K.x.key, K.w.key).result), '(err u105)', 'already under another player');
  // ten more wallets from deterministic keys
  const { getAddressFromPrivateKey } = await import('@stacks/transactions');
  let last;
  for (let i = 1; i <= 10; i++) {
    const key = i.toString(16).padStart(2, '0').repeat(32) + '01';
    const st = getAddressFromPrivateKey(key, 'testnet');
    last = joinNow(w, K.p, { st }, K.p.key, key);
  }
  assert.equal(pp(last.result), '(err u106)', 'the 11th wallet');
});

test('main name: both sign, and not before the 7-day cooling-off', async () => {
  const w = await world();
  joinNow(w);
  const s = { action: 'primary', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  const r = w.call('set-primary', [Cl.principal(K.p.st), Cl.principal(K.w.st), Cl.uint(s.issued), Cl.bufferFromHex(sign(s, K.p.key)), Cl.bufferFromHex(sign(s, K.w.key))]);
  assert.equal(pp(r.result), '(err u108)');
});

test('hide and show: either side; on chain the link stays public', async () => {
  const w = await world();
  joinNow(w);
  const s = { action: 'hide', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.call('set-hidden', [Cl.principal(K.w.st), Cl.bool(true), Cl.uint(s.issued), Cl.principal(K.w.st), Cl.bufferFromHex(sign(s, K.w.key))]).result), '(ok true)');
  assert.match(pp(w.ro('get-player-of', [Cl.principal(K.w.st)])), /hidden: true/);
});

test('migration: the admin replays old radio-made statements in order (no freshness), then closes it for good', async () => {
  const w = await world();
  const [join, leave] = V.testnet;  // made by the radio's code on 20 Nov 2026
  const args = joinArgs(K.p.st, K.w.st, join.issued, join.sigs.player, join.sigs.wallet);
  assert.equal(pp(w.call('migrate-join', args, w.W[0]).result), '(err u100)', 'not the admin');
  assert.equal(pp(w.call('migrate-join', args).result), '(ok true)');
  assert.equal(pp(w.call('migrate-leave', [Cl.principal(K.w.st), Cl.uint(leave.issued), Cl.principal(K.p.st), Cl.bufferFromHex(leave.sigs.player), Cl.bool(false)]).result), '(ok true)');
  assert.equal(pp(w.call('migrate-join', args).result), '(err u102)', 'the same old join twice');
  assert.equal(pp(w.call('close-migration', []).result), '(ok true)');
  const s2 = V.testnet[3];
  assert.equal(pp(w.call('migrate-join', joinArgs(K.p.st, K.w.st, s2.issued, s2.sigs.player, s2.sigs.wallet)).result), '(err u109)');
});
