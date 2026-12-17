// @vitest-environment node
import {describe, it, expect} from 'vitest';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {CAMPAIGNS, fillPlayTimes, handleTopPlays, readTopPlays, type Campaign} from '../../lib/campaign-top-plays';
import {LIKES_CONTRACT, parseLikeEvent, refreshLikes, fillLikeTimes} from '../../lib/campaign-likes';
const {DatabaseSync} = createRequire(import.meta.url)('node:sqlite');

function database({links = false} = {}) {
  const sql = new DatabaseSync(':memory:');
  sql.exec(readFileSync('functions/migrations/022_music_paid_plays.sql', 'utf8'));
  sql.exec(readFileSync('functions/migrations/013_radio_metadata_likes.sql', 'utf8'));
  sql.exec("ALTER TABLE radio_metadata ADD COLUMN cover TEXT NOT NULL DEFAULT ''");
  if (links) sql.exec('CREATE TABLE radio_listening_wallets(listening TEXT PRIMARY KEY, main TEXT)');
  const statement = (query: string) => {
    let args: any[] = [];
    const s: any = {
      bind(...values: any[]) { args = values; return s; },
      async first() { return sql.prepare(query).get(...args) ?? null; },
      async all() { return {results: sql.prepare(query).all(...args)}; },
      async run() { sql.prepare(query).run(...args); return {}; }
    };
    return s;
  };
  return {sql, prepare: statement, async batch(list: any[]) { for (const s of list) await s.run(); return []; }};
}

const DAY = 86_400_000;
const START = Date.UTC(2026, 11, 3);
const NOW = Date.UTC(2026, 11, 16, 4);
let pos = 0;
function play(db: any, song: number, payer: string, at: number, recipient = 'SPHOLDER' + song, core = 3) {
  pos += 1;
  db.sql.prepare('INSERT INTO music_paid_plays(txid, pos, payer, recipient, core, song_id, block_time) VALUES(?,?,?,?,?,?,?)')
    .run('0x' + pos.toString(16).padStart(64, '0'), pos, payer, recipient, core, song, at);
}
function ready(db: any, checkedAt = NOW) {
  for (const [k, v] of [['cursor', pos], ['total', pos], ['checked_at', checkedAt], ['last_status', 0]] as const)
    db.sql.prepare('INSERT OR REPLACE INTO music_stats_state(key, value) VALUES(?, ?)').run(k, v);
  // Likes copied and fresh, so no test reaches Hiro for them unless it means to.
  db.sql.exec('CREATE TABLE IF NOT EXISTS campaign_like_state(key TEXT PRIMARY KEY, value INTEGER NOT NULL)');
  for (const [k, v] of [['complete', 1], ['checked_at', checkedAt]] as const)
    db.sql.prepare('INSERT OR REPLACE INTO campaign_like_state(key, value) VALUES(?, ?)').run(k, v);
}
// Open window, no entry limit: the generic tests below. The real zeroauth settings have their own test.
const campaign = (over: Partial<Campaign> = {}): Campaign => ({...CAMPAIGNS.zeroauth, to: null, firstSong: null, entries: null, ...over});
const noNetwork = (async () => { throw Error('no network in tests'); }) as unknown as typeof fetch;

