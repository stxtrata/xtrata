// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { buildCatalogue, editionRelease, ESTIMATED_SECONDS, loadCatalogue, reportLength, SHOP_CONTRACT } from '../shop-catalogue';
import { HUMAN_DEFINITIONS, PAYOUT_TEXT } from '../../../src/lib/music-releases/edition';

// GET /radio/release/shop as it answered on 30 Nov 2026: the first real edition ("Test Pressing", 3 vinyl copies, free).
const LIVE = JSON.parse(readFileSync(new URL('./fixtures/shop-editions.sample.json', import.meta.url), 'utf8')).editions;
const clone = (o: any) => JSON.parse(JSON.stringify(o));

const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
const now = 1_790_000_000_000;

function database() {
  const sql = new DatabaseSync(':memory:');
  sql.exec(`CREATE TABLE radio_metadata(token_id INTEGER PRIMARY KEY, title TEXT, artist TEXT, album TEXT, cover TEXT, is_song INTEGER, status TEXT, checked_at INTEGER);
    CREATE TABLE inscription_index(contract TEXT, token_id INTEGER, mime TEXT, sealed INTEGER);`);
  return {
    sql,
    prepare(query: string) {
      let args: any[] = [];
      return {
        bind(...v: any[]) { args = v; return this; },
        async first() { return sql.prepare(query).get(...args) || null; },
        async run() { return sql.prepare(query).run(...args); },
        async all() { return { results: sql.prepare(query).all(...args) }; }
      };
    }
  };
}
const song = (db: any, id: number, title: string, artist: string, album: string | null, o: { is_song?: number; status?: string; mime?: string; sealed?: number; contract?: string } = {}) => {
  db.sql.prepare('INSERT INTO radio_metadata(token_id,title,artist,album,is_song,status) VALUES(?,?,?,?,?,?)').run(id, title, artist, album, o.is_song ?? 1, o.status ?? 'ready');
  db.sql.prepare('INSERT INTO inscription_index(contract,token_id,mime,sealed) VALUES(?,?,?,?)').run(o.contract ?? SHOP_CONTRACT, id, o.mime ?? 'text/html; charset=utf-8', o.sealed ?? 1);
};

describe('buildCatalogue', () => {
  it('groups songs that name the same album, in inscription order, and keeps the rest as singles', () => {
    const c = buildCatalogue([
      { token_id: 40, title: 'Three', artist: 'Band', album: 'Record' },
      { token_id: 10, title: 'One', artist: 'Band', album: 'Record' },
      { token_id: 25, title: 'Two', artist: 'band ', album: ' record' },
      { token_id: 30, title: 'Alone', artist: 'Solo', album: null }
    ], [], now);
    // 1–3 songs under 30 min is a single (an A-side plus B-sides), so both releases sit with the singles
    expect(c.albums).toHaveLength(0);
    const rec = c.singles.find((r) => r.title === 'Record')!;
    expect(rec).toMatchObject({ type: 'single', artist: 'Band', trust: 'chain', cover: 'i10' });
    expect(rec.id.startsWith('alb_')).toBe(true);
    expect(rec.tracks.map((t) => [t.n, t.id, t.title])).toEqual([[1, 10, 'One'], [2, 25, 'Two'], [3, 40, 'Three']]);
    expect(c.singles.map((s) => [s.type, s.title, s.tracks[0].id])).toEqual([['single', 'Record', 10], ['single', 'Alone', 30]]);
    expect(c).toMatchObject({ source: 'chain', feed_songs: 4, generated: now, lengths: { known: 0, estimated: 4 } });
  });

  it('keeps the same release id as an album grows; single, EP and album follow the shared rule', () => {
    const rows = [1, 2].map((i) => ({ token_id: i, title: 'T' + i, artist: 'A', album: 'LP' }));
    const before = buildCatalogue(rows, [], now).singles[0];
    const more = [...rows, ...[3, 4, 5, 6].map((i) => ({ token_id: i, title: 'T' + i, artist: 'A', album: 'LP' }))];
    const after = buildCatalogue(more, [], now).albums[0];
    expect(after.id).toBe(before.id);
    expect(before.type).toBe('single');
    expect(after.type).toBe('ep');
    const seven = [...more, { token_id: 7, title: 'T7', artist: 'A', album: 'LP' }];
    expect(buildCatalogue(seven, [], now).albums[0].type).toBe('album');
    expect(buildCatalogue(rows, [{ token_id: 1, seconds: 1200 }, { token_id: 2, seconds: 700 }], now).albums[0].type).toBe('album'); // 30 min or more
    expect(after.tracks).toHaveLength(6);
    // a different artist with the same album name is a different release
    expect(buildCatalogue([{ token_id: 1, title: 'x', artist: 'B', album: 'LP' }, { token_id: 2, title: 'y', artist: 'B', album: 'LP' }], [], now).singles[0].id).not.toBe(before.id);
  });

  it('uses known lengths, estimates the rest, and flags explicit songs', () => {
    const c = buildCatalogue([
      { token_id: 7, title: 'Known', artist: 'A', album: null },
      { token_id: 8, title: 'New', artist: 'A', album: null },
      { token_id: 3590, title: 'Rude', artist: 'A', album: null }
    ], [{ token_id: 7, seconds: 201.04 }], now);
    const byId = Object.fromEntries(c.singles.map((s) => [s.tracks[0].id, s.tracks[0]]));
    expect(byId[7]).toMatchObject({ seconds: 201 });
    expect(byId[7].est).toBeUndefined();
    expect(byId[8]).toMatchObject({ seconds: ESTIMATED_SECONDS, est: true });
    expect(byId[3590].explicit).toBe(true);
    expect(c.lengths).toEqual({ known: 1, estimated: 2 });
  });
});

