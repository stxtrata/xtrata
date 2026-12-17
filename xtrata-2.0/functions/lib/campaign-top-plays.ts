import {fillLikeTimes, LIKES_CONTRACT, refreshLikes, songLikes} from './campaign-likes';
import {freshenPaidPlayIndex, hiroBase, hiroFetch, paidPlayIndexStatus, songDetails, type StatsEnv} from './music-stats';
// @ts-ignore Plain JS module shared with the browser readers; it ships no declarations.
import {PAID_PLAYS_CONTRACT} from '../../public/radio/paid-play-event.mjs';

/**
 * Top plays for a partner campaign (first one: the Zero Authority DAO music bounty).
 *
 * GET /api/campaigns/<campaign>/top-plays — public, read-only, CORS-open JSON leaderboard that a
 * partner can poll and show on their own campaign page. Everything in it is already public on
 * Stacks: it is the paid-play index (music_paid_plays, the same copy of the contract log behind
 * /api/music-stats and Music Heroes) counted inside the campaign's time window.
 *
 * What counts as a play: a paid-play receipt in the plays contract. Since 12 Oct 2026 the radio and
 * players only pay once a listener has heard 30 seconds of a song (skips are free), so every
 * receipt in a campaign window is a 30-second-plus listen.
 *
 * House-paid plays (the homepage paying for visitors with no player) count too, by design: they
 * will settle through the plays contract like any other play. They are not live yet (plays v2 is
 * still a draft), so today every counted play was paid by a listener. When plays v2 ships, add its
 * settlement events to the index and they appear here with no change to this file.
 */

export type Campaign = {
  id: string;
  name: string;
  partner: string;
  /** Inclusive start of the counting window (ms since epoch). */
  from: number;
  /** Exclusive end of the counting window (ms), or null while the campaign is still open. */
  to: number | null;
  /**
   * First song that can enter: inscription ids on the current core are minted in order, so every
   * song with this id or higher was inscribed after the campaign started. null = no lower limit.
   */
  firstSong: number | null;
  /** Songs entered by hand (ids on the current core), on top of firstSong. null = none. */
  entries: number[] | null;
  /**
   * Staff songs are not entered. Inscriptions come from per-job wizard wallets, so the creator
   * address cannot tell staff apart: songs are left out by catalogue artist name (case-insensitive,
   * from radio_metadata) and by id, so a known staff song stays out even before it is catalogued.
   */
  excludeArtists: string[];
  excludeSongs: number[];
  /** Shown to the partner so they can explain the numbers on their page. */
  rules: string;
};

export const CAMPAIGNS: Record<string, Campaign> = {
  zeroauth: {
    id: 'zeroauth',
    name: 'Xtrata Music x Zero Authority DAO music bounty',
    partner: 'Zero Authority DAO',
    from: Date.UTC(2026, 11, 3),
    // Counting stops at the end of 22 Dec UTC (the last minute counted is 23:59).
    to: Date.UTC(2026, 11, 23),
    // New songs only: #6350 was the last inscription before the start (2 Dec 17:35 UTC) and
    // #6351 the first after it (3 Dec 08:57 UTC), read from the core's mint log.
    firstSong: 6351,
    entries: null,
    // Xtrata team releases do not compete. #6356 is "Arcade Dreams" by Xtrata Arcade.
    excludeArtists: ['Xtrata Arcade'],
    excludeSongs: [6356],
    rules: 'Songs inscribed on Xtrata from 3 Dec 2026 (inscription #6351 onwards) are entered. Likes and plays count from ' +
      '3 Dec 00:00 to 22 Dec 23:59 UTC. Songs by the Xtrata team (such as Xtrata Arcade) are not entered. likes are on-chain likes in the Xtrata radio likes contract (one per listener wallet, and an unlike removes it); ' +
      'songs are ranked by likes, then plays (add ?sort=plays to rank by plays). ' +
      'A play counts once a listener has heard 30 seconds of a song; each one is a paid receipt on Stacks. ' +
      'listeners is the number of different listeners (a player counts as the main wallet it is linked to).'
  }
};

const SITE = 'https://xtrata.xyz';
// The index copies plays from Hiro's v2 log endpoint, which carries no block time, so a play's
// time is looked up from its transaction the first time a campaign needs it, then kept. A Pages
// Function may make only ~50 outbound requests per call and the index refresh can use 37 of them.
export const TIME_LOOKUPS_PER_REQUEST = 10;
const CURRENT_CORE = 3;
const MAX_SONGS = 200;