describe('campaign top plays', () => {
  it('ranks songs by plays inside the window, with listeners, holder and details', async () => {
    const db = database();
    play(db, 10, 'SPA', START - DAY);            // before the campaign: not counted
    play(db, 10, 'SPA', START + DAY);
    play(db, 10, 'SPA', START + 2 * DAY);
    play(db, 10, 'SPB', START + 3 * DAY, 'SPNEWHOLDER');
    play(db, 20, 'SPA', START + DAY);
    play(db, 20, 'SPC', START + 2 * DAY);
    play(db, 30, 'SPD', START + DAY, 'SPX', 2); // older core: not a current song
    db.sql.prepare("INSERT INTO radio_metadata(token_id, title, artist, checked_at, status, cover) VALUES(10, 'Night Drive', 'Lost Element', 1, 'ok', 'x')").run();
    ready(db);
    const result = await readTopPlays({DB: db}, campaign(), NOW);
    expect(result.totals).toEqual({songs: 2, plays: 5, listeners: 3, likes: 0});
    expect(result.songs.map(s => [s.rank, s.id, s.plays, s.listeners])).toEqual([[1, 10, 3, 2], [2, 20, 2, 2]]);
    expect(result.songs[0]).toMatchObject({
      title: 'Night Drive', artist: 'Lost Element', holder: 'SPNEWHOLDER',
      url: 'https://xtrata.xyz/inscription/10', artwork: 'https://xtrata.xyz/radio/artwork?id=10',
      lastPlayAt: new Date(START + 3 * DAY).toISOString()
    });
    expect(result.songs[1]).toMatchObject({title: null, artist: null, artwork: null});
    expect(result).toMatchObject({complete: true, entry: {firstSong: null, songs: null}, window: {from: '2026-12-03T00:00:00.000Z', to: null}});
  });

  it('respects the end of the window and the entry list', async () => {
    const db = database();
    play(db, 10, 'SPA', START + DAY);
    play(db, 10, 'SPB', START + 10 * DAY);
    play(db, 20, 'SPA', START + DAY);
    play(db, 30, 'SPA', START + DAY);
    ready(db);
    const ended = await readTopPlays({DB: db}, campaign({to: START + 5 * DAY}), NOW);
    expect(ended.songs.map(s => [s.id, s.plays])).toEqual([[10, 1], [20, 1], [30, 1]]);
    const entered = await readTopPlays({DB: db}, campaign({entries: [10, 30]}), NOW);
    expect(entered.songs.map(s => [s.id, s.plays])).toEqual([[10, 2], [30, 1]]);
    expect(entered.totals.plays).toBe(3);
    expect(entered.entry).toMatchObject({firstSong: null, songs: [10, 30]});
    const newOnly = await readTopPlays({DB: db}, campaign({firstSong: 20}), NOW);
    expect(newOnly.songs.map(s => s.id)).toEqual([20, 30]);
    const newOrPicked = await readTopPlays({DB: db}, campaign({firstSong: 30, entries: [10]}), NOW);
    expect(newOrPicked.songs.map(s => s.id)).toEqual([10, 30]);
    const none = await readTopPlays({DB: db}, campaign({entries: []}), NOW);
    expect(none.songs).toEqual([]);
  });

  it('counts a listening wallet as the main wallet it is linked to', async () => {
    const db = database({links: true});
    db.sql.prepare("INSERT INTO radio_listening_wallets(listening, main) VALUES('SPPLAYER1', 'SPMAIN'), ('SPPLAYER2', 'SPMAIN')").run();
    play(db, 10, 'SPPLAYER1', START + DAY);
    play(db, 10, 'SPPLAYER2', START + DAY);
    play(db, 10, 'SPOTHER', START + DAY);
    ready(db);
    const result = await readTopPlays({DB: db}, campaign(), NOW);
    expect(result.songs[0]).toMatchObject({plays: 3, listeners: 2});
  });

  it('zeroauth: new songs from #6351, plays from 3 Dec 00:00 to 22 Dec 23:59 UTC', async () => {
    const db = database();
    play(db, 6350, 'SPA', START + DAY);                               // inscribed before the start: not entered
    play(db, 6351, 'SPA', START - 1);                                 // played before the window
    play(db, 6351, 'SPA', START);                                     // first counted moment
    play(db, 6351, 'SPB', Date.UTC(2026, 11, 22, 23, 59, 59));        // last minute counts
    play(db, 6351, 'SPC', Date.UTC(2026, 11, 23));                    // after the close
    play(db, 6366, 'SPA', Date.UTC(2026, 11, 14));
    ready(db);
    const result = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(result.songs.map(s => [s.id, s.plays, s.listeners])).toEqual([[6351, 2, 2], [6366, 1, 1]]);
    expect(result.window).toEqual({from: '2026-12-03T00:00:00.000Z', to: '2026-12-23T00:00:00.000Z'});
    expect(result.entry).toEqual({firstSong: 6351, songs: null, excludedArtists: ['Xtrata Arcade'], excludedSongs: [6356]});
  });

  it('serves public, CORS-open JSON and rejects bad requests', async () => {
    const db = database();
    play(db, 6400, 'SPA', START + DAY);
    play(db, 6401, 'SPB', START + DAY);
    ready(db);
    const get = (path: string, method = 'GET') =>
      handleTopPlays(new Request('https://xtrata.xyz' + path, {method}), {DB: db}, path.split('/')[3], {transport: noNetwork, now: NOW});
    const ok = await get('/api/campaigns/zeroauth/top-plays');
    expect(ok.status).toBe(200);
    expect(ok.headers.get('access-control-allow-origin')).toBe('*');
    expect(ok.headers.get('cache-control')).toBe('public, max-age=30');
    expect((await ok.json()).songs[0]).toMatchObject({id: 6400, plays: 1});
    expect((await get('/api/campaigns/zeroauth/top-plays', 'OPTIONS')).status).toBe(204);
    expect((await get('/api/campaigns/zeroauth/top-plays', 'POST')).status).toBe(405);
    expect((await get('/api/campaigns/nope/top-plays')).status).toBe(404);
    expect((await get('/api/campaigns/constructor/top-plays')).status).toBe(404);
    expect((await get('/api/campaigns/zeroauth/top-plays?limit=0')).status).toBe(400);
    const limited = await (await get('/api/campaigns/zeroauth/top-plays?limit=1')).json();
    expect(limited.songs).toHaveLength(1);
    const missing = await handleTopPlays(new Request('https://xtrata.xyz/x'), {}, 'zeroauth', {transport: noNetwork, now: NOW});
    expect(missing.status).toBe(503);
  });

  it('says complete: false while the index is still catching up', async () => {
    const db = database();
    play(db, 10, 'SPA', START + DAY);
    ready(db);
    db.sql.prepare("UPDATE music_stats_state SET value = 99 WHERE key = 'total'").run();
    const result = await readTopPlays({DB: db}, campaign(), NOW);
    expect(result.complete).toBe(false);
    expect(result.songs).toHaveLength(1);
  });
});

