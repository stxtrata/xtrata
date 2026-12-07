// The World shop's catalogue from the chain: reads xtrata-music-registry-v1's event log through any public Stacks
// node, checks every event against the contract's running hash, folds the events into songs and releases, and
// returns a catalogue in exactly the shape the site's /music/shop/catalogue returns (so catalog.js normalize() and
// the rest of the shop need no change). No Xtrata server is involved.
import { callReadOnly, uintArg, sha256, toHex, plain, decode } from './clarity.js';
import { kindOf } from '../../src/lib/music-releases/kind';

const PAGE = 20, ESTIMATED = 180;
const F_HIDDEN_TRACK = 1n, F_EXPLICIT = 2n;
export const NODES = { mainnet: ['https://api.hiro.so', 'https://api.mainnet.hiro.so'], testnet: ['https://api.testnet.hiro.so'] };

// The same id rule as functions/lib/shop-catalogue.ts, so a release keeps the id it has on the old shop.
const fold = (s) => s.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
export function stableId(text) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < text.length; i++) { const c = text.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ (c + i), 2246822519) >>> 0; }
  return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).slice(0, 12);
}

/** Read the whole log and check it. Returns { count, head, events: [{n, kind, id, data}] }. Throws if anything does not match. */
export async function readLog({ nodes, contract, fetchImpl, parallel = 4 }) {
  const call = (fn, args) => callReadOnly(nodes, contract, fn, args, { fetchImpl });
  const h = plain((await call('get-head')).node);
  const count = Number(h.count), want = toHex(h.hash);
  const starts = []; for (let s = 1; s <= count; s += PAGE) starts.push(s);
  const pages = new Array(starts.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(parallel, starts.length) }, async () => {
    while (next < starts.length) { const i = next++; pages[i] = await call('get-events', [uintArg(starts[i])]); }
  }));
  let head = new Uint8Array(32); const events = [];
  for (const { node, bytes } of pages) {
    for (const item of node.v) {
      const n = Number(item.v.n.v), ev = item.v.ev;
      if (n > count) break;
      if (!ev.v || !ev.v.some) throw new Error('registry: event ' + n + ' missing');
      const raw = bytes.slice(ev.v.some.start, ev.v.some.end);
      const joined = new Uint8Array(32 + raw.length); joined.set(head); joined.set(raw, 32);
      head = await sha256(joined);
      const e = ev.v.some.v;
      events.push({ n, kind: e.kind.v, id: Number(e.id.v), data: e.data.v });
    }
  }
  if (events.length !== count) throw new Error(`registry: read ${events.length} of ${count} events`);
  if (toHex(head) !== want) throw new Error('registry: the log does not match the contract (hash check failed)');
  return { count, head: want, events };
}

/**
 * Fold events into the current songs and releases: the same rules as the contract, so replaying the log gives the
 * contract's own state. A song's `data` is what its lister said; what curators say (hidden, extra flags, the
 * "checked" verdict) is kept apart, survives a re-listing, except the verdict, which a changed listing clears.
 */
export function stateOf(events) {
  const songs = new Map(), releases = new Map();
  for (const e of events) {
    const d = e.data && e.data.length ? plain(decode(e.data, 0)) : null;
    const s = songs.get(e.id), r = releases.get(e.id);
    switch (e.kind) {
      case 'song': songs.set(e.id, { ...d, id: e.id, listed: true, hidden: s ? s.hidden : false, cflags: s ? s.cflags : 0n, checked: null }); break;
      case 'listed': case 'unlisted': if (s) s.listed = e.kind === 'listed'; break;
      case 'curate': if (s && d) { s.hidden = d.hidden; s.cflags = d.flags; } break;
      case 'checked': if (s && d) s.checked = d.ok; break;
      case 'release': releases.set(e.id, { ...d, rid: e.id, 'in-shop': false, hidden: false }); break;
      case 'release-upd': if (r && d) Object.assign(r, d); break;
      case 'shop-in': case 'shop-out': if (r) r['in-shop'] = e.kind === 'shop-in'; break;
      case 'curate-rel': if (r && d) r.hidden = d.hidden; break;
      default: break;   // curator, paused, admin and any later kind: not part of the catalogue
    }
  }
  return { songs, releases };
}
const flagsOf = (s) => BigInt(s.flags) | BigInt(s.cflags || 0n);

