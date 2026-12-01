/**
 * The 3D record shop's live catalogue (served at /music/shop/catalogue, read by xtrata-2.0/record-shop).
 *
 * Everything the radio has verified as a song appears in the shop as soon as it is seen on chain:
 * - songs come from radio_metadata (the server's own reading of each player: title, artist, album; is_song = 1),
 *   with the radio's curated credits applied (src/lib/radio/artist-credits.mjs);
 * - songs that name the same album (same artist) form one release, tracks in inscription order; a song with no album
 *   is a single. A release keeps the same id as it grows, so crate lists and links keep working;
 * - running lengths come from shop_song_lengths, which visitors' browsers fill in the first time anyone loads a song
 *   (POST /music/shop/lengths). Until then a track carries an estimated length and `est: true`.
 *
 * Artist editions (claude/editions-design.md) are listed separately, in `editions`: numbered, limited runs that an
 * artist signed and put "in the shop" from the radio's Masters tab (functions/lib/radio-releases.ts `shopEditions`).
 * The shop shows them on their own shelves; buying happens in the radio's order flow, never here.
 *
 * Single, EP or album uses one rule for both (src/lib/music-releases/kind.ts).
 */
import { queryAll, run, type Env } from './db';
import { radioArtist, radioTitle, isExplicitSong } from '../../src/lib/radio/artist-credits.mjs';
import { kindOf } from '../../src/lib/music-releases/kind';
import { HUMAN_DEFINITIONS, PAYOUT_TEXT } from '../../src/lib/music-releases/edition';
import { shopEditions, type ReleaseView } from './radio-releases';

export const SHOP_CONTRACT = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3';
export const ESTIMATED_SECONDS = 180;
export const LENGTH_MIN = 3, LENGTH_MAX = 3 * 3600, LENGTH_SAMPLES = 5;

export type SongRow = { token_id: number; title: string | null; artist: string | null; album: string | null };
export type LengthRow = { token_id: number; seconds: number };
export type ShopTrack = { n: number; id: number; seconds: number; img: string; title: string; est?: true; explicit?: true };
export type ShopRelease = { id: string; type: 'album' | 'ep' | 'single'; artist: string; title: string; trust: 'chain' | 'artist'; minutes: number; cover: string; flags: string[]; tracks: ShopTrack[] };
/** What the shop shows about an artist edition. Copies and numbers are the radio's; the shop only displays them. */
export type ShopEditionInfo = {
  release: string; name: string; label: string; format: 'cd' | 'vinyl'; editionNo: number; size: number;
  price: string; status: 'on-sale' | 'paused' | 'ended'; endedReason: 'artist' | 'sold-out' | 'master-moved' | null;
  sold: number; reserved: number; remaining: number; soldOut: boolean;
  seller: string; notes: { description?: string; credits?: string; genre?: string; released?: string; liner?: string };
  contentHash: string; issued: number;
  /** The artist declared the music human made: printed into the edition (`pressed`), or later, once (`declared`, `at`). */
  human?: { how: 'pressed' | 'declared'; definition: string; at: number | null };
  /** The artist's changeable note beside the work (signed again each time it changes). Read fresh; never baked in. */
  shopNote?: string;
  /** Paid per song (claude/listener-umbrella-plan.md, stage 4a), with the signed wording. Absent: paid to the artist. */
  payout?: 'per-song'; payoutText?: string;
  /** Printed into the edition: a note per song, in song order (edition songs only). */
  songNotes?: { id: number; note: string }[];
};
export type ShopEditionRelease = ShopRelease & { edition: ShopEditionInfo };
export type ShopCatalogue = {
  albums: ShopRelease[]; singles: ShopRelease[]; images: Record<string, never>; feed_songs: number; source: 'chain'; generated: number; lengths: { known: number; estimated: number };
  /** null: the editions could not be read just now (the shop says "unavailable", never "none"). */
  editions: ShopEditionRelease[] | null;
};

const clean = (s: string | null | undefined) => String(s ?? '').replace(/\s+/g, ' ').trim();
const fold = (s: string) => s.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
/** Short stable id from text (FNV-1a, 48 bits as hex). */
export function stableId(text: string) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < text.length; i++) { const c = text.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ (c + i), 2246822519) >>> 0; }
  return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).slice(0, 12);
}