describe('campaign play times', () => {
  const tx = (n: number) => '0x' + n.toString(16).padStart(64, '0');
  function untimed(db: any, song: number, payer: string) {
    pos += 1;
    db.sql.prepare('INSERT INTO music_paid_plays(txid, pos, payer, recipient, core, song_id, block_time) VALUES(?,?,?,?,?,?,NULL)')
      .run(tx(pos), pos, payer, 'SPHOLDER', 3, song);
    return tx(pos);
  }
  const hiro = (times: Record<string, number | null>) => {
    const asked: string[] = [];
    const transport = (async (url: string) => {
      const txid = String(url).split('/').pop()!;
      asked.push(txid);
      const seconds = times[txid];
      if (seconds === undefined) return new Response('{}', {status: 404});
      return new Response(JSON.stringify({tx_id: txid, tx_status: seconds === null ? 'abort_by_response' : 'success', block_time: seconds}));
    }) as unknown as typeof fetch;
    return {transport, asked};
  };

  it('looks up missing play times for entered songs only, then counts them inside the window', async () => {
    const db = database();
    const inside = untimed(db, 6360, 'SPA');
    const late = untimed(db, 6360, 'SPB');
    const old = untimed(db, 315, 'SPC');                 // not entered: never looked up
    ready(db);
    const before = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(before.songs).toEqual([]);
    expect(before.complete).toBe(false);                 // times still missing
    const {transport, asked} = hiro({[inside]: Date.UTC(2026, 11, 11) / 1000, [late]: Date.UTC(2026, 11, 24) / 1000});
    expect(await fillPlayTimes({DB: db}, CAMPAIGNS.zeroauth, transport)).toEqual({asked: 2, filled: 2});
    expect(asked.sort()).toEqual([inside, late].sort());
    expect(asked).not.toContain(old);
    const after = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(after.songs.map(s => [s.id, s.plays])).toEqual([[6360, 1]]);
    expect(after.songs[0].lastPlayAt).toBe('2026-12-11T00:00:00.000Z');
    expect(after.complete).toBe(true);
  });

  it('caps lookups per request and leaves failed ones for later', async () => {
    const db = database();
    const ids = Array.from({length: 14}, () => untimed(db, 6400, 'SPA'));
    ready(db);
    const times = Object.fromEntries(ids.map(id => [id, Date.UTC(2026, 11, 10) / 1000])) as Record<string, number | null>;
    times[ids[13]] = null;                               // a failed transaction is never given a time
    const first = hiro(times);
    expect(await fillPlayTimes({DB: db}, CAMPAIGNS.zeroauth, first.transport)).toEqual({asked: 10, filled: 9});
    expect(first.asked).toHaveLength(10);
    const second = hiro(times);
    expect((await fillPlayTimes({DB: db}, CAMPAIGNS.zeroauth, second.transport)).filled).toBe(4);
    const result = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(result.songs[0].plays).toBe(13);
  });

  it('the endpoint fills times before answering', async () => {
    const db = database();
    const id = untimed(db, 6370, 'SPA');
    ready(db);
    const {transport} = hiro({[id]: Date.UTC(2026, 11, 12) / 1000});
    const response = await handleTopPlays(new Request('https://xtrata.xyz/api/campaigns/zeroauth/top-plays'), {DB: db}, 'zeroauth', {transport, now: NOW});
    expect((await response.json()).songs[0]).toMatchObject({id: 6370, plays: 1});
  });
});

