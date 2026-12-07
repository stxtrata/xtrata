// xtrata-listener-links-v1: the radio's own SIP-018 link statements checked on chain.
// Golden vectors (fixtures/music-listener-vectors.json) were made by the radio's real listener.ts; fresh statements
// here are signed with the same builder after proving both agree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getAddressFromPrivateKey } from '@stacks/transactions';
import { musicWorld, V, K, Cl, pp, digestOf, sign, sig } from './music-helpers.mjs';

const P = Cl.principal(K.p.st), Wl = Cl.principal(K.w.st), X = Cl.principal(K.x.st);
const hexb = (h) => Cl.bufferFromHex(h);
const joinArgs = (issued, ps, ws) => [P, Wl, Cl.uint(issued), hexb(ps), hexb(ws)];
const [vJoin, vLeave, vLeaveAny, vPrimary, vHide] = V.testnet;   // statements "from 20 Nov 2026"

test('the contract hashes statements byte for byte like the radio (mainnet and testnet addresses, empty listener)', async () => {
  const w = await musicWorld();
  for (const v of [...V.mainnet, ...V.testnet]) {
    assert.equal(digestOf(v), v.digest, 'test builder == radio');
    const r = w.linksRo('statement-digest', [Cl.stringAscii(v.action), Cl.stringAscii(v.listener), Cl.stringAscii(v.wallet), Cl.uint(v.issued)]);
    assert.equal(pp(r), `(ok 0x${v.digest})`, `${v.action} ${v.listener.slice(0, 2) || '""'}`);
  }
});

test('a radio-made signature is recognised: right signer yes, stranger no', async () => {
  const w = await musicWorld();
  const by = (s, who) => pp(w.linksRo('signed-by', [hexb(vJoin.digest), hexb(s), Cl.principal(who)]));
  assert.equal(by(vJoin.sigs.player, K.p.st), 'true');
  assert.equal(by(vJoin.sigs.wallet, K.w.st), 'true');
  assert.equal(by(vJoin.sigs.stranger, K.p.st), 'false');
  assert.equal(by(vJoin.sigs.player, K.w.st), 'false');
});

test('join needs both signatures, then the wallet counts for the player', async () => {
  const w = await musicWorld();
  const r = w.joinNow();
  assert.equal(pp(r.result), '(ok true)');
  assert.match(pp(w.linksRo('get-player-of', [Wl])), new RegExp(K.p.st));
  assert.equal(pp(w.linksRo('get-wallets', [P])), `(list '${K.w.st})`);
  assert.equal(pp(w.linksRo('player-for', [Wl])), "'" + K.p.st);
  assert.equal(pp(w.linksRo('player-for', [X])), "'" + K.x.st);
  console.log('    join cost:', JSON.stringify(r.costs?.total ?? null));
});

test('a stranger cannot add a wallet, or add one to a stranger\'s player', async () => {
  const w = await musicWorld();
  assert.equal(pp(w.joinNow(K.p, K.w, K.p.key, K.x.key).result), '(err u101)', 'wallet not really signed');
  assert.equal(pp(w.joinNow(K.p, K.w, K.x.key, K.w.key).result), '(err u101)', 'player not really signed');
  assert.equal(pp(w.joinNow(K.p, K.p).result), '(err u104)', 'player joining itself');
});

test('a contract address is refused with a clear error, as player or as wallet (never an abort)', async () => {
  const w = await musicWorld();
  const C = Cl.contractPrincipal(w.deployer, 'xtrata-music-registry-v1-with-a-long-name');
  const any = hexb('00'.repeat(65)), now = Cl.uint(w.nowMs());
  assert.equal(pp(w.links('join', [C, Wl, now, any, any]).result), '(err u111)');
  assert.equal(pp(w.links('join', [P, C, now, any, any]).result), '(err u111)');
  assert.equal(pp(w.links('migrate-join', [C, Wl, now, any, any]).result), '(err u111)');
  assert.equal(pp(w.links('leave', [C, now, C, any, Cl.bool(false)]).result), '(err u107)', 'never a member');
  w.joinNow();
  assert.equal(pp(w.links('set-primary', [C, Wl, now, any, any]).result), '(err u107)', 'not that wallet\'s player');
  assert.equal(pp(w.linksRo('is-wallet', [C])), 'false');
  assert.equal(pp(w.linksRo('text-of', [C])), '""');
});

