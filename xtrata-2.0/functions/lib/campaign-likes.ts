import {hiroBase, hiroFetch, type StatsEnv} from './music-stats';

/**
 * On-chain likes for campaign leaderboards.
 *
 * Every like or unlike in the radio likes contract prints {id, listener, liked, total}, where
 * `total` is the song's like count right after that change. So a song's likes at any moment are
 * the `total` of its newest event up to that moment, and a campaign that closes can be scored
 * exactly by ignoring events after the close.
 *
 * The events are copied into D1 (campaign_like_events) as they arrive, with their position in the
 * contract log (oldest = 1) so they can be ordered. Hiro's log endpoint carries no time, so the
 * block time of an event is looked up from its transaction when a closed campaign needs it.
 */
export const LIKES_CONTRACT = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0';
const PAGE_SIZE = 50;
// A Pages Function may make about 50 outbound requests per call; the play index can use 37 and the
// play-time lookups 10, so likes read at most 2 log pages per call (one is usually enough).
export const LIKE_PAGES_PER_REQUEST = 2;
export const LIKES_REFRESH_MS = 20_000;

type Db = NonNullable<StatsEnv['DB']>;
let tablesReady: WeakSet<object> | undefined;

export async function ensureLikeTables(db: Db) {
  tablesReady ??= new WeakSet();
  if (tablesReady.has(db as object)) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS campaign_like_events(
    txid TEXT NOT NULL, event_index INTEGER NOT NULL, pos INTEGER NOT NULL, song_id INTEGER NOT NULL,
    listener TEXT NOT NULL, liked INTEGER NOT NULL, total INTEGER NOT NULL, block_time INTEGER,
    PRIMARY KEY(txid, event_index))`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS campaign_like_events_song ON campaign_like_events(song_id, pos)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS campaign_like_state(key TEXT PRIMARY KEY, value INTEGER NOT NULL)').run();
  tablesReady.add(db as object);
}

export type LikeEvent = {txid: string; eventIndex: number; id: number; listener: string; liked: boolean; total: number};

export function parseLikeEvent(event: any): LikeEvent | null {
  if (!event || event.event_type !== 'smart_contract_log') return null;
  const log = event.contract_log;
  const repr = log?.value?.repr;
  if (log?.contract_id !== LIKES_CONTRACT || log.topic !== 'print' || typeof repr !== 'string' || repr.length > 1000) return null;
  if (!repr.includes('(event "radio-like")')) return null;
  const uint = (name: string) => { const m = new RegExp(`\\(${name} u([0-9]+)\\)`).exec(repr); const n = m ? Number(m[1]) : NaN; return Number.isSafeInteger(n) ? n : null; };
  const id = uint('id'), total = uint('total');
  const liked = /\(liked (true|false)\)/.exec(repr)?.[1];
  const listener = /\(listener '([A-Z0-9]+(?:\.[a-zA-Z0-9_-]+)?)\)/.exec(repr)?.[1];
  const txid = String(event.tx_id || '').toLowerCase();
  const eventIndex = Number(event.event_index);
  if (!/^0x[0-9a-f]{64}$/.test(txid) || !Number.isSafeInteger(eventIndex) || id === null || total === null || !liked || !listener) return null;
  return {txid, eventIndex, id, listener, liked: liked === 'true', total};
}

async function state(db: Db, key: string) {
  return Number((await db.prepare('SELECT value FROM campaign_like_state WHERE key = ?').bind(key).first() as any)?.value ?? 0);
}
const setState = (db: Db, key: string, value: number) =>
  db.prepare('INSERT INTO campaign_like_state(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').bind(key, value);

/**
 * Copies like events into D1 with a contiguous cursor (`cursor` = every event at log position
 * <= cursor is copied), oldest gap first, so a long first copy resumes where it stopped and never
 * leaves a hole. Each page reports the log's total, so positions are exact even if new likes
 * arrive between pages. Returns false when the copy is not known to be complete (including when
 * Hiro could not be read: a failed read is never reported as "nothing new").
 */
export async function refreshLikes(env: StatsEnv, transport: typeof fetch = fetch, now = Date.now(), maxPages = LIKE_PAGES_PER_REQUEST): Promise<boolean> {
  const db = env.DB!;
  await ensureLikeTables(db);
  if (now - await state(db, 'checked_at') < LIKES_REFRESH_MS) return await state(db, 'complete') === 1;
  await setState(db, 'checked_at', now).run();
  const id = encodeURIComponent(LIKES_CONTRACT);
  let cursor = await state(db, 'cursor');
  let total: number | null = null;
  // Lowest position of the newest page copied in this call: once the cursor reaches it, all is copied.
  let newestLow = Infinity;
  const readPage = async (offset: number) => {
    const response = await hiroFetch(env, transport, `${hiroBase(env)}/extended/v2/smart-contracts/${id}/logs?limit=${PAGE_SIZE}&offset=${offset}`);
    if (!response.ok) return null;
    const data: any = await response.json();
    if (!Array.isArray(data?.results) || !Number.isSafeInteger(data.total) || data.total < 0) return null;
    return {total: data.total as number, results: data.results as any[]};
  };
  const store = async (page: {total: number; results: any[]}, offset: number) => {
    const writes: any[] = [];
    page.results.forEach((event, j) => {
      const like = parseLikeEvent(event);
      if (!like) return; // Not a like; still takes a log position.
      writes.push(db.prepare(`INSERT OR IGNORE INTO campaign_like_events(txid, event_index, pos, song_id, listener, liked, total)
        VALUES(?, ?, ?, ?, ?, ?, ?)`).bind(like.txid, like.eventIndex, page.total - offset - j, like.id, like.listener, like.liked ? 1 : 0, like.total));
    });
    if (writes.length) await db.batch(writes);
  };
  for (let read = 0; read < maxPages; read++) {
    // The next positions to copy are cursor+1 .. cursor+PAGE_SIZE; from the newest that is this offset.
    const offset = total === null ? 0 : Math.max(0, total - cursor - PAGE_SIZE);
    const page = await readPage(offset);
    if (!page) break;
    if (total !== null && page.total !== total) break; // The log moved between reads: pick it up next time.
    total = page.total;
    const want = Math.max(0, total - cursor - PAGE_SIZE);
    if (offset !== want) { // First read was the newest page but the gap is older: store it, then go to the gap.
      await store(page, offset);
      if (page.results.length === PAGE_SIZE) newestLow = total - PAGE_SIZE + 1;
      continue;
    }
    await store(page, offset);
    // Positions total-offset-len+1 .. total-offset are now copied, which closes the gap above cursor.
    if (page.results.length === Math.min(PAGE_SIZE, total - offset)) cursor = total - offset;
    if (cursor >= newestLow - 1) cursor = total;
    await setState(db, 'cursor', cursor).run();
    if (cursor >= total) break;
  }
  const complete = total !== null && cursor >= total;
  await setState(db, 'complete', complete ? 1 : 0).run();
  return complete;
}

/** Looks up block times for like events of the given songs that have none. Returns how many were filled. */
export async function fillLikeTimes(env: StatsEnv, songFilter: {sql: string; args: Array<number | string>}, transport: typeof fetch = fetch, max = 10): Promise<number> {
  const db = env.DB!;
  if (max < 1) return 0;
  await ensureLikeTables(db);
  const rows = (await db.prepare(`SELECT DISTINCT txid FROM campaign_like_events p WHERE p.block_time IS NULL AND ${songFilter.sql} ORDER BY p.pos DESC LIMIT ?`)
    .bind(...songFilter.args, max).all()).results as Array<{txid: string}>;
  const found = await Promise.all(rows.map(async ({txid}) => {
    try {
      const response = await hiroFetch(env, transport, `${hiroBase(env)}/extended/v1/tx/${txid}`);
      if (!response.ok) return null;
      const tx: any = await response.json();
      const seconds = Number(tx?.block_time ?? tx?.burn_block_time);
      if (tx?.tx_id?.toLowerCase() !== txid || tx?.tx_status !== 'success' || !Number.isSafeInteger(seconds) || seconds <= 0) return null;
      return db.prepare('UPDATE campaign_like_events SET block_time = ? WHERE txid = ? AND block_time IS NULL').bind(seconds * 1000, txid);
    } catch { return null; }
  }));
  const writes = found.filter(Boolean);
  if (writes.length) await db.batch(writes);
  return writes.length;
}

/**
 * Likes per song at the close (`to`), for songs matching the filter. Before the close every
 * copied event counts (none can be later than a close that has not happened). After it, an event
 * counts only once its time is known to be before the close; `untimed` says how many are pending.
 */
export async function songLikes(env: StatsEnv, songFilter: {sql: string; args: Array<number | string>}, to: number | null, now = Date.now()): Promise<{likes: Map<number, number>; untimed: number}> {
  const db = env.DB!;
  await ensureLikeTables(db);
  const open = to === null || now < to;
  const inTime = (t: string) => open ? '1' : `${t}.block_time IS NOT NULL AND ${t}.block_time < ?`;
  const timeArgs = open ? [] : [to];
  const rows = (await db.prepare(`SELECT p.song_id, p.total FROM campaign_like_events p
      WHERE ${songFilter.sql} AND ${inTime('p')} AND p.pos = (
        SELECT MAX(q.pos) FROM campaign_like_events q WHERE q.song_id = p.song_id AND ${inTime('q')})`)
    .bind(...songFilter.args, ...timeArgs, ...timeArgs).all()).results as Array<{song_id: number; total: number}>;
  const untimed = open ? 0 : Number((await db.prepare(`SELECT COUNT(*) AS n FROM campaign_like_events p WHERE p.block_time IS NULL AND ${songFilter.sql}`)
    .bind(...songFilter.args).first() as any)?.n ?? 0);
  return {likes: new Map(rows.map(r => [Number(r.song_id), Number(r.total)])), untimed};
}