/** Pure: songs + known lengths → the shop's catalogue. */
export function buildCatalogue(songs: SongRow[], lengths: LengthRow[], now = Date.now()): ShopCatalogue {
  const len = new Map(lengths.map((l) => [Number(l.token_id), Number(l.seconds)]));
  const groups = new Map<string, { album: string; artist: string; songs: { id: number; title: string; artist: string }[] }>();
  const sorted = [...songs].sort((a, b) => Number(a.token_id) - Number(b.token_id));
  for (const r of sorted) {
    const id = Number(r.token_id);
    if (!Number.isSafeInteger(id) || id < 1) continue;
    const artist = clean(radioArtist(id, clean(r.artist))) || 'Unknown artist';
    const title = clean(radioTitle(id, clean(r.title))) || `Inscription #${id}`;
    const album = clean(r.album);
    const key = album ? 'a|' + fold(artist) + '|' + fold(album) : 's|' + id;
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { album, artist, songs: [] }));
    g.songs.push({ id, title, artist });
  }
  const albums: ShopRelease[] = [], singles: ShopRelease[] = [];
  let known = 0, estimated = 0;
  for (const [key, g] of groups) {
    const tracks: ShopTrack[] = g.songs.map((s, i) => {
      const seconds = len.get(s.id);
      const t: ShopTrack = { n: i + 1, id: s.id, seconds: seconds && seconds > 0 ? Math.round(seconds * 10) / 10 : ESTIMATED_SECONDS, img: 'i' + s.id, title: s.title };
      if (!(seconds && seconds > 0)) { t.est = true; estimated++; } else known++;
      if (isExplicitSong(s.id)) t.explicit = true;
      return t;
    });
    const n = tracks.length, type = kindOf(tracks.map((t) => (t.est ? null : t.seconds)));
    const rel: ShopRelease = {
      // the id depends only on artist + album (or the song for a single), so a release keeps its id as songs are added
      id: (key.startsWith('a|') ? 'alb_' : 'sgl_') + stableId(key),
      type, artist: g.artist, title: n === 1 && !g.album ? tracks[0].title : (g.album || tracks[0].title), trust: 'chain',
      minutes: Math.round(tracks.reduce((a, t) => a + t.seconds, 0) / 6) / 10, cover: tracks[0].img, flags: [], tracks
    };
    (type === 'single' ? singles : albums).push(rel);
  }
  return { albums, singles, images: {}, feed_songs: sorted.length, source: 'chain', generated: now, lengths: { known, estimated }, editions: [] };
}

const count = (v: unknown) => (Number.isSafeInteger(Number(v)) && Number(v) >= 0 ? Number(v) : null);
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max) : '');
/** Like `text`, but keeps line breaks (at most one blank line in a row): liner notes and the shop note have paragraphs. */
const longText = (v: unknown, max: number) => (typeof v === 'string'
  ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f<>]/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max) : '');
const isVersion = (v: unknown): v is keyof typeof HUMAN_DEFINITIONS => typeof v === 'string' && Object.prototype.hasOwnProperty.call(HUMAN_DEFINITIONS, v);

/** The artist's human-made declaration, as the shop shows it. The words come from the definition the artist signed. */
function humanOf(h: unknown): ShopEditionInfo['human'] | undefined {
  const x = h as { how?: unknown; version?: unknown; definition?: unknown; at?: unknown } | undefined;
  if (!x || (x.how !== 'pressed' && x.how !== 'declared')) return undefined;
  const definition = isVersion(x.version) ? HUMAN_DEFINITIONS[x.version] : text(x.definition, 600);
  if (!definition) return undefined;
  const at = Number(x.at);
  return { how: x.how, definition, at: x.how === 'declared' && Number.isSafeInteger(at) && at > 0 ? at : null };
}

/**
 * One artist edition, as the shop lists it, or null when it must not appear: not in the shop, or ended by the artist or
 * because a master moved on. An edition that ended because it sold out stays, as a sold-out record with nothing to buy.
 */
