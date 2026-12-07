// xtrata-music-registry-v1: songs and releases listed on chain by their makers/holders (linked wallets counted),
// curators, admin, pause, snapshots, and a hash-chained event log a client can verify and replay.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { serializeCV, deserializeCV } from '@stacks/transactions';
import { musicWorld, K, Cl, pp, sha, song, release, REG, CORE } from './music-helpers.mjs';

const P = K.p.st, Wl = K.w.st, X = K.x.st;
const U = Cl.uint, B = Cl.bool;

test('a song is listed by its creator, with any characters in its title; the record is a claim', async () => {
  const w = await musicWorld();
  w.put(101, P);
  const r = w.reg('register-song', song(101, 'Café del Mar ☀️', 'Ünïcode Album', 231), P);
  assert.equal(pp(r.result), '(ok true)');
  const s = pp(w.ro('get-song', [U(101)]));
  assert.match(s, /title: u"Caf/); assert.match(s, /hidden: false/); assert.match(s, /cflags: u0/); assert.match(s, /checked: none/);
  assert.equal(pp(w.ro('get-song-at', [U(1)])), '(some u101)');
  assert.equal(pp(w.ro('get-interface')), '"xtrata-music-registry/1"');
  console.log('    register-song cost:', JSON.stringify(r.costs?.total));
});

test('refused: not sealed, no such inscription, a stranger; and inputs out of range', async () => {
  const w = await musicWorld();
  w.put(102, P, P, false);
  assert.equal(pp(w.reg('register-song', song(102), P).result), '(err u201)');
  assert.equal(pp(w.reg('register-song', song(999), P).result), '(err u202)');
  w.put(103, P);
  assert.equal(pp(w.reg('register-song', song(103), X).result), '(err u203)');
  assert.equal(pp(w.reg('register-song', song(103, ''), P).result), '(err u204)', 'empty title');
  assert.equal(pp(w.reg('register-song', song(103, 'T', '', 10801), P).result), '(err u207)', 'longer than 3 hours');
  assert.equal(pp(w.reg('register-song', song(103, 'T', '', 200, 4), P).result), '(err u207)', 'unknown flag');
  assert.equal(pp(w.reg('register-song', song(103, 'T', '', 10800, 3), P).result), '(ok true)', 'the limits themselves');
  assert.equal(pp(w.reg('register-song', song(103, 'T', '', 0), P).result), '(ok true)', '0 = length not known');
  assert.equal(pp(w.ro('get-counts')), '{ events: u2, releases: u0, songs: u1 }');
});

test('after a sale the new holder edits; the old creator can no longer overwrite, list or unlist', async () => {
  const w = await musicWorld();
  w.put(104, P); w.reg('register-song', song(104), P);
  w.put(104, X, P);          // sold to X
  assert.equal(pp(w.reg('register-song', song(104, 'Mine again'), P).result), '(err u203)');
  assert.equal(pp(w.reg('set-listed', [U(104), B(false)], P).result), '(err u203)');
  assert.equal(pp(w.reg('register-song', song(104, 'Renamed'), X).result), '(ok true)');
  assert.equal(pp(w.reg('set-listed', [U(104), B(false)], X).result), '(ok true)');
  assert.match(pp(w.ro('get-song', [U(104)])), /listed: false/);
  // a creator who no longer holds it may list it only while nobody has
  w.put(105, X, P);
  assert.equal(pp(w.reg('register-song', song(105), P).result), '(ok true)');
});

test('a song held in a linked wallet (Xverse/Leather) counts for the player', async () => {
  const w = await musicWorld();
  w.put(106, Wl, X);         // held by the linked wallet, made by someone else
  assert.equal(pp(w.reg('register-song', song(106), P).result), '(err u203)', 'not linked yet');
  assert.equal(pp(w.joinNow().result), '(ok true)');
  assert.equal(pp(w.reg('register-song', song(106), P).result), '(ok true)', 'linked: the player may list it');
});

test('R1: a holder cannot undo a curator (explicit stays, hidden stays); R8: re-listing clears the checked mark', async () => {
  const w = await musicWorld();
  w.put(110, P); w.reg('register-song', song(110, 'Clean?'), P);
  assert.equal(pp(w.reg('curate-song', [U(110), B(true), U(2)], X).result), '(err u200)', 'not a curator');
  assert.equal(pp(w.reg('curate-song', [U(110), B(true), U(4)], w.deployer).result), '(err u207)', 'unknown flag');
  assert.equal(pp(w.reg('curate-song', [U(999), B(true), U(0)], w.deployer).result), '(err u202)');
  assert.equal(pp(w.reg('curate-song', [U(110), B(true), U(2)], w.deployer).result), '(ok true)');
  assert.equal(pp(w.reg('mark-checked', [U(110), B(true)], X).result), '(err u200)');
  assert.equal(pp(w.reg('mark-checked', [U(110), B(true)], w.deployer).result), '(ok true)');
  assert.match(pp(w.ro('get-song', [U(110)])), /checked: \(some \{ at: u\d+, by: '\w+, ok: true \}\)/);
  // the holder re-lists with no flags
  assert.equal(pp(w.reg('register-song', song(110, 'Totally clean', '', 200, 0), P).result), '(ok true)');
  const s = pp(w.ro('get-song', [U(110)]));
  assert.match(s, /cflags: u2/, 'the curator\'s explicit flag stands');
  assert.match(s, /hidden: true/, 'still hidden');
  assert.match(s, /checked: none/, 'the verdict was about the old listing');
  assert.match(s, /flags: u0/);
  // the holder may add a flag of their own
  assert.equal(pp(w.reg('register-song', song(110, 'Totally clean', '', 200, 1), P).result), '(ok true)');
});

test('curators: granted and removed by the admin only; backfill lists only what nobody has listed', async () => {
  const w = await musicWorld();
  const cur = w.W[0];
  w.put(120, P); w.put(121, P); w.reg('register-song', song(121), P);
  assert.equal(pp(w.reg('curator-register-song', song(120), cur).result), '(err u200)');
  assert.equal(pp(w.reg('set-curator', [Cl.principal(cur), B(true)], cur).result), '(err u200)');
  assert.equal(pp(w.reg('set-curator', [Cl.principal(cur), B(true)], w.deployer).result), '(ok true)');
  assert.equal(pp(w.ro('is-curator-of', [Cl.principal(cur)])), 'true');
  assert.equal(pp(w.reg('curator-register-song', song(121, 'Overwrite'), cur).result), '(err u208)', 'already listed');
  assert.equal(pp(w.reg('curator-register-song', song(998), cur).result), '(err u201)', 'no such inscription');
  assert.equal(pp(w.reg('curator-register-song', song(120, 'Old Song'), cur).result), '(ok true)');
  assert.match(pp(w.ro('get-song', [U(120)])), new RegExp(`by: '${cur}`));
  // the holder takes it over, or takes it down
  assert.equal(pp(w.reg('register-song', song(120, 'My Song'), P).result), '(ok true)');
  assert.equal(pp(w.reg('set-listed', [U(120), B(false)], P).result), '(ok true)');
  assert.equal(pp(w.reg('set-curator', [Cl.principal(cur), B(false)], w.deployer).result), '(ok true)');
  assert.equal(pp(w.reg('curate-song', [U(120), B(true), U(0)], cur).result), '(err u200)', 'no longer a curator');
});

test('release: holder of every track (some via a linked wallet) creates it, signs it in and out; master moved shows', async () => {
  const w = await musicWorld();
  w.joinNow();
  const ids = [];
  for (let i = 0; i < 32; i++) { const id = 200 + i; ids.push(id); w.put(id, i % 2 ? Wl : P); w.reg('register-song', song(id, 'T' + i, 'Big Album'), P); }
  assert.equal(pp(w.reg('create-release', release('Big Album', ids), X).result), '(err u203)');
  assert.equal(pp(w.reg('create-release', release('Big Album', []), P).result), '(err u204)', 'no tracks');
  assert.equal(pp(w.reg('create-release', release('', ids), P).result), '(err u204)', 'no title');
  const r = w.reg('create-release', release('Big Album', ids), P);
  assert.equal(pp(r.result), '(ok u1)');
  console.log('    create-release (32 tracks) cost:', JSON.stringify(r.costs?.total));
  assert.equal(pp(w.reg('set-in-shop', [U(1), B(true)], X).result), '(err u200)');
  assert.equal(pp(w.reg('set-in-shop', [U(9), B(true)], P).result), '(err u205)');
  assert.equal(pp(w.reg('set-in-shop', [U(1), B(true)], P).result), '(ok true)');
  assert.match(pp(w.ro('get-release', [U(1)])), /in-shop: true/);
  assert.equal(pp(w.ro('release-valid', [U(1)])), 'true');
  w.put(231, X, P);          // one track sold away
  assert.equal(pp(w.ro('release-valid', [U(1)])), 'false');
  assert.equal(pp(w.ro('release-valid', [U(9)])), 'false', 'no such release');
  assert.equal(pp(w.reg('set-in-shop', [U(1), B(false)], P).result), '(ok true)');
});

test('R7: update-release keeps the id; maker only; must hold every track; R2: a curator hides a release', async () => {
  const w = await musicWorld();
  for (const id of [301, 302, 303]) { w.put(id, P); w.reg('register-song', song(id), P); }
  w.put(304, X);
  w.reg('create-release', release('Frist EP', [301, 302]), P);
  w.reg('set-in-shop', [U(1), B(true)], P);
  assert.equal(pp(w.reg('update-release', [U(1), ...release('Hijack', [301])], X).result), '(err u200)');
  assert.equal(pp(w.reg('update-release', [U(1), ...release('First EP', [301, 302, 304])], P).result), '(err u203)', 'a track the maker does not hold');
  assert.equal(pp(w.reg('update-release', [U(1), ...release('First EP', [])], P).result), '(err u204)');
  assert.equal(pp(w.reg('update-release', [U(7), ...release('First EP', [301])], P).result), '(err u205)');
  assert.equal(pp(w.reg('update-release', [U(1), ...release('First EP', [303, 301, 302])], P).result), '(ok true)');
  const r = pp(w.ro('get-release', [U(1)]));
  assert.match(r, /title: u"First EP"/); assert.match(r, /tracks: \(list u303 u301 u302\)/); assert.match(r, /in-shop: true/, 'still in the shop');
  assert.equal(pp(w.ro('get-counts')), '{ events: u6, releases: u1, songs: u3 }');
  assert.equal(pp(w.reg('curate-release', [U(1), B(true)], P).result), '(err u200)', 'the maker is not a curator');
  assert.equal(pp(w.reg('curate-release', [U(5), B(true)], w.deployer).result), '(err u205)');
  assert.equal(pp(w.reg('curate-release', [U(1), B(true)], w.deployer).result), '(ok true)');
  assert.match(pp(w.ro('get-release', [U(1)])), /hidden: true/);
  // the maker cannot un-hide by updating
  w.reg('update-release', [U(1), ...release('First EP', [301])], P);
  assert.match(pp(w.ro('get-release', [U(1)])), /hidden: true/);
});

test('R3: a contract in the middle cannot act for a holder, a maker, a curator or the admin', async () => {
  const w = await musicWorld();
  w.put(401, P); w.reg('register-song', song(401), P); w.reg('create-release', release('Mine', [401]), P);
  w.simnet.deployContract('music-proxy', `
    (define-public (unlist (id uint)) (contract-call? .xtrata-music-registry-v1 set-listed id false))
    (define-public (relist (id uint)) (contract-call? .xtrata-music-registry-v1 register-song id u"Phished" u"x" u"" u1 u0 none))
    (define-public (sign-in (rid uint)) (contract-call? .xtrata-music-registry-v1 set-in-shop rid true))
    (define-public (hide (id uint)) (contract-call? .xtrata-music-registry-v1 curate-song id true u0))
    (define-public (pause) (contract-call? .xtrata-music-registry-v1 set-paused true))`, { clarityVersion: 4 }, w.deployer);
  const via = (fn, args, who) => pp(w.simnet.callPublicFn('music-proxy', fn, args, who).result);
  assert.equal(via('unlist', [U(401)], P), '(err u203)');
  assert.equal(via('relist', [U(401)], P), '(err u203)');
  assert.equal(via('sign-in', [U(1)], P), '(err u200)');
  assert.equal(via('hide', [U(401)], w.deployer), '(err u200)');
  assert.equal(via('pause', [], w.deployer), '(err u200)');
  assert.match(pp(w.ro('get-song', [U(401)])), /title: u"Song 401"/);
});

test('R5: admin hand-over is two-step; R6: pause stops holders\' writes, not curators or reads', async () => {
  const w = await musicWorld();
  const N = w.W[0];
  w.put(501, P); w.put(502, P); w.reg('register-song', song(501), P); w.reg('create-release', release('R', [501]), P);
  assert.equal(pp(w.reg('set-paused', [B(true)], P).result), '(err u200)');
  assert.equal(pp(w.reg('set-paused', [B(true)], w.deployer).result), '(ok true)');
  for (const [fn, args] of [['register-song', song(502)], ['set-listed', [U(501), B(false)]], ['create-release', release('R2', [501])], ['update-release', [U(1), ...release('R', [501])]], ['set-in-shop', [U(1), B(true)]]])
    assert.equal(pp(w.reg(fn, args, P).result), '(err u206)', fn + ' while paused');
  assert.equal(pp(w.reg('curate-song', [U(501), B(true), U(0)], w.deployer).result), '(ok true)', 'curators still work');
  assert.equal(pp(w.reg('curator-register-song', song(502), w.deployer).result), '(ok true)');
  assert.match(pp(w.ro('get-song', [U(501)])), /hidden: true/);
  assert.match(pp(w.ro('get-admin')), /paused: true/);
  assert.equal(pp(w.reg('set-paused', [B(false)], w.deployer).result), '(ok true)');
  assert.equal(pp(w.reg('set-in-shop', [U(1), B(true)], P).result), '(ok true)');
  // hand-over
  assert.equal(pp(w.reg('propose-admin', [Cl.principal(N)], P).result), '(err u200)');
  assert.equal(pp(w.reg('propose-admin', [Cl.principal(N)], w.deployer).result), '(ok true)');
  assert.equal(pp(w.reg('accept-admin', [], P).result), '(err u200)');
  assert.equal(pp(w.reg('set-paused', [B(true)], N).result), '(err u200)', 'not admin until accepted');
  assert.equal(pp(w.reg('accept-admin', [], N).result), '(ok true)');
  assert.equal(pp(w.reg('set-paused', [B(true)], w.deployer).result), '(err u200)', 'the old admin');
  assert.equal(pp(w.reg('set-curator', [Cl.principal(P), B(true)], N).result), '(ok true)');
  assert.match(pp(w.ro('get-admin')), new RegExp(`admin: '${N}, paused: false, pending: none`));
});

test('R9: a snapshot pointer: curator only, a real sealed inscription with that hash, n within the log', async () => {
  const w = await musicWorld();
  w.put(601, P); w.reg('register-song', song(601), P); w.reg('register-song', song(601, 'Again'), P);   // 2 events
  w.put(700, w.deployer); w.put(701, w.deployer, w.deployer, false);
  const h = Cl.buffer(sha(Buffer.from('song700')));
  assert.equal(pp(w.ro('get-snapshot')), 'none');
  assert.equal(pp(w.reg('set-snapshot', [U(700), h, U(2)], P).result), '(err u200)');
  assert.equal(pp(w.reg('set-snapshot', [U(700), h, U(3)], w.deployer).result), '(err u207)', 'beyond the log');
  assert.equal(pp(w.reg('set-snapshot', [U(700), h, U(0)], w.deployer).result), '(err u207)');
  assert.equal(pp(w.reg('set-snapshot', [U(700), Cl.buffer(sha(Buffer.from('other'))), U(2)], w.deployer).result), '(err u209)', 'wrong hash');
  assert.equal(pp(w.reg('set-snapshot', [U(701), Cl.buffer(sha(Buffer.from('song701'))), U(2)], w.deployer).result), '(err u209)', 'not sealed');
  assert.equal(pp(w.reg('set-snapshot', [U(700), h, U(2)], w.deployer).result), '(ok true)');
  assert.match(pp(w.ro('get-snapshot')), /id: u700, n: u2/);
  assert.equal(pp(w.ro('get-counts')), '{ events: u2, releases: u0, songs: u1 }', 'the pointer is not an event');
  assert.equal(w.ro('get-head-at', [U(2)]).type, 'some');
});

test('the log: a client rebuilds every head hash from the events alone, and replays them into the contract\'s exact state', async () => {
  const w = await musicWorld();
  w.joinNow();
  for (let i = 0; i < 25; i++) { w.put(800 + i, i % 3 ? P : Wl); w.reg('register-song', song(800 + i, 'Tráck ' + i, i < 10 ? 'Älbum' : ''), P); }
  w.reg('create-release', release('Älbum', [800, 801, 802]), P);
  w.reg('set-in-shop', [U(1), B(true)], P);
  w.reg('curate-song', [U(805), B(true), U(2)], w.deployer);
  w.reg('mark-checked', [U(806), B(true)], w.deployer);
  w.reg('mark-checked', [U(807), B(false)], w.deployer);
  w.reg('register-song', song(806, 'Changed', '', 100, 1), P);        // clears the mark
  w.reg('set-listed', [U(808), B(false)], P);
  w.reg('update-release', [U(1), ...release('Älbum (Deluxe)', [800, 801, 802, 803])], P);
  w.reg('curate-release', [U(1), B(true)], w.deployer);
  w.reg('set-in-shop', [U(1), B(false)], P);
  w.reg('set-curator', [Cl.principal(X), B(true)], w.deployer);
  w.reg('set-paused', [B(true)], w.deployer);
  w.reg('curator-register-song', [...song(899)].map((a, i) => a), X).result;  // refused (no inscription): no event
  const head = w.ro('get-head'), count = Number(head.value.count.value);
  assert.equal(count, 37);
  let h = Buffer.alloc(32), reads = 0; const songs = new Map(), rels = new Map();
  const val = (cv) => cv.value;
  for (let from = 1; from <= count; from += 20) {
    const page = w.ro('get-events', [U(from)]); reads++;
    for (const item of page.value) {
      const n = Number(item.value.n.value), ev = item.value.ev;
      if (n > count) { assert.equal(ev.type, 'none'); continue; }
      h = sha(Buffer.concat([h, Buffer.from(serializeCV(ev.value), 'hex')]));
      assert.equal(pp(w.ro('get-head-at', [U(n)])), '(some 0x' + h.toString('hex') + ')', 'head at ' + n);
      const e = val(ev.value), kind = e.kind.value, id = Number(e.id.value), by = pp(e.by), at = pp(e.at);
      const d = e.data.value.length ? val(deserializeCV(e.data.value)) : null;
      if (kind === 'song') { const o = songs.get(id); songs.set(id, { ...d, by, at, listed: 'true', hidden: o ? o.hidden : 'false', cflags: o ? o.cflags : 'u0', checked: 'none' }); }
      else if (kind === 'listed' || kind === 'unlisted') songs.get(id).listed = String(kind === 'listed');
      else if (kind === 'curate') { songs.get(id).hidden = pp(d.hidden); songs.get(id).cflags = pp(d.flags); }
      else if (kind === 'checked') songs.get(id).checked = `(some { at: ${at}, by: ${by}, ok: ${pp(d.ok)} })`;
      else if (kind === 'release') rels.set(id, { ...d, by, at, 'in-shop': 'false', hidden: 'false' });
      else if (kind === 'release-upd') Object.assign(rels.get(id), d);
      else if (kind === 'shop-in' || kind === 'shop-out') rels.get(id)['in-shop'] = String(kind === 'shop-in');
      else if (kind === 'curate-rel') rels.get(id).hidden = pp(d.hidden);
      else assert.ok(['curator', 'paused', 'admin'].includes(kind), 'unknown kind ' + kind);
    }
  }
  assert.equal('0x' + h.toString('hex'), pp(head.value.hash));
  const show = (o) => '(some { ' + Object.keys(o).sort().map((k) => `${k}: ${typeof o[k] === 'string' ? o[k] : pp(o[k])}`).join(', ') + ' })';
  for (const [id, s] of songs) assert.equal(pp(w.ro('get-song', [U(id)])), show(s), 'song ' + id);
  for (const [id, r] of rels) assert.equal(pp(w.ro('get-release', [U(id)])), show(r), 'release ' + id);
  assert.equal(pp(w.ro('get-counts')), `{ events: u${count}, releases: u${rels.size}, songs: u${songs.size} }`);
  console.log(`    replayed ${count} events in ${reads} reads: ${songs.size} songs and ${rels.size} release match the contract exactly`);
});
