// The world a how-to clip is recorded in: the claim harness's world (real radio page, real wallet box, virtual
// passkey, mocked server and chain; nothing is signed or broadcast for real) plus what a clip needs to look alive:
// songs to play and funds that arrive. (Paid plays settling on screen is stage 2.) Nothing in the harness or the product is edited: these
// routes are registered after the harness's own, so they answer first and hand back anything they do not know.
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { deserializeTransaction, cvToJSON, serializeCV, deserializeCV, responseOkCV, responseErrorCV, tupleCV, uintCV, contractPrincipalCV, standardPrincipalCV, someCV, noneCV, falseCV, trueCV } from '@stacks/transactions';
import { startWorld, addAuthenticator, makeMock, SITE, WALLET } from '../../claim-harness/lib/world.mjs';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
const addr = () => getAddressFromPrivateKey(privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01', TransactionVersion.Mainnet);
export { SITE, WALLET };

import { songsDir as fixtures, songList } from './songs.mjs';
const json = (route, body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
/** Requests the page makes that the stage-0 world deliberately leaves unanswered (the page copes with a 404). */
const QUIET = [/^\/warm$/, /^\/radio\/gift\/(explicit|featured)$/, /^\/radio\/release\/(config|songs|by|shop)$/,
  /^\/radio\/listening-wallet\/(backup|link)$/, /^\/radio\/listener$/, /^\/radio\/awards\/status$/, /^\/radio\/song-stats$/, /^\/radio\/artwork$/, /^\/radio\/plays$/, /^\/index\/(verdict|relations)/, /^\/runtime\/content$/];

/**
 * The wall of 1,000 free players as a visitor finds it part-way through the giveaway: some claimed (their class
 * showing), a few being claimed, the rest free. The player the clip claims is a Silver (250 plays).
 */
function makeWall() {
  const mix = [['d', 'diamond', 1000, 5], ['g', 'gold', 500, 10], ['s', 'silver', 250, 20], ['b', 'bronze', 100, 100], ['c', 'classic', 50, 865]];
  let seed = 20261202; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const spots = Array(1000).fill('.'); const found = { d: 2, g: 4, s: 7, b: 41, c: 318 };
  for (const [letter] of mix) for (let k = 0; k < found[letter];) { const i = Math.floor(rnd() * 1000); if (spots[i] === '.') { spots[i] = letter; k++; } }
  for (let k = 0; k < 3;) { const i = Math.floor(rnd() * 1000); if (spots[i] === '.') { spots[i] = 'h'; k++; } }
  const w = {
    spots, held: new Map(), starters: new Set(), tier: { letter: 's', plays: 250 }, amount: 3_000n + 250n * 350n,
    view() {
      const count = (c) => spots.filter((x) => x === c).length;
      const claimed = spots.filter((x) => 'dgsbc'.includes(x)).length;
      return { state: 'open', now: Date.now(), total: 1000, free: count('.'), claimed, spots: spots.join(''),
        tiers: mix.map(([letter, id, plays, total]) => ({ id, plays, total, left: total - count(letter) })) };
    }
  };
  return w;
}

/**
 * `opening`: staging, e.g. [6345, 2983]. The radio starts its station at a random place among the songs it has checked
 * so far, then plays on in number order. So that a clip opens on the songs it is meant to show, the station holds only
 * the opening songs (every song can still be played when asked for), the first of them answers soonest, and the radio's dice are held on the radio page (never in the
 * wallet box) until `openStation()`.
 */
export async function startDemoWorld({ device = 'desktop', headless = true, opening = null, artist = null } = {}) {
  const events = [];
  const record = (e) => events.push({ at: Date.now(), ...e });
  const mock = makeMock();
  const songs = await songList();
  const ids = new Set(songs.map((s) => s.id));
  const demo = { songs, unknown: new Set(), first: null, station: null };
  const wall = makeWall();
  const chain = { sent: new Map(), likes: new Set(), plays: [], holder: addr() };
  // The shop: the live site's own list of editions (fetch-songs.mjs --shop), with sales that happen here.
  const shopDir = new URL('shop/', fixtures);
  const shop = existsSync(new URL('shop.json', shopDir)) ? {
    list: JSON.parse(await readFile(new URL('shop.json', shopDir), 'utf8')), config: JSON.parse(await readFile(new URL('config.json', shopDir), 'utf8')),
    orders: new Map(), shelves: new Map(), wallets: new Map(), sent: new Map(), balances: new Map()
  } : null;
  const SEND_MANY = 'SP3FBR2AGK5H9QBDH3EEN6DF8EK8JY7RX8QJ5SVTE.send-many-memo';
  // Releasing music (`artist` option): the songs the player holds the masters of, the songs in a second wallet joined
  // under it, and the releases made here. Titles and artists are read from the songs' own pages; lengths and counts
  // from the live site's counts when they were fetched.
  const counts = existsSync(new URL('counts.json', fixtures)) ? JSON.parse(await readFile(new URL('counts.json', fixtures), 'utf8')) : { tracks: [] };
  const seconds = new Map(counts.tracks.map((t) => [Number(t.id), Number(t.duration) || 0]));
  const credit = new Map(counts.tracks.map((t) => [Number(t.id), { title: t.title, artist: t.artist }]));
  const songInfo = async (id) => {
    const html = await readFile(new URL(id + '.html', fixtures), 'utf8').catch(() => '');
    const c = credit.get(id);
    return { id, title: c?.title || /<title>([^<]*)<\/title>/i.exec(html)?.[1]?.trim() || '#' + id, artist: c?.artist || /"artist"\s*:\s*"([^"]*)"/.exec(html)?.[1] || '' };
  };
  const studio = artist ? { own: await Promise.all(artist.own.map(songInfo)), other: await Promise.all((artist.other ?? []).map(songInfo)), otherWallet: addr(), images: artist.images ?? [], releases: [], player: null } : null;
  const world = await startWorld({ device, mock, headless, record });
  await world.context.route((url) => url.origin === SITE, async (route) => {
    const req = route.request(), url = new URL(req.url()), p = url.pathname;
    // The station list: only the demo songs.
    if (p === '/index/playable') return json(route, { contract: url.searchParams.get('contract'), audio: [], video: [], html: [...(demo.station ?? ids)], duds: [], mintedCount: Math.max(...ids), syncedCount: Math.max(...ids), updatedAt: Date.now() });
    // An inscribed image (an edition's cover), as the live site serves it.
    if ((p === '/runtime/content' || /^\/(inscription|i)\/\d+$/.test(p)) && shop) {
      const id = Number(url.searchParams.get('tokenId') ?? p.split('/').pop());
      if (existsSync(new URL(id + '.webp', shopDir))) return route.fulfill({ status: 200, contentType: 'image/webp', body: await readFile(new URL(id + '.webp', shopDir)) });
    }
    if (p === '/runtime/content' || /^\/(inscription|i)\/\d+$/.test(p)) {
      const id = Number(url.searchParams.get('tokenId') ?? p.split('/').pop());
      const first = !url.searchParams.get('contractId') || /xtrata-v3-2-3$/.test(url.searchParams.get('contractId'));
      if (!ids.has(id) || !first) return json(route, { error: 'not found' }, 404);
      if (demo.first && id !== demo.first) await new Promise((r) => setTimeout(r, 2500));
      return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: await readFile(new URL(id + '.html', fixtures)) });
    }
    // The demo chain: whatever the wallet box signed and the page sends is accepted (never really broadcast), and
    // what it would have done happens here: a play is paid from the player, a like is recorded.
    if (p === '/hiro/mainnet/v2/transactions' && req.method() === 'POST') {
      const tx = deserializeTransaction(new Uint8Array(req.postDataBuffer())); const txid = tx.txid();
      const fn = tx.payload?.functionName?.content ?? 'transfer';
      let args = []; try { args = (tx.payload.functionArgs ?? []).map((a) => cvToJSON(a).value); } catch { /* a plain transfer */ }
      if (fn === 'play') { mock.balance -= 350n; if (mock.balance < 0n) mock.balance = 0n; chain.plays.push(Number(args[1] ?? args[0])); }
      if (fn === 'set-liked') { const id = Number(args.find((a) => /^\d+$/.test(String(a))) ?? 0), on = args.some((a) => a === true); if (on) chain.likes.add(id); else chain.likes.delete(id); }
      chain.sent.set(txid, fn); record({ kind: 'broadcast', fn, args: args.map(String).slice(0, 3) });
      return json(route, txid);
    }
    // The Xtrata core contract's fee quote, for the inscription wizard. The sums are the live contract's own, worked out
    // from its answers on 2 Dec 2026 (begin 0.1 STX; seal 0.1 STX per batch of 32 chunks plus 0.001 STX per chunk up to 32; small files in one transaction: 0.01 STX plus 0.001 STX per chunk).
    { const core = /^\/hiro\/mainnet\/v2\/contracts\/call-read\/SP[0-9A-Z]+\/xtrata-v3-2-3\/([a-z0-9-]+)$/.exec(p);
      if (core && req.method() === 'POST') {
        const hex = (cv) => '0x' + Buffer.from(serializeCV(cv)).toString('hex');
        const args = (JSON.parse(req.postData() || '{}').arguments ?? []).map((a) => { try { return cvToJSON(deserializeCV(a)).value; } catch { return null; } });
        record({ kind: 'core-read', fn: core[1], args: args.map(String) });
        if (core[1] === 'quote-inscription-fee') {
          const chunks = Number(args[1]), mode = Number(args[2]), batches = Math.max(1, Math.ceil(chunks / 32)), single = chunks <= 32;
          const seal = batches * 100000 + Math.min(chunks, 32) * 1000, one = 10000 + chunks * 1000;
          if ((mode !== 1 && mode !== 2) || (mode === 2 && !single)) return json(route, { okay: true, result: hex(responseErrorCV(uintCV(102))) });
          return json(route, { okay: true, result: hex(responseOkCV(tupleCV({ 'begin-fee': uintCV(100000), 'chunk-size': uintCV(16384), mode: uintCV(mode), 'seal-fee': uintCV(seal), 'single-tx-eligible': single ? trueCV() : falseCV(),
            'single-tx-fee': uintCV(one), 'total-fee': uintCV(mode === 2 ? one : 100000 + seal), 'upload-batch-limit': uintCV(32), 'upload-batches': uintCV(batches) }))) });
        }
      } }
    // The paid-plays contract, as the page checks it before paying a play: its real source (from this repo), its
    // settings, and who holds a song (a made-up holder here, so the play has someone to pay).
    { const plays = /^\/hiro\/mainnet\/v2\/contracts\/(source|call-read)\/(SP[0-9A-Z]+)\/xtrata-radio-plays-v1-0(?:\/([a-z-]+))?$/.exec(p);
      if (plays) {
        const hex = (cv) => '0x' + Buffer.from(serializeCV(cv)).toString('hex'), D = plays[2];
        if (plays[1] === 'source') return json(route, { source: await readFile(new URL('../../../contracts/live/xtrata-radio-plays-v1.0.clar', import.meta.url), 'utf8'), publish_height: 1, proof: '' });
        if (plays[3] === 'get-config') return json(route, { okay: true, result: hex(responseOkCV(tupleCV({ version: uintCV(1), 'holder-payment': uintCV(50), 'receipt-bytes': uintCV(16),
          'core-1': contractPrincipalCV(D, 'xtrata-v1-1-1'), 'core-2': contractPrincipalCV(D, 'xtrata-v2-1-0'), 'core-3': contractPrincipalCV(D, 'xtrata-v3-2-3') }))) });
        if (plays[3] === 'get-owner') return json(route, { okay: true, result: hex(responseOkCV(someCV(standardPrincipalCV(chain.holder)))) });
        if (plays[3] === 'get-receipt') return json(route, { okay: true, result: hex(noneCV()) });
        if (plays[3] === 'get-total') return json(route, { okay: true, result: hex(uintCV(chain.plays.length)) });
      } }
    { const seen = /^\/hiro\/mainnet\/extended\/v1\/tx\/(?:0x)?([0-9a-f]{64})$/.exec(p);
      if (seen && chain.sent.has(seen[1])) return json(route, { tx_id: '0x' + seen[1], tx_status: 'success', canonical: true, is_unanchored: false }); }
    if (/^\/hiro\/mainnet\/extended\/v1\/address\/[A-Z0-9]+\/nonces$/.test(p)) return json(route, { last_executed_tx_nonce: chain.sent.size ? chain.sent.size - 1 : null, last_mempool_tx_nonce: null, possible_next_nonce: chain.sent.size, detected_missing_nonces: [], detected_mempool_nonces: [] });
    if (/^\/hiro\/mainnet\/v2\/accounts\/[A-Z0-9]+$/.test(p) && !(shop && shop.balances.has(p.split('/').pop()))) return json(route, { balance: '0x' + mock.balance.toString(16), nonce: chain.sent.size });
    // The catalogue (search, likes, counts): the live site's own figures for the songs the demo world has.
    if (p === '/radio/counts' && !studio) return json(route, { ...counts, tracks: counts.tracks.filter((t) => ids.has(Number(t.id))) });
    if (p === '/radio/chain-likes') {
      const base = { enabled: true, contract: 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0', network: 'mainnet', batchLimit: 25, platformFee: 0 };
      const asked = (url.searchParams.get('ids') ?? '').split(',').filter(Boolean).map(Number);
      if (!asked.length) return json(route, base);
      const total = (id) => Number(counts.tracks.find((t) => Number(t.id) === id)?.onchain_likes ?? 0) + (chain.likes.has(id) ? 1 : 0);
      return json(route, { ...base, rows: asked.map((id) => ({ id, liked: chain.likes.has(id), total: String(total(id)), by: [] })), linked: [] });
    }
    // The free-player wall (public/players.html; xtrata.xyz/players on the live site) and the starter gifts it hands out.
    if (p === '/players') {
      const html = (await readFile(new URL('../../../public/players.html', import.meta.url), 'utf8')).replaceAll('https://radio.xtrata.xyz/radio.html', SITE + '/radio.html');
      return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
    }
    if (p === '/radio/giveaway/players' && req.method() === 'GET') return json(route, wall.view());
    if (p === '/radio/giveaway/players/intro') return json(route, { song: songs[0].id });
    if (p === '/radio/giveaway/players/pick' && req.method() === 'POST') {
      const spot = Number(JSON.parse(req.postData() || '{}').spot);
      if (wall.spots[spot - 1] !== '.') return json(route, { error: 'That player has just gone. Pick another.' }, 409);
      const { code } = mock.newGift();
      wall.spots[spot - 1] = 'h'; wall.held.set(code, spot);
      record({ kind: 'picked', spot });
      return json(route, { code, holdUntil: Date.now() + 180_000 });
    }
    if (p === '/radio/gift/status' && wall.held.has(JSON.parse(req.postData() || '{}').code)) {
      const code = JSON.parse(req.postData()).code;
      return json(route, { status: mock.codes.get(code)?.claimed ? 'claiming' : 'live', amount: String(wall.amount), source: 'campaign', from: null, label: '', expires: Date.now() + 86400000, player: null, drop: 'players' });
    }
    if (p === '/radio/gift/claim' && wall.held.has(JSON.parse(req.postData() || '{}').code)) {
      const body = JSON.parse(req.postData());
      mock.claims.push(body); mock.claimedBy.set(body.wallet, { root: body.binding?.root ?? null, slot: body.binding?.slot ?? 0 });
      mock.codes.get(body.code).claimed = true; wall.starters.add(body.wallet);
      wall.spots[wall.held.get(body.code) - 1] = wall.tier.letter;
      // The plays "land" at once here; on the live site this takes about a minute.
      mock.balance += wall.amount; mock.mined = true;
      record({ kind: 'claim', wallet: body.wallet });
      return json(route, { txid: mock.txid, amount: String(wall.amount), already: false });
    }
    if (p === '/radio/gift/for' && wall.starters.has(url.searchParams.get('wallet')))
      return json(route, { gift: { returnTo: mock.treasury, from: null, source: 'campaign', amount: String(wall.amount), txid: mock.txid, label: '', state: 'sent', player: null, drop: 'players' } });
    if (studio) {
      const q = (k) => url.searchParams.get(k);
      const makeRelease = (c, t, sold = 0, b = {}) => {
        const name = ['First', 'Second', 'Third'][c.editionNo - 1] + ' Edition', fmt = c.format === 'cd' ? 'CD' : 'Vinyl';
        const all = [...studio.own, ...studio.other];
        return { id: [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, '0')).join(''), title: c.title, subtitle: `${name} \u00b7 ${fmt}`,
          tracks: c.tracks.map((id) => all.find((s) => s.id === id) ?? { id, title: '#' + id, artist: '' }), cover: c.cover, paidOnly: true, artist: c.artist, createdAt: Date.now(), added: sold, price: t.price, sold,
          edition: { content: c, contentHash: [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, '0')).join(''), contentSignature: b.signature ?? '', name, label: `${c.title} \u00b7 ${name} \u00b7 ${fmt}`,
            terms: { price: t.price, status: t.status, endedReason: null, inShop: !!t.inShop, termsIssued: t.issued ?? Date.now(), termsSignature: b.termsSignature ?? '', ...(t.plays ? { plays: t.plays, playsApprox: Math.floor(Number(t.plays) / 350) } : {}) },
            sold, reserved: 0, remaining: c.size - sold, soldOut: false, ...(c.humanMade ? { human: { how: 'pressed' } } : {}) } };
      };
      if (p === '/radio/listener') {
        const body = req.method() === 'POST' ? JSON.parse(req.postData() || '{}') : null;
        const listener = q('listener') ?? Object.values(body?.request ?? {}).find((v) => typeof v === 'string' && /^SP[0-9A-Z]{30,}$/.test(v));
        if (listener && listener !== studio.otherWallet) studio.player ??= listener;
        return json(route, { view: { listener, linked: null, members: studio.other.length ? [{ wallet: studio.otherWallet, joinedAt: Date.now() - 20 * 86400000 }] : [], hiddenCount: 0, primary: null, previous: null, nextPrimaryAt: null, own: !!body } });
      }
      if (p === '/radio/release/songs') return json(route, { songs: q('wallet') === studio.otherWallet ? studio.other : studio.own, more: false });
      if (p === '/radio/release/images') return json(route, { images: q('wallet') === studio.otherWallet ? studio.images : [], more: false });
      if (p === '/radio/release/by') {
        // Releases the artist made before the clip starts (`artist.released`), made theirs the first time they are asked for.
        for (const r of artist.released ?? []) if (!r.done) { r.done = true; studio.releases.push(makeRelease({ artist: q('artist'), title: r.title, format: r.format ?? 'vinyl', tracks: r.tracks, cover: r.cover, size: r.size ?? 50, explicit: [], notes: r.notes ?? {}, editionNo: 1, kind: r.kind ?? 'ep', art: [], issued: Date.now() - 60_000 }, { price: r.price ?? '500000', status: 'on-sale', inShop: true }, r.sold ?? 0)); }
        return json(route, { releases: studio.releases });
      }
      if (p === '/radio/release/edition/terms' && req.method() === 'POST') {
        const t = JSON.parse(req.postData() || '{}').request ?? {};
        const view = studio.releases.find((r) => r.edition.contentHash === t.edition) ?? studio.releases[0];
        Object.assign(view.edition.terms, { price: t.price, status: t.status, inShop: !!t.inShop, endedReason: t.status === 'ended' ? 'artist' : null });
        view.price = t.price;
        if (shop) { const at = shop.list.editions.indexOf(view); if (view.edition.terms.inShop && t.status !== 'ended') { if (at < 0) shop.list.editions.unshift(view); } else if (at >= 0) shop.list.editions.splice(at, 1); }
        record({ kind: 'terms', price: t.price, status: t.status });
        return json(route, view);
      }
      if (p === '/radio/counts') return json(route, counts);
      if (p === '/radio/release/edition/prepare' && req.method() === 'POST') {
        const d = JSON.parse(req.postData() || '{}').draft;
        const total = d.tracks.reduce((n, id) => n + (seconds.get(id) > 0 ? seconds.get(id) : 180), 0);
        const kind = total >= 1800 || d.tracks.length >= 7 ? 'album' : d.tracks.length <= 3 ? 'single' : 'ep';
        const editionNo = studio.releases.filter((r) => r.title.toLowerCase() === d.title.toLowerCase() && r.edition.content.format === d.format).length + 1;
        record({ kind: 'prepared', as: kind, songs: d.tracks.length });
        return json(route, { content: { ...d, explicit: d.explicit ?? [], notes: d.notes ?? {}, editionNo, kind, art: [] }, name: ['First', 'Second', 'Third'][editionNo - 1] + ' Edition' });
      }
      if (p === '/radio/release/edition/create' && req.method() === 'POST') {
        const b = JSON.parse(req.postData() || '{}'), c = b.content, t = b.terms;
        const view = makeRelease(c, t, 0, b);
        studio.releases.unshift(view);
        if (shop && view.edition.terms.inShop) shop.list.editions.unshift(view);
        record({ kind: 'released', title: c.title, as: c.kind });
        return json(route, view);
      }
    }
    if (shop) {
      const edition = (id) => shop.list.editions.find((e) => e.id === id);
      if (p === '/radio/release/shop') return json(route, shop.list);
      if (p === '/radio/release/config') return json(route, shop.config);
      if (p === '/radio/release/view') { const e = edition(url.searchParams.get('id')); return e ? json(route, e) : json(route, { error: 'Not found.' }, 404); }
      if (p === '/radio/release/shelf' && req.method() === 'POST') {
        const body = JSON.parse(req.postData() || '{}'), r = body.request ?? {};
        record({ kind: 'shelf', action: r.action });
        const mine = shop.shelves.get(r.player) ?? [];
        if (r.action === 'add') {
          const e = edition(r.release);
          if (!e) return json(route, { error: 'That is not an album.' }, 400);
          const order = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
          const price = BigInt(e.edition.terms.price), plays = BigInt(e.edition.terms.plays ?? '0');
          const o = { order, release: e.id, to: e.artist, amount: String(price), memo: `buy ${order}`, status: 'pending', number: e.edition.sold + 1, reservedUntil: Date.now() + 600_000,
            ...(plays > 0n && body.fund ? { split: { contract: SEND_MANY, artist: e.artist, artistAmount: String(price - plays), playsTo: body.fund.address, plays: String(plays), playsMemo: `plays ${order}`, slot: body.fund.slot } } : {}) };
          shop.orders.set(order, { o, player: r.player, root: body.fund?.root ?? r.player });
          return json(route, { albums: mine, archived: [], pay: o });
        }
        return json(route, { albums: mine, archived: [] });
      }
      if (p === '/radio/release/paid' && req.method() === 'POST') {
        const body = JSON.parse(req.postData() || '{}'), held = shop.orders.get(body.order);
        if (!held) return json(route, { error: 'Order not found.' }, 404);
        const txid = String(body.txid ?? '').replace(/^0x/, '');
        if (!chain.sent.has(txid)) return json(route, { ...held.o, status: 'pending' });
        if (held.o.status !== 'paid') {
          held.o.status = 'paid';
          const e = edition(held.o.release); e.edition.sold++; e.edition.remaining--; e.sold = e.edition.sold; e.added++; e.edition.soldOut = e.edition.remaining <= 0;
          shop.shelves.set(held.player, [...(shop.shelves.get(held.player) ?? []), { ...e, hidden: false, copy: held.o.number }]);
          mock.balance -= BigInt(held.o.amount) + 3000n;
          if (held.o.split) { shop.balances.set(held.o.split.playsTo, BigInt(held.o.split.plays)); shop.wallets.set(held.root, [...(shop.wallets.get(held.root) ?? []), { slot: held.o.split.slot, address: held.o.split.playsTo, state: 'arrived', amount: held.o.split.plays, label: '', from: null, source: 'sale', player: e }]); }
          record({ kind: 'sold', number: held.o.number });
        }
        return json(route, held.o);
      }
      if (p === '/radio/gift/shelf' && shop.wallets.has(url.searchParams.get('root'))) { const w = shop.wallets.get(url.searchParams.get('root')); return json(route, { total: w.length, next: null, shelf: w }); }
      if (p === '/radio/gift/slots' && shop.wallets.has(url.searchParams.get('root'))) return json(route, { next: shop.wallets.get(url.searchParams.get('root')).length + 1 });
      if (/^\/hiro\/mainnet\/extended\/v1\/address\/[A-Z0-9]+\/stx_inbound$/.test(p)) return json(route, { limit: 20, offset: 0, total: 0, results: [] });
      const acct = /^\/hiro\/mainnet\/v2\/accounts\/([A-Z0-9]+)$/.exec(p);
      if (acct && shop.balances.has(acct[1])) return json(route, { balance: '0x' + shop.balances.get(acct[1]).toString(16), nonce: 0 });
    }
    if (QUIET.some((re) => re.test(p))) return json(route, {}, 404);
    return route.fallback();
  });
  if (opening?.length && opening.every((id) => ids.has(id))) {
    demo.station = opening.slice();
    demo.first = opening[0];
    // With the dice at "nearly 1" the radio starts on the highest-numbered song it knows; at "0", the lowest.
    const r = opening[0] === Math.max(...opening) ? 0.999 : 0;
    await world.context.addInitScript(([origin, r]) => {
      if (window.top !== window || location.origin !== origin || !location.pathname.startsWith('/radio')) return;
      const real = Math.random; Math.random = () => r; window.__howtoDice = () => { Math.random = real; };
    }, [SITE, r]);
  }
  // The inscription wizard (xtrata.xyz/music/): its page and scripts as built from the repo, and the audio converter it
  // loads from a public CDN, served here from the same published packages (the recording browser has no internet).
  const wizkit = new URL('../../../wizkit/', import.meta.url);
  const mime = (f) => ({ js: 'text/javascript', css: 'text/css', html: 'text/html; charset=utf-8', svg: 'image/svg+xml', wasm: 'application/wasm', json: 'application/json', png: 'image/png', map: 'application/json' })[f.split('.').pop()] ?? 'application/octet-stream';
  await world.context.route((url) => url.origin === SITE && /^\/(music|wizard)\//.test(url.pathname), async (route) => {
    const p = new URL(route.request().url()).pathname, file = p.endsWith('/') ? 'index.html' : p.split('/').pop();
    for (const dir of [p.startsWith('/music/') ? 'music/' : 'wizard/', 'wizard/']) {
      const at = new URL(dir + file, wizkit);
      if (existsSync(at)) return route.fulfill({ status: 200, contentType: mime(file), body: await readFile(at) });
    }
    return route.fallback();
  });
  await world.context.route((url) => url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'unpkg.com', async (route) => {
    const m = /@ffmpeg\/(ffmpeg|core-st|core)@[\d.]+\/dist\/([\w.-]+)$/.exec(new URL(route.request().url()).pathname);
    const dir = m && { ffmpeg: 'ffmpeg-ffmpeg-0.11.6', core: 'ffmpeg-core-0.11.0', 'core-st': 'ffmpeg-core-st-0.11.1' }[m[1]];
    const at = dir && new URL(`ff/${dir}/package/dist/${m[2]}`, wizkit);
    if (!at || !existsSync(at)) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, contentType: mime(m[2]), headers: { 'access-control-allow-origin': '*', 'cross-origin-resource-policy': 'cross-origin' }, body: await readFile(at) });
  });
  const page = await world.context.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('response', (r) => { const u = new URL(r.url()); if (u.origin === SITE && r.status() === 404 && !QUIET.some((re) => re.test(u.pathname)) && !/^\/radio\/(counts|chain-likes)/.test(u.pathname) && !/call-read|\/extended\/v1\/tx\//.test(u.pathname)) demo.unknown.add(u.pathname); });
  const auth = await addAuthenticator(world.context, page, record);
  return {
    ...world, page, auth, mock, demo, wall, shop, studio, chain, events, problems,
    /** Money arrives on the player (microSTX), as a deposit from an exchange or another wallet would. */
    fund(micro) { mock.balance += BigInt(micro); record({ kind: 'funded', micro: String(micro) }); },
    /** Staging over (see `opening`): the radio has its dice back. */
    openStation() { demo.first = null; return page.evaluate(() => window.__howtoDice?.()).catch(() => {}); },
    /** Ask the page to look at the chain again, as its own timer would. */
    nudge: () => page.evaluate(() => window.dispatchEvent(new Event('xtrata:wallet-changed'))).catch(() => {})
  };
}
