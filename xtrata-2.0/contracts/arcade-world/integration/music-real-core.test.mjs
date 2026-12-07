// The draft music contracts against the REAL core (xtrata-v3-2-3 source), to measure costs and confirm the interface.
// Run: node scripts/make-realcore.mjs && cd integration && node --test music-real-core.test.mjs
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { initSimnet } from '@stacks/clarinet-sdk';
import { Cl } from '@stacks/transactions';

const pp = (cv) => Cl.prettyPrint(cv);
const draft = (f) => readFileSync(new URL('../drafts/music/' + f, import.meta.url), 'utf8');
let simnet, deployer, alice, bob;
function inscribe(sender, n) {
  const bytes = Buffer.from(`<!doctype html><title>song ${n}</title><audio src="data:audio/webm;base64,AAAA"></audio>`);
  const hash = createHash('sha256').update(Buffer.concat([Buffer.alloc(32, 0), bytes])).digest();
  const r = simnet.callPublicFn('xtrata-v3-2-3', 'mint-single-tx', [Cl.buffer(hash), Cl.stringAscii('text/html'), Cl.uint(bytes.length), Cl.list([Cl.buffer(bytes)]), Cl.stringAscii('data:text/plain,song')], sender);
  assert.equal(r.result.type, 'ok', pp(r.result));
  const m = /u(\d+)/.exec(pp(r.result)); return Number(m[1]);
}
const cost = (r) => r.costs?.total ? { runtime: r.costs.total.runtime, reads: r.costs.total.readCount, readBytes: r.costs.total.readLength, writes: r.costs.total.writeCount } : null;
// Stacks per-block limits (a read-only call through a node gets the same budget)
const LIMIT = { runtime: 5_000_000_000, reads: 15_000, readBytes: 100_000_000 };
const share = (c) => Object.fromEntries(Object.entries(LIMIT).map(([k, v]) => [k, (100 * c[k] / v).toFixed(3) + '%']));

before(async () => {
  simnet = await initSimnet('./Clarinet.toml', false, { trackCosts: true });
  const A = simnet.getAccounts(); deployer = A.get('deployer'); alice = A.get('wallet_1'); bob = A.get('wallet_2');
  assert.equal(simnet.callPublicFn('xtrata-v3-2-3', 'set-paused', [Cl.bool(false)], deployer).result.type, 'ok');
  simnet.deployContract('xtrata-listener-links-v1', draft('xtrata-listener-links-v1.clar'), { clarityVersion: 4 }, deployer);
  const reg = draft('xtrata-music-registry-v1.clar').replaceAll('.mock-music-core', '.xtrata-v3-2-3');
  const r = simnet.deployContract('xtrata-music-registry-v1', reg, { clarityVersion: 4 }, deployer);
  assert.equal(pp(r.result), 'true');
});

test('real core: register by creator, refuse a stranger, measure a 32-track release and release-valid', () => {
  const ids = [];
  for (let i = 0; i < 32; i++) ids.push(inscribe(alice, i));
  const reg = (fn, args, who) => simnet.callPublicFn('xtrata-music-registry-v1', fn, args, who);
  const song = (id) => [Cl.uint(id), Cl.stringUtf8('Song ' + id), Cl.stringUtf8('Alice'), Cl.stringUtf8('Album'), Cl.uint(200), Cl.uint(0), Cl.none()];
  assert.equal(pp(reg('register-song', song(ids[0]), bob).result), '(err u203)', 'a stranger');
  const r1 = reg('register-song', song(ids[0]), alice);
  assert.equal(pp(r1.result), '(ok true)');
  for (const id of ids.slice(1)) reg('register-song', song(id), alice);
  const rel = reg('create-release', [Cl.stringUtf8('Album'), Cl.stringUtf8('Alice'), Cl.list(ids.map(Cl.uint)), Cl.none()], alice);
  assert.equal(pp(rel.result), '(ok u1)');
  const v = simnet.callReadOnlyFn('xtrata-music-registry-v1', 'release-valid', [Cl.uint(1)], deployer);
  assert.equal(pp(v.result), 'true');
  // sell one track: master moved
  const t = simnet.callPublicFn('xtrata-v3-2-3', 'transfer', [Cl.uint(ids[5]), Cl.principal(alice), Cl.principal(bob)], alice);
  assert.equal(t.result.type, 'ok', pp(t.result));
  assert.equal(pp(simnet.callReadOnlyFn('xtrata-music-registry-v1', 'release-valid', [Cl.uint(1)], deployer).result), 'false');
  const page = simnet.callReadOnlyFn('xtrata-music-registry-v1', 'get-events', [Cl.uint(1)], deployer);
  const out = { 'register-song': cost(r1), 'create-release (32 tracks)': cost(rel), 'release-valid (32 tracks)': cost(v), 'get-events (20)': cost(page) };
  for (const [k, c] of Object.entries(out)) console.log(`    ${k}: ${JSON.stringify(c)}  share of block: ${c ? JSON.stringify(share(c)) : 'n/a'}`);
});
