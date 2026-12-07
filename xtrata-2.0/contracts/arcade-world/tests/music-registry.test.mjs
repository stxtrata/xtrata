// P0 proof: xtrata-music-registry-v1 (draft). Songs and releases listed on chain by their makers/holders,
// linked wallets counted (xtrata-listener-links-v1), and a hash-chained event log a client can verify.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Cl, serializeCV, deserializeCV, encodeStructuredData, signMessageHashRsv, getAddressFromPrivateKey } from '@stacks/transactions';
import { boot, pp } from './helpers.mjs';

const read = (f) => readFileSync(new URL('../drafts/music/' + f, import.meta.url), 'utf8');
const V = JSON.parse(readFileSync(new URL('./fixtures/music-listener-vectors.json', import.meta.url), 'utf8'));
const sha = (b) => createHash('sha256').update(b).digest();
const JOIN = 'Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission';
const P = V.keys.player.st, Wl = V.keys.wallet.st, X = V.keys.stranger.st;

async function world() {
  const { simnet, deployer, W } = await boot({ costs: true });
  for (const [name, file] of [['mock-music-core', 'mock-music-core.clar'], ['xtrata-listener-links-v1', 'xtrata-listener-links-v1.clar'], ['xtrata-music-registry-v1', 'xtrata-music-registry-v1.clar']]) {
    const r = simnet.deployContract(name, read(file), { clarityVersion: 4 }, deployer);
    assert.equal(pp(r.result), 'true', name);
  }
  const reg = (fn, args, who) => simnet.callPublicFn('xtrata-music-registry-v1', fn, args, who);
  const ro = (fn, args = []) => simnet.callReadOnlyFn('xtrata-music-registry-v1', fn, args, deployer).result;
  const put = (id, owner, creator = owner, sealed = true) => simnet.callPublicFn('mock-music-core', 'put', [Cl.uint(id), Cl.principal(owner), Cl.principal(creator), Cl.bool(sealed)], deployer);
  const link = () => {  // join wallet Wl under player P with both signatures
    const issued = Number(simnet.callReadOnlyFn('xtrata-listener-links-v1', 'get-time', [], deployer).result.value) * 1000;
    const msg = Cl.tuple({ purpose: Cl.stringAscii(JOIN), action: Cl.stringAscii('join'), listener: Cl.stringAscii(P), wallet: Cl.stringAscii(Wl), issued: Cl.uint(issued) });
    const dom = Cl.tuple({ name: Cl.stringAscii('xtrata.xyz/radio/listener'), version: Cl.stringAscii('1'), 'chain-id': Cl.uint(1) });
    const enc = encodeStructuredData({ message: msg, domain: dom });
    const d = sha(Buffer.from(typeof enc === 'string' ? enc : Buffer.from(enc).toString('hex'), 'hex')).toString('hex');
    const s = (k) => Cl.bufferFromHex(signMessageHashRsv({ messageHash: d, privateKey: k }));
    return simnet.callPublicFn('xtrata-listener-links-v1', 'join', [Cl.principal(P), Cl.principal(Wl), Cl.uint(issued), s(V.keys.player.key), s(V.keys.wallet.key)], deployer);
  };
  return { simnet, deployer, W, reg, ro, put, link };
}
const song = (id, title = 'Song ' + id, album = '', seconds = 200, flags = 0) =>
  [Cl.uint(id), Cl.stringUtf8(title), Cl.stringUtf8('Test Artist'), Cl.stringUtf8(album), Cl.uint(seconds), Cl.uint(flags), Cl.none()];

