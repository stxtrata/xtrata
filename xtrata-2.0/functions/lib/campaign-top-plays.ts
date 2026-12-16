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
    rules: 'Songs inscribed on Xtrata from 3 Dec 2026 (inscription #6351 onwards) are entered. Plays count from ' +
      '3 Dec 00:00 to 22 Dec 23:59 UTC. A play counts once a listener has heard 30 seconds of a song; each one is a paid receipt on Stacks. ' +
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
  /** Address that received the song's most recent counted play (the holder at that moment). */
  holder: string;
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
  contract: string;
  /** false while the index is still copying the contract log: counts can only go up. */
  complete: boolean;
  updated: string;
  /** Lowest song id entered (null = no lower limit) and any songs entered by hand. */
  entry: {firstSong: number | null; songs: number[] | null};
  totals: {songs: number; plays: number; listeners: number};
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

export async function readTopPlays(env: StatsEnv, campaign: Campaign, now = Date.now(), limit = MAX_SONGS): Promise<TopPlays> {
  const db = env.DB;
  if (!db) throw Error('Missing D1 binding');
  const {entries, firstSong, sql: enteredSql, args: enteredArgs} = enteredFilter(campaign);
  // The window is half-open: [from, to). A play whose time is not known yet is not counted until
  // it has been looked up (see fillPlayTimes); `complete` stays false meanwhile.
  const where = ['p.core = ?', 'p.block_time IS NOT NULL', 'p.block_time >= ?'];
  const args: unknown[] = [CURRENT_CORE, campaign.from];
  if (campaign.to !== null) { where.push('p.block_time < ?'); args.push(campaign.to); }
  where.push(enteredSql); args.push(...enteredArgs);
  const filter = where.join(' AND ');

  const [rows, totalRows] = await Promise.all([
    firstWorking(db, (listener, from) => [
      `SELECT p.song_id, COUNT(*) AS plays, COUNT(DISTINCT ${listener}) AS listeners, MAX(p.block_time) AS last_at,
          (SELECT q.recipient FROM music_paid_plays q WHERE q.core = p.core AND q.song_id = p.song_id AND q.block_time >= ?
             ${campaign.to !== null ? 'AND q.block_time < ?' : ''} ORDER BY q.pos DESC LIMIT 1) AS holder
        ${from} WHERE ${filter} GROUP BY p.song_id ORDER BY plays DESC, listeners DESC, last_at ASC, p.song_id ASC LIMIT ?`,
      [campaign.from, ...(campaign.to !== null ? [campaign.to] : []), ...args, Math.max(1, Math.min(limit, MAX_SONGS))]
    ]),
    firstWorking(db, (listener, from) => [
      `SELECT COUNT(*) AS plays, COUNT(DISTINCT ${listener}) AS listeners, COUNT(DISTINCT p.song_id) AS songs ${from} WHERE ${filter}`,
      args
    ])
  ]);
  const details = await songDetails(db, rows.map(row => ({core: CURRENT_CORE, song_id: row.song_id})));
  const status = await paidPlayIndexStatus(env).catch(() => 'syncing' as const);
  const untimed = Number((await db.prepare(`SELECT COUNT(*) AS n FROM music_paid_plays p WHERE p.core = ? AND p.block_time IS NULL AND ${enteredSql}`)
    .bind(CURRENT_CORE, ...enteredArgs).first() as any)?.n ?? 0);
  const total = totalRows[0] ?? {};

  return {
    version: 1,
    campaign: campaign.id,
    name: campaign.name,
    partner: campaign.partner,
    window: {from: new Date(campaign.from).toISOString(), to: campaign.to === null ? null : new Date(campaign.to).toISOString()},
    rules: campaign.rules,
    contract: PAID_PLAYS_CONTRACT,
    complete: status === 'ready' && untimed === 0,
    updated: new Date(now).toISOString(),
    entry: {firstSong, songs: entries},
    totals: {songs: Number(total.songs ?? 0), plays: Number(total.plays ?? 0), listeners: Number(total.listeners ?? 0)},
    songs: rows.map((row, i) => {
      const id = Number(row.song_id);
      const info = details.get(id);
      return {
        rank: i + 1,
        id,
        title: info?.title ?? null,
        artist: info?.artist ?? null,
        holder: String(row.holder),
        plays: Number(row.plays),
        listeners: Number(row.listeners),
        lastPlayAt: row.last_at ? new Date(Number(row.last_at)).toISOString() : null,
        url: `${SITE}/inscription/${id}`,
        artwork: info?.artwork ? SITE + info.artwork : null
      };
    })
  };
}

/** Which songs are entered: a new song (id >= firstSong) or one entered by hand. Neither set = every song. */
function enteredFilter(campaign: Campaign) {
  const entries = campaign.entries?.filter(id => Number.isSafeInteger(id) && id >= 0) ?? null;
  const firstSong = campaign.firstSong !== null && Number.isSafeInteger(campaign.firstSong) ? campaign.firstSong : null;
  const parts: string[] = [];
  const args: number[] = [];
  if (firstSong !== null) { parts.push('p.song_id >= ?'); args.push(firstSong); }
  if (entries?.length) { parts.push(`p.song_id IN (${entries.map(() => '?').join(',')})`); args.push(...entries); }
  const sql = parts.length ? `(${parts.join(' OR ')})` : entries ? '0' : '1';
  return {entries, firstSong, sql, args};
}

/**
 * Looks up the block time of entered songs' plays that the index holds without one (newest first,
 * at most `max` per call) and stores it, so the window can be applied. Failures are left for the
 * next request. Returns how many were filled.
 */
export async function fillPlayTimes(env: StatsEnv, campaign: Campaign, transport: typeof fetch = fetch, max = TIME_LOOKUPS_PER_REQUEST): Promise<number> {
  const db = env.DB;
  if (!db || max < 1) return 0;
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
  return writes.length;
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
  try {
    await freshenPaidPlayIndex(env, {transport, now, waitUntil}).catch(() => undefined);
    await fillPlayTimes(env, campaign, transport).catch(() => 0);
    return reply(await readTopPlays(env, campaign, now, limit), 200, 'public, max-age=30');
  } catch {
    return reply({error: 'Play counts are not activated yet. The operator must apply migration 022.'}, 503);
  }
}