export type TopPlaysSong = {
  rank: number;
  id: number;
  title: string | null;
  artist: string | null;
  /** Address that received the song's most recent counted play (the holder then); null if never played. */
  holder: string | null;
  /** On-chain likes (radio likes contract) at the close, or now while the campaign is open. */
  likes: number;
  plays: number;
  listeners: number;
  lastPlayAt: string | null;
  url: string;
  artwork: string | null;
};

export type TopPlays = {
  version: 1;
  campaign: string;
  name: string;
  partner: string;
  window: {from: string; to: string | null};
  rules: string;
  /** Paid-plays contract. */
  contract: string;
  likesContract: string;
  /** What `songs` is ranked by first (the other is the tie-break). */
  sort: SortBy;
  /** false while plays or likes are still being copied or timed: counts may still change. */
  complete: boolean;
  updated: string;
  /** Lowest song id entered (null = no lower limit) and any songs entered by hand. */
  entry: {firstSong: number | null; songs: number[] | null; excludedArtists: string[]; excludedSongs: number[]};
  totals: {songs: number; plays: number; listeners: number; likes: number};
  songs: TopPlaysSong[];
};

type Db = NonNullable<StatsEnv['DB']>;

// A listening wallet counts as the listener it belongs to, as on Music Heroes. Each form is tried
// from the most informed to the plainest, so a database without a table still answers.
const VIA_SLOTS = 'FROM music_paid_plays p LEFT JOIN radio_listening_slots s ON s.address = p.payer LEFT JOIN radio_listening_wallets l ON l.listening = COALESCE(s.root, p.payer)';
const VIA_LINKS = 'FROM music_paid_plays p LEFT JOIN radio_listening_wallets l ON l.listening = p.payer';
const LISTENER_FORMS: Array<[string, string]> = [
  ['COALESCE(l.main, s.root, p.payer)', VIA_SLOTS],
  ['COALESCE(l.main, p.payer)', VIA_LINKS],
  ['p.payer', 'FROM music_paid_plays p']
];

async function firstWorking(db: Db, build: (listener: string, from: string) => [string, unknown[]]): Promise<any[]> {
  let last: unknown;
  for (const [listener, from] of LISTENER_FORMS) {
    const [sql, args] = build(listener, from);
    try { return (await db.prepare(sql).bind(...args).all()).results as any[]; } catch (e) { last = e; }
  }
  throw last;
}

export type SortBy = 'likes' | 'plays';

