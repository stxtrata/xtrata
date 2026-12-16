// @vitest-environment node
import {describe, it, expect} from 'vitest';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {CAMPAIGNS, fillPlayTimes, handleTopPlays, readTopPlays, type Campaign} from '../../lib/campaign-top-plays';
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
    expect(result.totals).toEqual({songs: 2, plays: 5, listeners: 3});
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
    expect(entered.entry).toEqual({firstSong: null, songs: [10, 30]});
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
    expect(result.entry).toEqual({firstSong: 6351, songs: null});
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
    expect(await fillPlayTimes({DB: db}, CAMPAIGNS.zeroauth, transport)).toBe(2);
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
    expect(await fillPlayTimes({DB: db}, CAMPAIGNS.zeroauth, first.transport)).toBe(9);
    expect(first.asked).toHaveLength(10);
    const second = hiro(times);
    expect(await fillPlayTimes({DB: db}, CAMPAIGNS.zeroauth, second.transport)).toBe(4);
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
