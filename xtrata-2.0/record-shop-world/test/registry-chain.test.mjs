// The World shop's chain data source (src/registry.js) against the registry contract on a simnet.
// A stand-in node answers /v2/contracts/call-read/... exactly as a Stacks node does, by calling the simnet.
//   node test/registry-chain.test.mjs        (needs: npm ci here, and npm install in ../contracts/arcade-world)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));
const ARCADE = join(here, '..', '..', 'contracts', 'arcade-world');
const req = createRequire(join(ARCADE, 'package.json'));
const { initSimnet } = await import(pathToFileURL(req.resolve('@stacks/clarinet-sdk')).href);
const { Cl, serializeCV, deserializeCV } = await import(pathToFileURL(req.resolve('@stacks/transactions')).href);

// bundle the shop's own modules (registry.js imports the site's shared kind.ts)
const out = join(mkdtempSync(join(tmpdir(), 'rsw-')), 'mods.mjs');
await build({ stdin: { contents: "export * from './src/registry.js'; export {normalize} from './src/catalog.js'; export {_sha256js, sha256} from './src/clarity.js';", resolveDir: join(here, '..'), loader: 'js' },
  bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'warning', loader: { '.ts': 'ts' } });
const M = await import(pathToFileURL(out).href);
const LIVE = JSON.parse(readFileSync(join(here, 'fixtures', 'catalogue-live.json'), 'utf8'));

const V = JSON.parse(readFileSync(join(ARCADE, 'tests', 'fixtures', 'music-listener-vectors.json'), 'utf8'));
const P = V.keys.player.st, X = V.keys.stranger.st;

async function world() {
  const cwd = process.cwd(); process.chdir(ARCADE);
  const simnet = await initSimnet('./Clarinet.toml', false);
  process.chdir(cwd);
  const d = simnet.getAccounts().get('deployer');
  // the contracts are the project's own deployment (Clarinet.toml): stand-in core, links, registry
  const reg = (fn, args, who = P) => simnet.callPublicFn('xtrata-music-registry-v1', fn, args, who);
  const put = (id, owner = P) => simnet.callPublicFn('mock-xtrata-core', 'put', [Cl.uint(id), Cl.buffer(Buffer.alloc(32, id % 251)), Cl.uint(1000), Cl.principal(owner), Cl.bool(true)], d);
  const song = (id, title, artist, album, seconds, flags = 0) => { put(id); return reg('register-song', [Cl.uint(id), Cl.stringUtf8(title), Cl.stringUtf8(artist), Cl.stringUtf8(album), Cl.uint(seconds), Cl.uint(flags), Cl.none()]); };
  let reads = 0, tamper = null;
  const node = async (url, init) => {   // a Stacks node, as far as call-read goes
    const m = /\/v2\/contracts\/call-read\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(url);
    if (!m || init.method !== 'POST') return new Response('not found', { status: 404 });
    reads++;
    const args = JSON.parse(init.body).arguments.map((h) => deserializeCV(h));
    let hex = serializeCV(simnet.callReadOnlyFn(m[2], m[3], args, d).result);
    if (tamper && m[3] === 'get-events') hex = tamper(hex);
    return new Response(JSON.stringify({ okay: true, result: '0x' + hex.replace(/^0x/, '') }), { headers: { 'content-type': 'application/json' } });
  };
  const contract = d + '.xtrata-music-registry-v1';
  return { simnet, d, reg, song, put, contract, node, reads: () => reads, setTamper: (f) => (tamper = f) };
}

test('the pure-JS SHA-256 fallback matches Web Crypto', async () => {
  for (const s of ['', 'abc', 'x'.repeat(1000)]) {
    const b = new TextEncoder().encode(s);
    assert.deepEqual(Buffer.from(M._sha256js(b)).toString('hex'), Buffer.from(await crypto.subtle.digest('SHA-256', b)).toString('hex'));
  }
});