export async function readTopPlays(env: StatsEnv, campaign: Campaign, now = Date.now(), limit = MAX_SONGS, sort: SortBy = 'likes'): Promise<TopPlays> {
  const db = env.DB;
  if (!db) throw Error('Missing D1 binding');
  const filterInfo = enteredFilter(campaign);
  const {entries, firstSong, excludeArtists, excludeSongs, sql: enteredSql, args: enteredArgs} = filterInfo;
  // The window is half-open: [from, to). A play whose time is not known yet is not counted until
  // it has been looked up (see fillPlayTimes); `complete` stays false meanwhile.
  const where = ['p.core = ?', 'p.block_time IS NOT NULL', 'p.block_time >= ?'];
  const args: unknown[] = [CURRENT_CORE, campaign.from];
  if (campaign.to !== null) { where.push('p.block_time < ?'); args.push(campaign.to); }
  where.push(enteredSql); args.push(...enteredArgs);
  const filter = where.join(' AND ');

  const [playRows, totalRows, liked] = await Promise.all([
    firstWorking(db, (listener, from) => [
      `SELECT p.song_id, COUNT(*) AS plays, COUNT(DISTINCT ${listener}) AS listeners, MAX(p.block_time) AS last_at,
          (SELECT q.recipient FROM music_paid_plays q WHERE q.core = p.core AND q.song_id = p.song_id AND q.block_time >= ?
             ${campaign.to !== null ? 'AND q.block_time < ?' : ''} ORDER BY q.pos DESC LIMIT 1) AS holder
        ${from} WHERE ${filter} GROUP BY p.song_id`,
      [campaign.from, ...(campaign.to !== null ? [campaign.to] : []), ...args]
    ]),
    firstWorking(db, (listener, from) => [
      `SELECT COUNT(*) AS plays, COUNT(DISTINCT ${listener}) AS listeners ${from} WHERE ${filter}`,
      args
    ]),
    songLikes(env, filterInfo, campaign.to, now)
  ]);

  // Every entered song with a counted play or a like, scored on both.
  const byId = new Map<number, {id: number; plays: number; listeners: number; lastAt: number | null; holder: string | null; likes: number}>();
  for (const row of playRows) {
    const id = Number(row.song_id);
    byId.set(id, {id, plays: Number(row.plays), listeners: Number(row.listeners), lastAt: row.last_at ? Number(row.last_at) : null,
      holder: row.holder ? String(row.holder) : null, likes: liked.likes.get(id) ?? 0});
  }
  for (const [id, likes] of liked.likes) {
    if (!byId.has(id) && likes > 0) byId.set(id, {id, plays: 0, listeners: 0, lastAt: null, holder: null, likes});
  }
  const order = (a: {likes: number; plays: number; listeners: number; id: number}, b: typeof a) =>
    (sort === 'likes' ? b.likes - a.likes || b.plays - a.plays : b.plays - a.plays || b.likes - a.likes)
    || b.listeners - a.listeners || a.id - b.id;
  const all = [...byId.values()].sort(order);
  const shown = all.slice(0, Math.max(1, Math.min(limit, MAX_SONGS)));

  const details = await songDetails(db, shown.map(row => ({core: CURRENT_CORE, song_id: row.id})));
  const status = await paidPlayIndexStatus(env).catch(() => 'syncing' as const);
  const untimedPlays = Number((await db.prepare(`SELECT COUNT(*) AS n FROM music_paid_plays p WHERE p.core = ? AND p.block_time IS NULL AND ${enteredSql}`)
    .bind(CURRENT_CORE, ...enteredArgs).first() as any)?.n ?? 0);
  const likesCopied = Number((await db.prepare("SELECT value FROM campaign_like_state WHERE key = 'complete'").first() as any)?.value ?? 0) === 1;
  const total = totalRows[0] ?? {};

  return {
    version: 1,
    campaign: campaign.id,
    name: campaign.name,
    partner: campaign.partner,
    window: {from: new Date(campaign.from).toISOString(), to: campaign.to === null ? null : new Date(campaign.to).toISOString()},
    rules: campaign.rules,
    contract: PAID_PLAYS_CONTRACT,
    likesContract: LIKES_CONTRACT,
    sort,
    complete: status === 'ready' && untimedPlays === 0 && likesCopied && liked.untimed === 0,
    updated: new Date(now).toISOString(),
    entry: {firstSong, songs: entries, excludedArtists: excludeArtists, excludedSongs: excludeSongs},
    totals: {
      songs: all.length,
      plays: Number(total.plays ?? 0),
      listeners: Number(total.listeners ?? 0),
      likes: all.reduce((sum, row) => sum + row.likes, 0)
    },
    songs: shown.map((row, i) => {
      const info = details.get(row.id);
      return {
        rank: i + 1,
        id: row.id,
        title: info?.title ?? null,
        artist: info?.artist ?? null,
        holder: row.holder,
        likes: row.likes,
        plays: row.plays,
        listeners: row.listeners,
        lastPlayAt: row.lastAt ? new Date(row.lastAt).toISOString() : null,
        url: `${SITE}/inscription/${row.id}`,
        artwork: info?.artwork ? SITE + info.artwork : null
      };
    })
  };
}

/**
 * Which songs are entered: a new song (id >= firstSong) or one entered by hand (neither set = every
 * song), minus staff songs (by id, or by catalogue artist). Used for plays and likes alike.
 */
function enteredFilter(campaign: Campaign) {
  const entries = campaign.entries?.filter(id => Number.isSafeInteger(id) && id >= 0) ?? null;
  const firstSong = campaign.firstSong !== null && Number.isSafeInteger(campaign.firstSong) ? campaign.firstSong : null;
  const excludeSongs = (campaign.excludeSongs ?? []).filter(id => Number.isSafeInteger(id) && id >= 0);
  const excludeArtists = (campaign.excludeArtists ?? []).map(a => a.trim().toLowerCase()).filter(Boolean);
  const parts: string[] = [];
  const args: Array<number | string> = [];
  if (firstSong !== null) { parts.push('p.song_id >= ?'); args.push(firstSong); }
  if (entries?.length) { parts.push(`p.song_id IN (${entries.map(() => '?').join(',')})`); args.push(...entries); }
  let sql = parts.length ? `(${parts.join(' OR ')})` : entries ? '0' : '1';
  if (excludeSongs.length) { sql += ` AND p.song_id NOT IN (${excludeSongs.map(() => '?').join(',')})`; args.push(...excludeSongs); }
  if (excludeArtists.length) {
    sql += ` AND p.song_id NOT IN (SELECT token_id FROM radio_metadata WHERE lower(trim(artist)) IN (${excludeArtists.map(() => '?').join(',')}))`;
    args.push(...excludeArtists);
  }
  return {entries, firstSong, excludeSongs, excludeArtists: campaign.excludeArtists ?? [], sql: `(${sql})`, args};
}