describe('loadCatalogue', () => {
  it('only lists ready, verified, sealed HTML songs on the shop contract', async () => {
    const db = database();
    song(db, 1, 'Good', 'A', null);
    song(db, 2, 'Not a song', 'A', null, { is_song: 0 });
    song(db, 3, 'Pending', 'A', null, { status: 'pending' });
    song(db, 4, 'Raw audio', 'A', null, { mime: 'audio/webm' });
    song(db, 5, 'Unsealed', 'A', null, { sealed: 0 });
    song(db, 6, 'Other contract', 'A', null, { contract: 'SP000.other' });
    const c = await loadCatalogue({ DB: db } as any, now);
    expect(c.singles.map((s) => s.tracks[0].id)).toEqual([1]);
    expect(c.singles[0].tracks[0].est).toBe(true); // no lengths table yet
  });
});

describe('reportLength', () => {
  it('remembers the first report at once and the median of up to five visitors after that', async () => {
    const db = database(); const env = { DB: db } as any;
    song(db, 1, 'Song', 'A', null);
    expect(await reportLength(env, 1, 200, 'ip1', now)).toMatchObject({ ok: true, seconds: 200, stored: true });
    let c = await loadCatalogue(env, now);
    expect(c.singles[0].tracks[0]).toMatchObject({ seconds: 200 });
    expect(c.singles[0].tracks[0].est).toBeUndefined();
    // the same visitor again does not count twice
    expect(await reportLength(env, 1, 9000, 'ip1', now)).toMatchObject({ ok: true, seconds: 200, stored: false });
    await reportLength(env, 1, 202, 'ip2', now);
    expect(await reportLength(env, 1, 9000, 'ip3', now)).toMatchObject({ seconds: 202 }); // median of 200,202,9000
    await reportLength(env, 1, 201, 'ip4', now);
    await reportLength(env, 1, 201, 'ip5', now);
    expect(await reportLength(env, 1, 5, 'ip6', now)).toMatchObject({ ok: true, stored: false }); // five samples kept already
    c = await loadCatalogue(env, now);
    expect(c.singles[0].tracks[0].seconds).toBe(201);
  });

  it('rejects bad ids, impossible lengths and songs the radio has not verified', async () => {
    const db = database(); const env = { DB: db } as any;
    song(db, 1, 'Song', 'A', null);
    song(db, 2, 'Not a song', 'A', null, { is_song: 0 });
    expect(await reportLength(env, 0, 100, 'ip', now)).toMatchObject({ ok: false, status: 400 });
    expect(await reportLength(env, 1, 1, 'ip', now)).toMatchObject({ ok: false, status: 400 });
    expect(await reportLength(env, 1, 99999, 'ip', now)).toMatchObject({ ok: false, status: 400 });
    expect(await reportLength(env, 1, NaN, 'ip', now)).toMatchObject({ ok: false, status: 400 });
    expect(await reportLength(env, 2, 100, 'ip', now)).toMatchObject({ ok: false, status: 404 });
    expect(await reportLength(env, 99, 100, 'ip', now)).toMatchObject({ ok: false, status: 404 });
  });

  it('limits one address to 120 reports an hour', async () => {
    const db = database(); const env = { DB: db } as any;
    song(db, 1, 'Song', 'A', null);
    await reportLength(env, 1, 100, 'busy', now);
    for (let i = 0; i < 119; i++) db.sql.prepare('INSERT INTO shop_length_reports(ip_hash, at) VALUES(?, ?)').run('busy', now - 1000);
    expect(await reportLength(env, 1, 100, 'busy', now)).toMatchObject({ ok: false, status: 429 });
    expect(await reportLength(env, 1, 100, 'busy', now + 3600_001)).toMatchObject({ ok: true });
  });
});