test('chain catalogue: same shape as the site, accepted by the shop, same release ids as the live shop', async () => {
  const w = await world();
  // an album that exists on the live shop today: its id must come out the same from the chain
  const live = [...LIVE.albums, ...LIVE.singles].find((r) => r.type !== 'single' && r.tracks.length >= 2);
  live.tracks.forEach((t) => w.song(t.id, t.title, live.artist, live.title, Math.round(t.seconds)));
  w.song(9001, 'Café ☀️', 'Solo Act', '', 201);                 // a single
  w.song(9002, 'No length yet', 'Solo Act', '', 0);              // estimated length
  w.song(9003, 'Rude', 'Solo Act', '', 150, 2);                  // explicit
  w.song(9004, 'Secret', 'Solo Act', '', 150, 1);                // hidden track: never listed
  w.song(9005, 'Taken down', 'Solo Act', '', 150);
  w.reg('curate-song', [Cl.uint(9005), Cl.bool(true), Cl.uint(0)], w.d);
  w.song(9006, 'Withdrawn', 'Solo Act', '', 150);
  w.reg('set-listed', [Cl.uint(9006), Cl.bool(false)]);
  // a signed release in the shop: its songs leave the automatic grouping
  for (const [i, id] of [9101, 9102, 9103, 9104].entries()) w.song(id, 'Side ' + i, 'Band', 'Loose Name', 240);
  w.reg('create-release', [Cl.stringUtf8('The Signed EP'), Cl.stringUtf8('Band'), Cl.list([9101, 9102, 9103, 9104].map(Cl.uint)), Cl.none()]);
  w.reg('set-in-shop', [Cl.uint(1), Cl.bool(true)]);
  // a signed release NOT in the shop: its songs stay in the automatic listing
  w.song(9201, 'Draft A', 'Other', 'Other Album', 200); w.song(9202, 'Draft B', 'Other', 'Other Album', 200);
  w.reg('create-release', [Cl.stringUtf8('Not yet'), Cl.stringUtf8('Other'), Cl.list([9201, 9202].map(Cl.uint)), Cl.none()]);
  // curators: an explicit mark the holder cannot remove, a passed check, a failed check, a hidden release
  w.song(9301, 'Marked', 'Solo Act', '', 150); w.reg('curate-song', [Cl.uint(9301), Cl.bool(false), Cl.uint(2)], w.d);
  w.song(9301, 'Marked', 'Solo Act', '', 150, 0);                // the holder re-lists without the flag
  w.song(9302, 'Checked', 'Solo Act', '', 150); w.reg('mark-checked', [Cl.uint(9302), Cl.bool(true)], w.d);
  w.song(9303, 'Fails the check', 'Solo Act', '', 150); w.reg('mark-checked', [Cl.uint(9303), Cl.bool(false)], w.d);
  w.song(9401, 'Pulled A', 'Pulled', 'Pulled Album', 200); w.song(9402, 'Pulled B', 'Pulled', 'Pulled Album', 200);
  w.reg('create-release', [Cl.stringUtf8('Pulled Signed'), Cl.stringUtf8('Pulled'), Cl.list([9401, 9402].map(Cl.uint)), Cl.none()]);
  w.reg('set-in-shop', [Cl.uint(3), Cl.bool(true)]); w.reg('curate-release', [Cl.uint(3), Cl.bool(true)], w.d);
  // the signed EP is updated: new title, a track added twice by mistake, same id
  w.song(9105, 'Bonus', 'Band', 'Loose Name', 240);
  w.reg('update-release', [Cl.uint(1), Cl.stringUtf8('The Signed EP (Deluxe)'), Cl.stringUtf8('Band'), Cl.list([9101, 9102, 9103, 9104, 9105, 9105].map(Cl.uint)), Cl.none()]);
  w.put(9900, w.d); w.reg('set-snapshot', [Cl.uint(9900), Cl.buffer(Buffer.alloc(32, 9900 % 251)), Cl.uint(5)], w.d);

  const raw = await M.catalogueFromChain({ nodes: ['https://node.test'], contract: w.contract, fetchImpl: w.node });
  const cat = M.normalize(raw);                                   // the shop's own validator
  const byTitle = Object.fromEntries(cat.releases.map((r) => [r.title, r]));
  assert.equal(byTitle[live.title].id, live.id, 'album id identical to the live shop');
  assert.equal(byTitle[live.title].tracks.length, live.tracks.length);
  const ep = byTitle['The Signed EP (Deluxe)'];
  assert.equal(ep.id, 'rel_1', 'an updated release keeps its id'); assert.equal(ep.trust, 'artist');
  assert.deepEqual(ep.tracks.map((t) => t.id), [9101, 9102, 9103, 9104, 9105], 'updated tracks, a repeated one shown once');
  assert.ok(!byTitle['The Signed EP'], 'the old title is gone');
  assert.equal(byTitle['Marked'].tracks[0].explicit, true, 'a curator\'s explicit mark survives the holder re-listing');
  const rawTrack = (title) => [...raw.albums, ...raw.singles].flatMap((r) => r.tracks).find((t) => t.title === title);
  assert.equal(rawTrack('Checked').checked, true); assert.equal(rawTrack('Marked').checked, undefined);
  assert.ok(!byTitle['Fails the check'], 'a song a curator\'s check failed is not on the shelves');
  assert.ok(!byTitle['Pulled Signed'], 'a release a curator hid is not shown');
  assert.equal(byTitle['Pulled Album'].tracks.length, 2, 'its songs go back to the automatic listing');
  assert.deepEqual(raw.registry.snapshot, { id: 9900, hash: Buffer.alloc(32, 9900 % 251).toString('hex'), n: 5 });
  assert.ok(!byTitle['Loose Name'], 'songs of a signed release in the shop are not listed twice');
  assert.equal(byTitle['Other Album'].tracks.length, 2, 'a release not signed in leaves its songs where they were');
  assert.equal(byTitle['Café ☀️'].type, 'single');
  assert.equal(byTitle['No length yet'].tracks[0].est, true);
  assert.equal(byTitle['Rude'].tracks[0].explicit, true);
  for (const gone of ['Secret', 'Taken down', 'Withdrawn']) assert.ok(!byTitle[gone], gone + ' is not on the shelves');
  assert.equal(raw.registry.events, Number(w.simnet.callReadOnlyFn('xtrata-music-registry-v1', 'get-head', [], w.d).result.value.count.value));
  console.log(`    ${raw.registry.events} events, ${cat.releases.length} releases, ${w.reads()} reads`);
});

test('a node that alters any event is caught by the hash chain, and the shop falls back', async () => {
  const w = await world();
  w.song(9301, 'Honest title', 'Artist', '', 200);
  w.song(9302, 'Another', 'Artist', '', 200);
  const honest = Buffer.from('Honest title').toString('hex'), forged = Buffer.from('Forged title').toString('hex');
  w.setTamper((hex) => hex.replace(honest, forged));
  await assert.rejects(M.catalogueFromChain({ nodes: ['https://node.test'], contract: w.contract, fetchImpl: w.node }), /hash check failed/);
});

test('a node that is down: the next one in the list is used', async () => {
  const w = await world();
  w.song(9401, 'Up', 'Artist', '', 200);
  const down = async (url, init) => (url.startsWith('https://down.test') ? new Response('', { status: 503 }) : w.node(url, init));
  const raw = await M.catalogueFromChain({ nodes: ['https://down.test', 'https://node.test'], contract: w.contract, fetchImpl: down });
  assert.equal(raw.singles.length, 1);
});