test('stale statements are refused; a used statement can never be replayed', async () => {
  const w = await musicWorld();
  assert.equal(pp(w.links('join', joinArgs(vJoin.issued, vJoin.sigs.player, vJoin.sigs.wallet)).result), '(err u103)');
  const s = { action: 'join', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  const args = joinArgs(s.issued, sign(s, K.p.key), sign(s, K.w.key));
  assert.equal(pp(w.links('join', args).result), '(ok true)');
  const l = { action: 'leave', listener: '', wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.links('leave', [Wl, Cl.uint(l.issued), Wl, sig(l, K.w.key), Cl.bool(true)]).result), '(ok true)');
  assert.equal(pp(w.links('join', args).result), '(err u102)', 'same join statement again');
});

test('leave: the wallet alone, or the player alone; never a stranger', async () => {
  const w = await musicWorld();
  w.joinNow();
  const l = { action: 'leave', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.links('leave', [Wl, Cl.uint(l.issued), X, sig(l, K.x.key), Cl.bool(false)]).result), '(err u100)');
  assert.equal(pp(w.links('leave', [Wl, Cl.uint(l.issued), P, sig(l, K.p.key), Cl.bool(false)]).result), '(ok true)');
  assert.equal(pp(w.linksRo('get-wallets', [P])), '(list)');
  assert.equal(pp(w.linksRo('get-player-of', [Wl])), 'none');
});

test('one player per wallet; the 10th wallet joins, the 11th is refused; a linked wallet cannot be a player', async () => {
  const w = await musicWorld();
  w.joinNow();
  assert.equal(pp(w.joinNow(K.x, K.w, K.x.key, K.w.key).result), '(err u105)', 'already under another player');
  assert.equal(pp(w.joinNow(K.w, K.x).result), '(err u105)', 'a linked wallet taking wallets of its own');
  const results = [];
  for (let i = 1; i <= 10; i++) {
    const key = i.toString(16).padStart(2, '0').repeat(32) + '01';
    results.push(pp(w.joinNow(K.p, { st: getAddressFromPrivateKey(key, 'testnet'), key }).result));
  }
  assert.deepEqual(results.slice(0, 9), Array(9).fill('(ok true)'), 'wallets 2 to 10');
  assert.equal(results[9], '(err u106)', 'the 11th wallet');
  assert.equal(w.linksRo('get-wallets', [P]).value.length, 10);
});

test('main name: both sign, and not before the 7-day cooling-off', async () => {
  const w = await musicWorld();
  w.joinNow();
  const s = { action: 'primary', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.links('set-primary', [P, Wl, Cl.uint(s.issued), sig(s, K.p.key), sig(s, K.x.key)]).result), '(err u101)');
  assert.equal(pp(w.links('set-primary', [P, Wl, Cl.uint(s.issued), sig(s, K.p.key), sig(s, K.w.key)]).result), '(err u108)');
});

test('hide and show: either side; on chain the link stays public', async () => {
  const w = await musicWorld();
  w.joinNow();
  const s = { action: 'hide', listener: K.p.st, wallet: K.w.st, issued: w.nowMs() };
  assert.equal(pp(w.links('set-hidden', [Wl, Cl.bool(true), Cl.uint(s.issued), Wl, sig(s, K.w.key)]).result), '(ok true)');
  assert.match(pp(w.linksRo('get-player-of', [Wl])), /hidden: true/);
});