describe('artist editions', () => {
  it('lists the live Test Pressing on its own, numbered and priced, without touching the automatic listing', async () => {
    const db = database(); const env = { DB: db } as any;
    song(db, 6344, 'Astro Blaster in the Sky', 'Xtrata Arcade', null);
    const c = await loadCatalogue(env, now, { editions: async () => clone(LIVE) });
    expect(c.singles.map((r) => r.id).every((id) => !id.startsWith('ed_'))).toBe(true);
    expect(c.editions).toHaveLength(1);
    expect(c.editions![0]).toMatchObject({
      id: 'ed_2c9463a0cb64411f', type: 'single', artist: 'Xtrata Arcade', title: 'Test Pressing', trust: 'artist', cover: 'i3648',
      tracks: [{ n: 1, id: 6344, title: 'Astro Blaster in the Sky', img: 'i6344', est: true, seconds: ESTIMATED_SECONDS }],
      edition: { release: '2c9463a0cb64411f', name: 'First Edition', label: 'Test Pressing · First Edition · Vinyl', format: 'vinyl', size: 3, price: '0',
        status: 'on-sale', sold: 0, reserved: 0, remaining: 3, soldOut: false, seller: 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8', notes: {} }
    });
  });

  it('uses learnt lengths for edition tracks', () => {
    const r = editionRelease(clone(LIVE[0]), new Map([[6344, 151.24]]))!;
    expect(r.tracks[0]).toMatchObject({ seconds: 151.2 });
    expect(r.tracks[0].est).toBeUndefined();
  });

  it('hides editions not in the shop, or ended by the artist or a moved master; keeps a sold-out one with nothing to buy', () => {
    const v = (f: (e: any) => void) => { const x = clone(LIVE[0]); f(x.edition); return editionRelease(x, new Map()); };
    expect(v((e) => { e.terms.inShop = false; })).toBeNull();
    expect(v((e) => { e.terms.status = 'ended'; e.terms.endedReason = 'artist'; })).toBeNull();
    expect(v((e) => { e.terms.status = 'ended'; e.terms.endedReason = 'master-moved'; })).toBeNull();
    expect(v((e) => { e.terms.status = 'ended'; e.terms.endedReason = 'sold-out'; e.sold = 3; e.remaining = 0; e.soldOut = true; })!.edition).toMatchObject({ status: 'ended', soldOut: true, sold: 3 });
    expect(v((e) => { e.terms.status = 'paused'; })!.edition.status).toBe('paused');
    expect(editionRelease({ ...clone(LIVE[0]), edition: undefined }, new Map())).toBeNull();
  });

  it('never invents counts: an edition with a missing count is left out rather than shown as zero', () => {
    const x = clone(LIVE[0]); delete x.edition.remaining;
    expect(editionRelease(x, new Map())).toBeNull();
  });

  it('keeps notes as plain text, and flags explicit songs', () => {
    const x = clone(LIVE[0]); x.edition.content.notes = { description: 'Made <b>live</b>', genre: 'Arcade', released: '2026-11-30' }; x.edition.content.explicit = [6344];
    const r = editionRelease(x, new Map())!;
    expect(r.edition.notes).toEqual({ description: 'Made  b live /b', genre: 'Arcade', released: '2026-11-30' });
    expect(r.tracks[0].explicit).toBe(true);
  });

  it('says "unavailable" (null), not "none", when the editions cannot be read', async () => {
    const db = database();
    const c = await loadCatalogue({ DB: db } as any, now, { editions: async () => { throw new Error('down'); } });
    expect(c.editions).toBeNull();
    expect(c.singles).toEqual([]);
  });
});

describe('edition words: human made, the shop note, paid per song, liner and song notes', () => {
  const withWords = (f: (e: any, x: any) => void) => { const x = clone(LIVE[0]); f(x.edition, x); return editionRelease(x, new Map())!; };

  it('passes "human made" pressed into the edition, with the definition the artist signed', () => {
    const r = withWords((e) => { e.human = { how: 'pressed', version: 'v1', definition: 'something else' }; });
    expect(r.edition.human).toEqual({ how: 'pressed', definition: HUMAN_DEFINITIONS.v1, at: null });
  });

  it('passes "human made" declared later, with when', () => {
    const r = withWords((e) => { e.human = { how: 'declared', version: 'v1', definition: HUMAN_DEFINITIONS.v1, at: 1796100000000, issued: 1, signature: 'ab' }; });
    expect(r.edition.human).toEqual({ how: 'declared', definition: HUMAN_DEFINITIONS.v1, at: 1796100000000 });
    expect(JSON.stringify(r.edition)).not.toContain('signature');
  });

  it('leaves out a declaration it cannot read rather than guessing', () => {
    expect(withWords((e) => { e.human = { how: 'maybe', version: 'v1' }; }).edition.human).toBeUndefined();
    expect(withWords((e) => { e.human = { how: 'pressed', version: 'v9', definition: '' }; }).edition.human).toBeUndefined();
    expect(withWords(() => {}).edition.human).toBeUndefined();
  });

  it('passes the shop note as plain text with its paragraphs, capped at 1000', () => {
    expect(withWords((e) => { e.shopNote = { text: 'Hello <b>you</b>\r\n\r\n\r\nSecond line', issued: 5, signature: 'ab' }; }).edition.shopNote).toBe('Hello  b you /b\n\nSecond line');
    expect(withWords((e) => { e.shopNote = { text: 'x'.repeat(5000), issued: 5, signature: 'ab' }; }).edition.shopNote).toHaveLength(1000);
    expect(withWords((e) => { e.shopNote = { text: '   ', issued: 5, signature: 'ab' }; }).edition.shopNote).toBeUndefined();
  });

  it('marks an edition paid per song with the signed wording; others are paid to the artist as before', () => {
    const r = withWords((e) => { e.content.payout = 'per-song'; });
    expect(r.edition).toMatchObject({ payout: 'per-song', payoutText: PAYOUT_TEXT['per-song'] });
    expect(withWords(() => {}).edition.payout).toBeUndefined();
    expect(withWords((e) => { e.content.payout = 'to-me'; }).edition.payout).toBeUndefined();
  });

  it('keeps a per-song edition on sale while a master is listed (the radio refuses the order, the shop shows no made-up pause)', () => {
    expect(withWords((e) => { e.content.payout = 'per-song'; }).edition.status).toBe('on-sale');
  });

  it('passes liner notes (paragraphs, 4000) and song notes for the edition\'s own songs, in song order', () => {
    const r = withWords((e, x) => {
      e.content.tracks = [6344, 6345]; x.tracks.push({ id: 6345, title: 'Second', artist: 'Xtrata Arcade' });
      e.content.notes = { liner: 'Recorded at home.\n\nThanks to everyone.' + 'y'.repeat(5000) };
      e.content.songNotes = [{ id: 6345, note: 'B-side' }, { id: 6344, note: 'A-side' }, { id: 999, note: 'not in it' }, { id: 6344, note: 'twice' }];
    });
    expect(r.edition.notes.liner!.startsWith('Recorded at home.\n\nThanks to everyone.')).toBe(true);
    expect(r.edition.notes.liner).toHaveLength(4000);
    expect(r.edition.songNotes).toEqual([{ id: 6344, note: 'A-side' }, { id: 6345, note: 'B-side' }]);
  });
});