test('a song is registered by its creator, with any characters in its title; stays a claim on the record', async () => {
  const w = await world();
  w.put(101, P);
  const r = w.reg('register-song', song(101, 'Café del Mar ☀️', 'Ünïcode Album', 231), P);
  assert.equal(pp(r.result), '(ok true)');
  assert.match(pp(w.ro('get-song', [Cl.uint(101)])), /title: u"Caf/);
  assert.equal(pp(w.ro('get-song-at', [Cl.uint(1)])), '(some u101)');
  console.log('    register-song cost:', JSON.stringify(r.costs?.total));
});

test('refused: not sealed, no such inscription, not the creator or holder', async () => {
  const w = await world();
  w.put(102, P, P, false);
  assert.equal(pp(w.reg('register-song', song(102), P).result), '(err u201)');
  assert.equal(pp(w.reg('register-song', song(999), P).result), '(err u202)');
  w.put(103, P);
  assert.equal(pp(w.reg('register-song', song(103), X).result), '(err u203)');
});

test('after a sale the new holder edits; the old creator can no longer overwrite', async () => {
  const w = await world();
  w.put(104, P);
  w.reg('register-song', song(104), P);
  w.put(104, X, P);          // sold to X
  assert.equal(pp(w.reg('register-song', song(104, 'Renamed'), X).result), '(ok true)');
  assert.equal(pp(w.reg('register-song', song(104, 'Mine again'), P).result), '(err u203)');
});

test('a song held in a linked wallet (Xverse/Leather) counts for the player', async () => {
  const w = await world();
  w.put(105, Wl, X);         // held by the linked wallet, made by someone else
  assert.equal(pp(w.reg('register-song', song(105), P).result), '(err u203)', 'not linked yet');
  assert.equal(pp(w.link().result), '(ok true)');
  assert.equal(pp(w.reg('register-song', song(105), P).result), '(ok true)', 'linked: the player may list it');
});

test('release: holder of every track (some via a linked wallet) creates it, signs it in and out; master moved shows', async () => {
  const w = await world();
  w.link();
  const ids = [];
  for (let i = 0; i < 32; i++) { const id = 200 + i; ids.push(id); w.put(id, i % 2 ? Wl : P); w.reg('register-song', song(id, 'T' + i, 'Big Album'), P); }
  assert.equal(pp(w.reg('create-release', [Cl.stringUtf8('Big Album'), Cl.stringUtf8('Test Artist'), Cl.list(ids.map(Cl.uint)), Cl.none()], X).result), '(err u203)');
  const r = w.reg('create-release', [Cl.stringUtf8('Big Album'), Cl.stringUtf8('Test Artist'), Cl.list(ids.map(Cl.uint)), Cl.none()], P);
  assert.equal(pp(r.result), '(ok u1)');
  console.log('    create-release (32 tracks) cost:', JSON.stringify(r.costs?.total));
  assert.equal(pp(w.reg('set-in-shop', [Cl.uint(1), Cl.bool(true)], X).result), '(err u200)');
  assert.equal(pp(w.reg('set-in-shop', [Cl.uint(1), Cl.bool(true)], P).result), '(ok true)');
  assert.match(pp(w.ro('get-release', [Cl.uint(1)])), /in-shop: true/);
  assert.equal(pp(w.ro('release-valid', [Cl.uint(1)])), 'true');
  w.put(231, X, P);          // one track sold away
  assert.equal(pp(w.ro('release-valid', [Cl.uint(1)])), 'false');
  assert.equal(pp(w.reg('set-in-shop', [Cl.uint(1), Cl.bool(false)], P).result), '(ok true)');
});

test('curator hides a song; others cannot', async () => {
  const w = await world();
  w.put(106, P); w.reg('register-song', song(106), P);
  assert.equal(pp(w.reg('curate-song', [Cl.uint(106), Cl.bool(true), Cl.uint(2)], X).result), '(err u200)');
  assert.equal(pp(w.reg('curate-song', [Cl.uint(106), Cl.bool(true), Cl.uint(2)], w.deployer).result), '(ok true)');
  assert.match(pp(w.ro('get-song', [Cl.uint(106)])), /hidden: true/);
});

test('the event log: a client rebuilds every head hash from the events alone, and the songs from their data', async () => {
  const w = await world();
  w.link();
  for (let i = 0; i < 25; i++) { w.put(300 + i, P); w.reg('register-song', song(300 + i, 'Tráck ' + i, i < 10 ? 'Älbum' : ''), P); }
  w.reg('create-release', [Cl.stringUtf8('Älbum'), Cl.stringUtf8('Test Artist'), Cl.list([300, 301, 302].map(Cl.uint)), Cl.none()], P);
  w.reg('set-in-shop', [Cl.uint(1), Cl.bool(true)], P);
  w.reg('curate-song', [Cl.uint(305), Cl.bool(true), Cl.uint(0)], w.deployer);
  const head = w.ro('get-head');
  const count = Number(head.value.count.value);
  assert.equal(count, 28);
  // read the log in pages of 20, exactly as the shop would
  let h = Buffer.alloc(32), reads = 0;
  for (let from = 1; from <= count; from += 20) {
    const page = w.ro('get-events', [Cl.uint(from)]); reads++;
    for (const item of page.value) {
      const n = Number(item.value.n.value), ev = item.value.ev;
      if (n > count) break;
      assert.equal(ev.type, 'some');
      h = sha(Buffer.concat([h, Buffer.from(serializeCV(ev.value), 'hex')]));
      assert.equal(pp(w.ro('get-head-at', [Cl.uint(n)])), '(some 0x' + h.toString('hex') + ')', 'head at ' + n);
      if (ev.value.value.kind.value === 'song') {
        const rec = deserializeCV(ev.value.value.data.value);
        const id = ev.value.value.id.value;
        assert.equal(pp(w.ro('get-song', [Cl.uint(id)])).replace(/hidden: \w+/, ''), ('(some ' + pp(rec) + ')').replace(/hidden: \w+/, ''));
      }
    }
  }
  assert.equal('0x' + h.toString('hex'), pp(head.value.hash));
  console.log(`    rebuilt ${count} events in ${reads} reads; final head matches`);
});