export function editionRelease(v: ReleaseView, len: Map<number, number>): ShopEditionRelease | null {
  const e = v?.edition;
  if (!e || !e.content || !e.terms || e.terms.inShop !== true) return null;
  if (e.terms.status === 'ended' && e.terms.endedReason !== 'sold-out') return null;
  const c = e.content, ids = Array.isArray(c.tracks) ? c.tracks.map(Number).filter((n) => Number.isSafeInteger(n) && n > 0) : [];
  const size = count(c.size), sold = count(e.sold), reserved = count(e.reserved), remaining = count(e.remaining);
  if (!/^[0-9a-f]{16}$/.test(String(v.id)) || !ids.length || !size || sold === null || reserved === null || remaining === null) return null;
  if (c.format !== 'cd' && c.format !== 'vinyl') return null;
  const info = new Map((v.tracks ?? []).map((t) => [Number(t.id), t]));
  const explicit = new Set((c.explicit ?? []).map(Number));
  const tracks: ShopTrack[] = ids.map((id, i) => {
    const known = len.get(id), t = info.get(id);
    const out: ShopTrack = { n: i + 1, id, seconds: known && known > 0 ? Math.round(known * 10) / 10 : ESTIMATED_SECONDS, img: 'i' + id, title: clean(t?.title) || `Inscription #${id}` };
    if (!(known && known > 0)) out.est = true;
    if (explicit.has(id) || isExplicitSong(id)) out.explicit = true;
    return out;
  });
  const artist = clean(info.get(ids[0])?.artist) || clean(c.artist).slice(0, 10) + '…';
  const kind = c.kind === 'single' || c.kind === 'ep' || c.kind === 'album' ? c.kind : kindOf(tracks.map((t) => (t.est ? null : t.seconds)));
  const cover = Number(c.cover);
  const notes: ShopEditionInfo['notes'] = {};
  for (const [k, max] of [['description', 1000], ['credits', 1000], ['genre', 40], ['released', 10]] as const) { const t = text(c.notes?.[k], max); if (t) notes[k] = t; }
  const liner = longText(c.notes?.liner, 4000);
  if (liner) notes.liner = liner;
  const inEdition = new Set(ids), songNotes: { id: number; note: string }[] = [];
  for (const sn of Array.isArray(c.songNotes) ? c.songNotes : []) {
    const id = Number(sn?.id), note = longText(sn?.note, 500);
    if (inEdition.has(id) && note && !songNotes.some((x) => x.id === id)) songNotes.push({ id, note });
  }
  songNotes.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
  const human = humanOf(e.human), shopNote = longText(e.shopNote?.text, 1000), perSong = c.payout === 'per-song';
  return {
    id: 'ed_' + v.id, type: kind, artist, title: clean(c.title) || clean(v.title) || 'Untitled', trust: 'artist',
    minutes: Math.round(tracks.reduce((a, t) => a + t.seconds, 0) / 6) / 10,
    cover: Number.isSafeInteger(cover) && cover > 0 ? 'i' + cover : tracks[0].img, flags: [], tracks,
    edition: {
      release: v.id, name: clean(e.name) || 'Edition', label: clean(e.label), format: c.format, editionNo: count(c.editionNo) || 1, size,
      price: /^\d{1,15}$/.test(String(e.terms.price)) ? String(e.terms.price) : '0', status: e.terms.status, endedReason: e.terms.endedReason ?? null,
      sold, reserved, remaining, soldOut: e.soldOut === true || remaining === 0,
      seller: clean(c.artist || v.artist), notes, contentHash: clean(e.contentHash), issued: Number(c.issued) || 0,
      ...(human ? { human } : {}), ...(shopNote ? { shopNote } : {}),
      ...(perSong ? { payout: 'per-song' as const, payoutText: PAYOUT_TEXT['per-song'] } : {}),
      ...(songNotes.length ? { songNotes } : {})
    }
  };
}

export async function ensureLengthTables(env: Env) {
  await run(env, `CREATE TABLE IF NOT EXISTS shop_song_lengths(
    token_id INTEGER PRIMARY KEY, seconds REAL NOT NULL, samples TEXT NOT NULL, updated_at INTEGER NOT NULL)`);
  await run(env, 'CREATE TABLE IF NOT EXISTS shop_length_reports(ip_hash TEXT NOT NULL, at INTEGER NOT NULL)');
  await run(env, 'CREATE INDEX IF NOT EXISTS shop_length_reports_ip ON shop_length_reports(ip_hash, at)');
}