describe('campaign likes', () => {
  const likeTx = (n: number) => '0x' + (1_000_000 + n).toString(16).padStart(64, '0');
  // A like-contract log event as Hiro serves it. n numbers the event (oldest = 1).
  const likeEvent = (n: number, song: number, listener: string, liked: boolean, total: number) => ({
    event_index: 0, event_type: 'smart_contract_log', tx_id: likeTx(n),
    contract_log: {contract_id: LIKES_CONTRACT, topic: 'print', value: {
      repr: `(tuple (event "radio-like") (id u${song}) (liked ${liked}) (listener '${listener}) (total u${total}) (version u1))`
    }}
  });
  // Serves the log newest first, like Hiro's v2 logs endpoint, and tx lookups by txid.
  function chain(log: any[], times: Record<string, number> = {}) {
    const asked: string[] = [];
    const transport = (async (url: string) => {
      const u = new URL(String(url));
      asked.push(u.pathname);
      if (u.pathname.includes('/logs')) {
        const offset = Number(u.searchParams.get('offset')), limit = Number(u.searchParams.get('limit'));
        const newest = [...log].reverse();
        return new Response(JSON.stringify({total: log.length, results: newest.slice(offset, offset + limit)}));
      }
      const txid = u.pathname.split('/').pop()!;
      if (!(txid in times)) return new Response('{}', {status: 404});
      return new Response(JSON.stringify({tx_id: txid, tx_status: 'success', block_time: times[txid] / 1000}));
    }) as unknown as typeof fetch;
    return {transport, asked};
  }
  const fresh = (db: any) => db.sql.prepare("UPDATE campaign_like_state SET value = 0 WHERE key = 'checked_at'").run();

  it('parses like events and rejects other contracts', () => {
    const e = likeEvent(1, 6365, 'SP2GSYJD8NKHY39Q91SM7D8ZCD2B29BPPWZE6Y7XX', true, 1);
    expect(parseLikeEvent(e)).toEqual({txid: likeTx(1), eventIndex: 0, id: 6365, listener: 'SP2GSYJD8NKHY39Q91SM7D8ZCD2B29BPPWZE6Y7XX', liked: true, total: 1});
    expect(parseLikeEvent({...e, contract_log: {...e.contract_log, contract_id: 'SPX.other'}})).toBeNull();
  });

  it('ranks by likes with plays alongside, lists liked songs with no plays, and follows unlikes', async () => {
    const db = database();
    play(db, 6400, 'SPA', START + DAY);
    play(db, 6400, 'SPB', START + DAY);
    play(db, 6400, 'SPC', START + DAY);
    play(db, 6401, 'SPA', START + DAY);
    ready(db);
    const log = [
      likeEvent(1, 6401, 'SPA', true, 1), likeEvent(2, 6401, 'SPB', true, 2), likeEvent(3, 6400, 'SPA', true, 1),
      likeEvent(4, 6402, 'SPA', true, 1), likeEvent(5, 6401, 'SPC', true, 3), likeEvent(6, 6401, 'SPB', false, 2),
      likeEvent(7, 315, 'SPA', true, 50)                      // an older song: not entered
    ];
    fresh(db);
    expect(await refreshLikes({DB: db}, chain(log).transport, NOW)).toBe(true);
    const result = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(result.songs.map(s => [s.id, s.likes, s.plays])).toEqual([[6401, 2, 1], [6400, 1, 3], [6402, 1, 0]]);
    expect(result.songs[2].holder).toBeNull();
    expect(result.totals).toMatchObject({songs: 3, likes: 4, plays: 4});
    expect(result.complete).toBe(true);
    const byPlays = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW, 200, 'plays');
    expect(byPlays.songs.map(s => s.id)).toEqual([6400, 6401, 6402]);
    expect(byPlays.sort).toBe('plays');
  });

  it('copies only new events on later refreshes and waits between them', async () => {
    const db = database();
    ready(db);
    const log = Array.from({length: 60}, (_, i) => likeEvent(i + 1, 6400 + (i % 3), 'SP' + i, true, Math.floor(i / 3) + 1));
    fresh(db);
    const first = chain(log);
    expect(await refreshLikes({DB: db}, first.transport, NOW)).toBe(true);
    expect(first.asked.length).toBe(2);
    expect(Number(db.sql.prepare('SELECT COUNT(*) AS n FROM campaign_like_events').get().n)).toBe(60);
    expect(Number(db.sql.prepare('SELECT MIN(pos) AS lo FROM campaign_like_events').get().lo)).toBe(1);
    log.push(likeEvent(61, 6400, 'SPNEW', true, 21));
    const soon = chain(log);
    await refreshLikes({DB: db}, soon.transport, NOW + 1000);
    expect(soon.asked).toEqual([]);                          // throttled
    const later = chain(log);
    await refreshLikes({DB: db}, later.transport, NOW + 60_000);
    expect(later.asked.length).toBe(1);
    expect(Number(db.sql.prepare('SELECT MAX(pos) AS hi FROM campaign_like_events').get().hi)).toBe(61);
  });

  it('a long first copy resumes from the oldest gap and leaves no holes', async () => {
    const db = database();
    ready(db);
    const log = Array.from({length: 160}, (_, i) => likeEvent(i + 1, 6400, 'SP' + i, true, i + 1));
    const count = () => Number(db.sql.prepare('SELECT COUNT(*) AS n FROM campaign_like_events').get().n);
    fresh(db);
    expect(await refreshLikes({DB: db}, chain(log).transport, NOW)).toBe(false);   // newest 50 + oldest 50
    expect(count()).toBe(100);
    // Each later call fills the oldest gap (50 more) until it meets the newest page.
    expect(await refreshLikes({DB: db}, chain(log).transport, NOW + 30_000)).toBe(false);
    expect(count()).toBe(150);
    expect(await refreshLikes({DB: db}, chain(log).transport, NOW + 60_000)).toBe(true);
    expect(count()).toBe(160);
    const positions = db.sql.prepare('SELECT pos FROM campaign_like_events ORDER BY pos').all().map((r: any) => Number(r.pos));
    expect(positions).toEqual(Array.from({length: 160}, (_, i) => i + 1));
    expect((await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW)).songs[0].likes).toBe(160);
  });

  it('a failed read is not reported as complete', async () => {
    const db = database();
    ready(db);
    fresh(db);
    const failing = (async () => new Response('busy', {status: 503})) as unknown as typeof fetch;
    expect(await refreshLikes({DB: db}, failing, NOW)).toBe(false);
    expect((await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW)).complete).toBe(false);
  });

  it('after the close, likes count only up to 22 Dec 23:59 UTC', async () => {
    const db = database();
    ready(db);
    const log = [likeEvent(1, 6400, 'SPA', true, 1), likeEvent(2, 6400, 'SPB', true, 2), likeEvent(3, 6400, 'SPC', true, 3)];
    fresh(db);
    await refreshLikes({DB: db}, chain(log).transport, NOW);
    const AFTER = Date.UTC(2026, 11, 24);
    // Before the close: all likes count, no times needed.
    expect((await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW)).songs[0].likes).toBe(3);
    // After it: untimed likes do not count yet and the result says it is not complete.
    const pending = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, AFTER);
    expect(pending.songs).toEqual([]);
    expect(pending.complete).toBe(false);
    const times = {[likeTx(1)]: Date.UTC(2026, 11, 10), [likeTx(2)]: Date.UTC(2026, 11, 22, 23, 59, 30), [likeTx(3)]: Date.UTC(2026, 11, 23, 0, 0, 5)};
    const enteredNew = {sql: '(p.song_id >= ?)', args: [6351]};
    expect(await fillLikeTimes({DB: db}, enteredNew, chain(log, times).transport)).toBe(3);
    const closed = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, AFTER);
    expect(closed.songs.map(s => [s.id, s.likes])).toEqual([[6400, 2]]);
    expect(closed.complete).toBe(true);
  });

  it('the endpoint refreshes likes and accepts sort=plays', async () => {
    const db = database();
    play(db, 6400, 'SPA', START + DAY);
    play(db, 6400, 'SPB', START + DAY);
    ready(db);
    fresh(db);
    const {transport} = chain([likeEvent(1, 6401, 'SPA', true, 1)]);
    const get = async (q = '') => (await handleTopPlays(new Request('https://xtrata.xyz/api/campaigns/zeroauth/top-plays' + q), {DB: db}, 'zeroauth', {transport, now: NOW})).json();
    expect((await get()).songs.map((s: any) => s.id)).toEqual([6401, 6400]);
    expect((await get('?sort=plays')).songs.map((s: any) => s.id)).toEqual([6400, 6401]);
    const bad = await handleTopPlays(new Request('https://xtrata.xyz/x?sort=votes'), {DB: db}, 'zeroauth', {transport, now: NOW});
    expect(bad.status).toBe(400);
  });
});