/**
 * Looks up the block time of entered songs' plays that the index holds without one (newest first,
 * at most `max` per call) and stores it, so the window can be applied. Failures are left for the
 * next request. Returns how many were looked up (asked) and how many were filled.
 */
export async function fillPlayTimes(env: StatsEnv, campaign: Campaign, transport: typeof fetch = fetch, max = TIME_LOOKUPS_PER_REQUEST): Promise<{asked: number; filled: number}> {
  const db = env.DB;
  if (!db || max < 1) return {asked: 0, filled: 0};
  const {sql, args} = enteredFilter(campaign);
  const rows = (await db.prepare(`SELECT p.txid FROM music_paid_plays p WHERE p.core = ? AND p.block_time IS NULL AND ${sql} ORDER BY p.pos DESC LIMIT ?`)
    .bind(CURRENT_CORE, ...args, max).all()).results as Array<{txid: string}>;
  const found = await Promise.all(rows.map(async ({txid}) => {
    if (!/^0x[0-9a-f]{64}$/.test(txid)) return null;
    try {
      const response = await hiroFetch(env, transport, `${hiroBase(env)}/extended/v1/tx/${txid}`);
      if (!response.ok) return null;
      const tx: any = await response.json();
      const seconds = Number(tx?.block_time ?? tx?.burn_block_time);
      if (tx?.tx_id?.toLowerCase() !== txid || tx?.tx_status !== 'success' || !Number.isSafeInteger(seconds) || seconds <= 0) return null;
      return db.prepare('UPDATE music_paid_plays SET block_time = ? WHERE txid = ? AND block_time IS NULL').bind(seconds * 1000, txid);
    } catch { return null; }
  }));
  const writes = found.filter(Boolean);
  if (writes.length) await db.batch(writes);
  return {asked: rows.length, filled: writes.length};
}

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, OPTIONS',
  'access-control-allow-headers': 'content-type',
  'access-control-max-age': '86400'
};

export async function handleTopPlays(
  request: Request,
  env: StatsEnv,
  campaignId: string,
  {transport = fetch, now = Date.now(), waitUntil}: {transport?: typeof fetch; now?: number; waitUntil?: (promise: Promise<unknown>) => void} = {}
): Promise<Response> {
  const reply = (body: unknown, status = 200, cache = 'no-store') => new Response(body === null ? null : JSON.stringify(body, null, 2), {
    status,
    headers: {...CORS, 'content-type': 'application/json', 'cache-control': cache, 'x-content-type-options': 'nosniff'}
  });
  if (request.method === 'OPTIONS') return reply(null, 204);
  if (request.method !== 'GET') return reply({error: 'GET required'}, 405);
  const campaign = Object.prototype.hasOwnProperty.call(CAMPAIGNS, campaignId) ? CAMPAIGNS[campaignId] : undefined;
  if (!campaign) return reply({error: 'Unknown campaign'}, 404);
  if (!env.DB) return reply({error: 'Play counts are not available on this deployment yet.'}, 503);
  const raw = new URL(request.url).searchParams.get('limit');
  const limit = raw === null ? MAX_SONGS : Number(raw);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > MAX_SONGS) return reply({error: `limit must be 1-${MAX_SONGS}`}, 400);
  const sort = new URL(request.url).searchParams.get('sort') ?? 'likes';
  if (sort !== 'likes' && sort !== 'plays') return reply({error: 'sort must be likes or plays'}, 400);
  try {
    await freshenPaidPlayIndex(env, {transport, now, waitUntil}).catch(() => undefined);
    await refreshLikes(env, transport, now).catch(() => false);
    // One shared budget of time lookups per request: plays first, then likes. Like times only
    // matter once the campaign has closed (before that every like counts).
    const {asked} = await fillPlayTimes(env, campaign, transport).catch(() => ({asked: TIME_LOOKUPS_PER_REQUEST}));
    const left = TIME_LOOKUPS_PER_REQUEST - asked;
    if (campaign.to !== null && now >= campaign.to && left > 0)
      await fillLikeTimes(env, enteredFilter(campaign), transport, left).catch(() => 0);
    return reply(await readTopPlays(env, campaign, now, limit, sort), 200, 'public, max-age=30');
  } catch {
    return reply({error: 'Play counts are not activated yet. The operator must apply migration 022.'}, 503);
  }
}