const track = (s, n) => {
  const sec = Number(s.seconds), t = { n, id: s.id, seconds: sec > 0 ? sec : ESTIMATED, img: 'i' + s.id, title: clean(s.title) || `Inscription #${s.id}` };
  if (!(sec > 0)) t.est = true;
  if ((flagsOf(s) & F_EXPLICIT) !== 0n) t.explicit = true;
  if (s.checked === true) t.checked = true;   // a curator's full check passed (the shop may show it; it need not)
  return t;
};
const release = (id, artist, title, tracks, trust) => {
  const type = kindOf(tracks.map((t) => (t.est ? null : t.seconds)));
  return { id, type, artist, title, trust, minutes: Math.round(tracks.reduce((a, t) => a + t.seconds, 0) / 6) / 10, cover: tracks[0].img, flags: [], tracks };
};

/** Songs and releases -> the site catalogue's shape. Signed releases in the shop come first; their songs leave the automatic grouping. */
export function catalogueOf({ songs, releases }, now = Date.now()) {
  // on the shelves: listed, not hidden by a curator, not a hidden track, and not failed by a curator's check
  const active = new Map([...songs].filter(([, s]) => s.listed !== false && !s.hidden && s.checked !== false && (flagsOf(s) & F_HIDDEN_TRACK) === 0n));
  const used = new Set(), albums = [], singles = [];
  const put = (r) => (r.type === 'single' ? singles : albums).push(r);
  for (const r of [...releases.values()].sort((a, b) => a.rid - b.rid)) {
    if (!r['in-shop'] || r.hidden) continue;
    const ids = [...new Set((r.tracks || []).map(Number))].filter((id) => active.has(id) && !used.has(id));
    if (!ids.length) continue;
    ids.forEach((id) => used.add(id));
    put(release('rel_' + r.rid, clean(r.artist) || 'Unknown artist', clean(r.title) || 'Untitled', ids.map((id, i) => track(active.get(id), i + 1)), 'artist'));
  }
  const groups = new Map();
  for (const s of [...active.values()].filter((s) => !used.has(s.id)).sort((a, b) => a.id - b.id)) {
    const artist = clean(s.artist) || 'Unknown artist', album = clean(s.album);
    const key = album ? 'a|' + fold(artist) + '|' + fold(album) : 's|' + s.id;
    if (!groups.has(key)) groups.set(key, { artist, album, songs: [] });
    groups.get(key).songs.push(s);
  }
  for (const [key, g] of groups) {
    const tracks = g.songs.map((s, i) => track(s, i + 1));
    put(release((key.startsWith('a|') ? 'alb_' : 'sgl_') + stableId(key), g.artist, tracks.length === 1 && !g.album ? tracks[0].title : (g.album || tracks[0].title), tracks, 'chain'));
  }
  const all = [...albums, ...singles].flatMap((r) => r.tracks);
  // editions are not on chain yet: `undefined` makes the shop treat the editions wall like the built-in snapshot
  return { albums, singles, images: {}, feed_songs: active.size, source: 'registry', generated: now, lengths: { known: all.filter((t) => !t.est).length, estimated: all.filter((t) => t.est).length } };
}

/** The whole path: log -> checked -> state -> catalogue. */
export async function catalogueFromChain(opts) {
  const [log, snapshot] = await Promise.all([readLog(opts), readSnapshot(opts)]);
  const cat = catalogueOf(stateOf(log.events));
  cat.registry = { contract: opts.contract, events: log.count, head: log.head, snapshot };
  return cat;
}

/**
 * The snapshot pointer, or null: { id, hash, n } = an inscription holding the first n events. The pointer is read
 * here; loading a snapshot (and proving it against get-head-at(n)) comes when the log is long enough to need it.
 */
export async function readSnapshot({ nodes, contract, fetchImpl }) {
  try {
    const p = plain((await callReadOnly(nodes, contract, 'get-snapshot', [], { fetchImpl })).node);
    return p ? { id: Number(p.id), hash: toHex(p.hash), n: Number(p.n) } : null;
  } catch (e) { return null; }
}