describe('campaign staff songs', () => {
  const catalogue = (db: any, id: number, title: string, artist: string) =>
    db.sql.prepare("INSERT INTO radio_metadata(token_id, title, artist, checked_at, status) VALUES(?, ?, ?, 1, 'ready')").run(id, title, artist);
  const likeEvent = (n: number, song: number) => ({
    event_index: 0, event_type: 'smart_contract_log', tx_id: '0x' + (2_000_000 + n).toString(16).padStart(64, '0'),
    contract_log: {contract_id: LIKES_CONTRACT, topic: 'print', value: {repr: `(tuple (event "radio-like") (id u${song}) (liked true) (listener 'SPL${n}) (total u1) (version u1))`}}
  });

  it('leaves out staff songs by id and by catalogue artist, for plays and likes', async () => {
    const db = database();
    catalogue(db, 6356, 'Arcade Dreams', 'Xtrata Arcade');
    catalogue(db, 6370, 'Another One', '  xtrata arcade ');      // same artist, any case or spacing
    catalogue(db, 6360, "Le train s'en va", '3ai3');
    play(db, 6356, 'SPA', START + DAY);
    play(db, 6370, 'SPA', START + DAY);
    play(db, 6360, 'SPA', START + DAY);
    play(db, 6371, 'SPA', START + DAY);                         // not catalogued yet, not staff: counted
    ready(db);
    db.sql.prepare("UPDATE campaign_like_state SET value = 0 WHERE key = 'checked_at'").run();
    const log = [likeEvent(1, 6356), likeEvent(2, 6370), likeEvent(3, 6360)];
    const transport = (async (url: string) => {
      const u = new URL(String(url));
      const offset = Number(u.searchParams.get('offset'));
      return new Response(JSON.stringify({total: log.length, results: [...log].reverse().slice(offset, offset + 50)}));
    }) as unknown as typeof fetch;
    await refreshLikes({DB: db}, transport, NOW);
    const result = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(result.songs.map(s => [s.id, s.likes, s.plays])).toEqual([[6360, 1, 1], [6371, 0, 1]]);
    expect(result.totals).toMatchObject({songs: 2, plays: 2, likes: 1});
  });

  it('the id list keeps a known staff song out before it is catalogued', async () => {
    const db = database();
    play(db, 6356, 'SPA', START + DAY);
    ready(db);
    const result = await readTopPlays({DB: db}, CAMPAIGNS.zeroauth, NOW);
    expect(result.songs).toEqual([]);
  });
});