test('migration: the admin replays old radio-made join, main name, hide and leave in order; then closes it for good', async () => {
  const w = await musicWorld();
  const jArgs = joinArgs(vJoin.issued, vJoin.sigs.player, vJoin.sigs.wallet);
  const pArgs = [P, Wl, Cl.uint(vPrimary.issued), hexb(vPrimary.sigs.player), hexb(vPrimary.sigs.wallet)];
  const hArgs = [Wl, Cl.bool(true), Cl.uint(vHide.issued), Wl, hexb(vHide.sigs.wallet)];
  assert.equal(pp(w.links('migrate-join', jArgs, w.W[0]).result), '(err u100)', 'not the admin');
  assert.equal(pp(w.links('migrate-primary', pArgs).result), '(err u107)', 'main name before the join');
  assert.equal(pp(w.links('migrate-join', jArgs).result), '(ok true)');
  // main name: no 7-day wait in migration, but both signatures are still needed
  assert.equal(pp(w.links('migrate-primary', [P, Wl, Cl.uint(vPrimary.issued), hexb(vPrimary.sigs.player), hexb(vPrimary.sigs.stranger)]).result), '(err u101)');
  assert.equal(pp(w.links('migrate-primary', pArgs, w.W[0]).result), '(err u100)');
  assert.equal(pp(w.links('migrate-primary', pArgs).result), '(ok true)');
  assert.match(pp(w.linksRo('get-primary', [P])), new RegExp(K.w.st));
  assert.equal(pp(w.links('migrate-hidden', [Wl, Cl.bool(true), Cl.uint(vHide.issued), X, hexb(vHide.sigs.stranger)]).result), '(err u100)');
  assert.equal(pp(w.links('migrate-hidden', hArgs).result), '(ok true)');
  assert.match(pp(w.linksRo('get-player-of', [Wl])), /hidden: true/);
  // the ordinary door still refuses the same old statements while migration is open
  assert.equal(pp(w.links('set-hidden', hArgs).result), '(err u103)');
  // the wallet leaves while it is the main name: the main name goes with it
  assert.equal(pp(w.links('migrate-leave', [Wl, Cl.uint(vLeave.issued), P, hexb(vLeave.sigs.player), Cl.bool(false)]).result), '(ok true)');
  assert.equal(pp(w.linksRo('get-primary', [P])), 'none');
  assert.equal(pp(w.linksRo('get-wallets', [P])), '(list)');
  assert.equal(pp(w.links('migrate-join', jArgs).result), '(err u102)', 'the same old join twice');
  assert.equal(pp(w.links('close-migration', [], w.W[0]).result), '(err u100)');
  assert.equal(pp(w.links('close-migration', []).result), '(ok true)');
  for (const [fn, args] of [['migrate-join', jArgs], ['migrate-primary', pArgs], ['migrate-hidden', hArgs], ['migrate-leave', [Wl, Cl.uint(vLeaveAny.issued), Wl, hexb(vLeaveAny.sigs.wallet), Cl.bool(true)]]])
    assert.equal(pp(w.links(fn, args).result), '(err u109)', fn + ' after closing');
});

test('admin hand-over is two-step; a contract in the middle cannot use the admin\'s authority', async () => {
  const w = await musicWorld();
  const N = Cl.principal(w.W[0]);
  assert.equal(pp(w.links('propose-admin', [N], w.W[1]).result), '(err u100)');
  assert.equal(pp(w.links('propose-admin', [N]).result), '(ok true)');
  assert.equal(pp(w.links('accept-admin', [], w.W[1]).result), '(err u100)');
  assert.equal(pp(w.links('accept-admin', [], w.W[0]).result), '(ok true)');
  assert.equal(pp(w.links('close-migration', []).result), '(err u100)', 'the old admin');
  w.simnet.deployContract('links-proxy', `(define-public (close) (contract-call? .xtrata-listener-links-v1 close-migration))`, { clarityVersion: 4 }, w.deployer);
  assert.equal(pp(w.simnet.callPublicFn('links-proxy', 'close', [], w.W[0]).result), '(err u100)', 'admin calling through another contract');
  assert.equal(pp(w.links('close-migration', [], w.W[0]).result), '(ok true)');
});