/** Read every verified song on the shop's contract (HTML players: what the shop can stream) and every known length. */
export async function loadCatalogue(env: Env, now = Date.now(), deps: { editions?: (env: Env) => Promise<ReleaseView[]> } = {}) {
  const songs = await queryAll(env, `SELECT m.token_id, m.title, m.artist, m.album FROM radio_metadata m
    JOIN inscription_index i ON i.token_id = m.token_id AND i.contract = ?
    WHERE m.status = 'ready' AND m.is_song = 1 AND i.sealed = 1 AND i.mime LIKE 'text/html%'`, [SHOP_CONTRACT]);
  let lengths: LengthRow[] = [];
  try { lengths = ((await queryAll(env, 'SELECT token_id, seconds FROM shop_song_lengths', [])).results ?? []) as LengthRow[]; }
  catch { /* table not created yet: every length is estimated */ }
  const cat = buildCatalogue((songs.results ?? []) as SongRow[], lengths, now);
  const len = new Map(lengths.map((l) => [Number(l.token_id), Number(l.seconds)]));
  try {
    const list = await (deps.editions ?? ((e: Env) => shopEditions(e as never)))(env);
    cat.editions = list.map((v) => editionRelease(v, len)).filter((r): r is ShopEditionRelease => !!r);
  } catch { cat.editions = null; } // the shop then says the artist editions are unavailable right now
  return cat;
}

const median = (v: number[]) => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

/**
 * Remember a song's running length, reported by a visitor's browser the first time it loads the song.
 * Only songs the radio has verified are accepted. The first report is used at once; up to five reports from different
 * visitors are kept and the median is used, so one wrong or mischievous report cannot stick. At most 120 reports an
 * hour from one address.
 */
export async function reportLength(env: Env, id: number, seconds: number, who: string, now = Date.now()) {
  if (!Number.isSafeInteger(id) || id < 1) return { ok: false as const, status: 400, error: 'Invalid song id' };
  if (!Number.isFinite(seconds) || seconds < LENGTH_MIN || seconds > LENGTH_MAX) return { ok: false as const, status: 400, error: 'Invalid length' };
  const song = await queryAll(env, "SELECT token_id FROM radio_metadata WHERE token_id = ? AND status = 'ready' AND is_song = 1", [id]);
  if (!song.results?.length) return { ok: false as const, status: 404, error: 'Not a known song' };
  await ensureLengthTables(env);
  const recent = await queryAll(env, 'SELECT COUNT(*) AS n FROM shop_length_reports WHERE ip_hash = ? AND at > ?', [who, now - 3600_000]);
  if (Number((recent.results?.[0] as { n?: number })?.n ?? 0) >= 120) return { ok: false as const, status: 429, error: 'Too many reports' };
  await run(env, 'INSERT INTO shop_length_reports(ip_hash, at) VALUES(?, ?)', [who, now]);
  if (Math.random() < 0.02) await run(env, 'DELETE FROM shop_length_reports WHERE at < ?', [now - 86_400_000]);
  const value = Math.round(seconds * 10) / 10;
  const row = ((await queryAll(env, 'SELECT seconds, samples FROM shop_song_lengths WHERE token_id = ?', [id])).results ?? [])[0] as { seconds: number; samples: string } | undefined;
  let samples: [number, string][] = [];
  try { samples = row ? JSON.parse(row.samples) : []; } catch { samples = []; }
  if (samples.length >= LENGTH_SAMPLES || samples.some(([, h]) => h === who)) return { ok: true as const, seconds: row ? Number(row.seconds) : value, stored: false };
  samples.push([value, who]);
  const next = median(samples.map(([s]) => s));
  await run(env, `INSERT INTO shop_song_lengths(token_id, seconds, samples, updated_at) VALUES(?, ?, ?, ?)
    ON CONFLICT(token_id) DO UPDATE SET seconds = excluded.seconds, samples = excluded.samples, updated_at = excluded.updated_at`, [id, next, JSON.stringify(samples), now]);
  return { ok: true as const, seconds: next, stored: true };
}
