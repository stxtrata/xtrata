// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { buildCatalogue, ESTIMATED_SECONDS, loadCatalogue, reportLength, SHOP_CONTRACT } from '../shop-catalogue';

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
    expect(c.albums).toHaveLength(1);
    expect(c.albums[0]).toMatchObject({ type: 'ep', title: 'Record', artist: 'Band', trust: 'chain', cover: 'i10' });
    expect(c.albums[0].tracks.map((t) => [t.n, t.id, t.title])).toEqual([[1, 10, 'One'], [2, 25, 'Two'], [3, 40, 'Three']]);
    expect(c.singles.map((s) => [s.type, s.title, s.tracks[0].id])).toEqual([['single', 'Alone', 30]]);
    expect(c).toMatchObject({ source: 'chain', feed_songs: 4, generated: now, lengths: { known: 0, estimated: 4 } });
  });

  it('keeps the same release id as an album grows, and calls six or more tracks an album', () => {
    const rows = [1, 2].map((i) => ({ token_id: i, title: 'T' + i, artist: 'A', album: 'LP' }));
    const before = buildCatalogue(rows, [], now).albums[0];
    const more = [...rows, ...[3, 4, 5, 6].map((i) => ({ token_id: i, title: 'T' + i, artist: 'A', album: 'LP' }))];
    const after = buildCatalogue(more, [], now).albums[0];
    expect(after.id).toBe(before.id);
    expect(before.type).toBe('ep');
    expect(after.type).toBe('album');
    expect(after.tracks).toHaveLength(6);
    // a different artist with the same album name is a different release
    expect(buildCatalogue([{ token_id: 1, title: 'x', artist: 'B', album: 'LP' }, { token_id: 2, title: 'y', artist: 'B', album: 'LP' }], [], now).albums[0].id).not.toBe(before.id);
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
