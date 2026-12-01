/**
 * One listener, many wallets (claude/listener-umbrella-plan.md, stage 1): wallets joined under one player, its main
 * name with a 7-day cooling-off, and who is listed publicly. Statements and their rules: src/lib/listening-wallet/listener.ts.
 *
 * Tables (made on first use):
 *  radio_listener_members  one row per stint: a wallet joins (both signed), and leaves (either side signed). A wallet has
 *                          at most one open stint anywhere (unique index), so two players can never claim it at once.
 *                          Old stints stay, so anything signed while a wallet was in can be checked against when it was in.
 *  radio_listener_primary  the main name a player chose (both signed), the one before it and until when it is shown.
 *  radio_listener_used     every statement digest applied, so none can be played back.
 * Until a player chooses, its main name is the wallet it was linked to (radio_listening_wallets), with no prompt.
 */
import { queryAll, run } from './db';
import type { PppEnv } from './radio-listening-wallet';
import {
  LISTENER_COOLING_MS, LISTENER_MAX_WALLETS, LISTENER_SIGNERS, listenerDigest, validateListenerStatement, verifyListenerSignature,
  type ListenerStatement, type ListenerView
} from '../../src/lib/listening-wallet/listener';

/** Changes accepted across all players per hour (keys are free to make). */
export const LISTENER_CHANGES_PER_HOUR = 500;
const fail = (message: string, status: number) => Object.assign(new Error(message), { status });
const day = (ms: number) => new Date(ms).toISOString().slice(0, 10);

const ensured = new WeakSet<object>();
export async function ensureListenerTables(env: PppEnv) {
  const db = (env as any).DB as object | undefined;
  if (db && ensured.has(db)) return;
  await run(env, `CREATE TABLE IF NOT EXISTS radio_listener_members(id INTEGER PRIMARY KEY AUTOINCREMENT, listener TEXT NOT NULL, wallet TEXT NOT NULL,
    joined_at INTEGER NOT NULL, join_issued INTEGER NOT NULL, wallet_sig TEXT NOT NULL, listener_sig TEXT NOT NULL, hidden INTEGER NOT NULL DEFAULT 0,
    left_at INTEGER, leave_issued INTEGER, leave_by TEXT, leave_sig TEXT)`);
  await run(env, 'CREATE UNIQUE INDEX IF NOT EXISTS radio_listener_open ON radio_listener_members(wallet) WHERE left_at IS NULL');
  await run(env, 'CREATE INDEX IF NOT EXISTS radio_listener_by ON radio_listener_members(listener, left_at)');
  await run(env, `CREATE TABLE IF NOT EXISTS radio_listener_primary(listener TEXT PRIMARY KEY, wallet TEXT, set_at INTEGER NOT NULL, issued INTEGER NOT NULL,
    wallet_sig TEXT NOT NULL, listener_sig TEXT NOT NULL, previous TEXT, previous_until INTEGER)`);
  await run(env, 'CREATE TABLE IF NOT EXISTS radio_listener_used(digest TEXT PRIMARY KEY, action TEXT NOT NULL, used_at INTEGER NOT NULL)');
  // Stage 3: an album made from the wallets under a player. `holders`: who held each song when it was made (JSON).
  await run(env, 'CREATE TABLE IF NOT EXISTS radio_listener_compilations(release TEXT PRIMARY KEY, listener TEXT NOT NULL, holders TEXT NOT NULL, created_at INTEGER NOT NULL)');
  if (db) ensured.add(db);
}

type Stint = { id: number; listener: string; wallet: string; joined_at: number; join_issued: number; hidden: number };
type PrimaryRow = { listener: string; wallet: string | null; set_at: number; previous: string | null; previous_until: number | null };
const all = async <T,>(env: PppEnv, sql: string, binds: unknown[] = []) => (await queryAll(env, sql, binds)).results as T[];

async function linkedOf(env: PppEnv, listener: string): Promise<{ main: string; issued: number } | null> {
  try {
    const r = await all<{ main: string; issued: number }>(env, 'SELECT main, issued FROM radio_listening_wallets WHERE listening=?', [listener]);
    return r[0] ? { main: r[0].main, issued: Number(r[0].issued) } : null;
  } catch { return null; } // no link table yet: no linked wallet
}
const openStints = (env: PppEnv, listener: string) =>
  all<Stint>(env, 'SELECT id, listener, wallet, joined_at, join_issued, hidden FROM radio_listener_members WHERE listener=? AND left_at IS NULL ORDER BY joined_at', [listener]);
const openStintOf = async (env: PppEnv, wallet: string) =>
  (await all<Stint>(env, 'SELECT id, listener, wallet, joined_at, join_issued, hidden FROM radio_listener_members WHERE wallet=? AND left_at IS NULL', [wallet]))[0] ?? null;
const primaryRow = async (env: PppEnv, listener: string) =>
  (await all<PrimaryRow>(env, 'SELECT listener, wallet, set_at, previous, previous_until FROM radio_listener_primary WHERE listener=?', [listener]))[0] ?? null;

/** A player and its wallets. `own`: the player's own read, hidden wallets included. */
export async function listenerView(env: PppEnv, listener: string, own: boolean, now = Date.now()): Promise<ListenerView> {
  await ensureListenerTables(env);
  const [stints, row, linked] = await Promise.all([openStints(env, listener), primaryRow(env, listener), linkedOf(env, listener)]);
  const members = stints.filter((s) => own || !s.hidden).map((s) => ({ wallet: s.wallet, joinedAt: Number(s.joined_at), ...(own && s.hidden ? { hidden: true } : {}) }));
  const isMember = (w: string) => stints.some((s) => s.wallet === w);
  const chosen = row?.wallet && (isMember(row.wallet) || row.wallet === linked?.main) ? row.wallet : null;
  const primary = chosen ? { wallet: chosen, source: 'chosen' as const, setAt: Number(row!.set_at) }
    : linked ? { wallet: linked.main, source: 'linked' as const, setAt: null } : null;
  const next = row ? Number(row.set_at) + LISTENER_COOLING_MS : null;
  return {
    listener, linked: linked?.main ?? null, members,
    hiddenCount: own ? 0 : stints.filter((s) => s.hidden).length,
    primary,
    previous: row?.previous && row.previous_until && Number(row.previous_until) > now ? { wallet: row.previous, until: Number(row.previous_until) } : null,
    nextPrimaryAt: next && next > now ? next : null,
    own
  };
}

/** Which player a wallet is under, unless it is hidden there (hiding means not listed). */
export async function listenerOf(env: PppEnv, wallet: string): Promise<string | null> {
  await ensureListenerTables(env);
  const s = await openStintOf(env, wallet);
  return s && !s.hidden ? s.listener : null;
}

export interface ListenerSubmission { request: ListenerStatement; walletSignature?: string; listenerSignature?: string }

/**
 * Apply one signed statement. Returns the player's view: its own (hidden wallets included) when the player signed,
 * the public one when only the wallet did.
 */
export async function applyListener(env: PppEnv, body: ListenerSubmission, now = Date.now()): Promise<ListenerView> {
  let s: ListenerStatement;
  try { s = validateListenerStatement(body?.request as ListenerStatement, now); } catch (e) { throw fail((e as Error).message, 400); }
  const byWallet = verifyListenerSignature(s, body.walletSignature, s.wallet);
  const byListener = !!s.listener && verifyListenerSignature(s, body.listenerSignature, s.listener);
  const need = LISTENER_SIGNERS[s.action];
  if (need === 'both' && !(byWallet && byListener)) throw fail(byListener ? 'The wallet’s signature is not valid for this. Nothing changed.' : 'The player’s signature is not valid for this. Nothing changed.', 400);
  if (need === 'either' && !byWallet && !byListener) throw fail('Neither signature is valid for this. Nothing changed.', 400);
  if (need === 'listener' && !byListener) throw fail('The player’s signature is not valid for this.', 400);
  await ensureListenerTables(env);
  if (s.action === 'read') return listenerView(env, s.listener, true, now);

  const digest = listenerDigest(s);
  if ((await all(env, 'SELECT digest FROM radio_listener_used WHERE digest=?', [digest])).length) throw fail('That was already done. Nothing changed.', 409);
  const recent = await all<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_listener_used WHERE used_at>?', [now - 3600_000]);
  if ((recent[0]?.n ?? 0) >= LISTENER_CHANGES_PER_HOUR) throw fail('Too many changes right now. Try again later.', 429);

  const stint = await openStintOf(env, s.wallet);
  let listener = s.listener;
  if (s.action === 'join') {
    const linked = await linkedOf(env, s.listener);
    if (linked?.main === s.wallet) throw fail('That wallet is already this player’s linked wallet: it counts as one of yours already.', 409);
    if (stint) throw fail(stint.listener === s.listener ? 'That wallet is already under this player.' : 'That wallet is under another player. It has to leave there first.', 409);
    if ((await openStints(env, s.listener)).length >= LISTENER_MAX_WALLETS) throw fail(`A player can have up to ${LISTENER_MAX_WALLETS} wallets. Take one out first.`, 409);
    try {
      await run(env, `INSERT INTO radio_listener_members(listener, wallet, joined_at, join_issued, wallet_sig, listener_sig) VALUES(?,?,?,?,?,?)`,
        [s.listener, s.wallet, now, s.issued, body.walletSignature, body.listenerSignature]);
    } catch { throw fail('That wallet has just joined a player. Nothing changed.', 409); } // the unique index: lost a race
  } else if (s.action === 'leave') {
    if (!stint || (s.listener && stint.listener !== s.listener)) throw fail('That wallet is not under this player.', 404);
    // A leave signed only by the player must be for this player; one signed before the wallet (re)joined is stale.
    if (!byWallet && stint.listener !== s.listener) throw fail('That wallet is not under this player.', 404);
    if (s.issued < Number(stint.join_issued)) throw fail('That request was made before the wallet joined. Start again.', 409);
    listener = stint.listener;
    await run(env, 'UPDATE radio_listener_members SET left_at=?, leave_issued=?, leave_by=?, leave_sig=? WHERE id=? AND left_at IS NULL',
      [now, s.issued, byWallet ? 'wallet' : 'listener', byWallet ? body.walletSignature : body.listenerSignature, stint.id]);
    const row = await primaryRow(env, listener);
    if (row?.wallet === s.wallet)
      await run(env, 'UPDATE radio_listener_primary SET wallet=NULL, previous=?, previous_until=? WHERE listener=?', [s.wallet, now + LISTENER_COOLING_MS, listener]);
  } else if (s.action === 'primary') {
    const linked = await linkedOf(env, s.listener);
    const since = stint?.listener === s.listener ? Number(stint.joined_at) : linked?.main === s.wallet ? linked.issued : null;
    if (since === null) throw fail('Only a wallet under this player can be its main name.', 409);
    const row = await primaryRow(env, s.listener);
    const current = (await listenerView(env, s.listener, true, now)).primary;
    if (current?.wallet === s.wallet) throw fail('That is already the main name.', 409);
    // Both waits can apply: say the one that ends later, so the date given is the real one.
    const joinedOk = since + LISTENER_COOLING_MS, weekOk = row ? Number(row.set_at) + LISTENER_COOLING_MS : 0;
    if (weekOk > now && weekOk >= joinedOk) throw fail(`The main name can change once a week: next from ${day(weekOk)}.`, 409);
    if (joinedOk > now) throw fail(`A wallet can become the main name 7 days after it joins: from ${day(joinedOk)}.`, 409);
    const prev = current?.wallet ?? null;
    await run(env, `INSERT INTO radio_listener_primary(listener, wallet, set_at, issued, wallet_sig, listener_sig, previous, previous_until) VALUES(?,?,?,?,?,?,?,?)
      ON CONFLICT(listener) DO UPDATE SET wallet=excluded.wallet, set_at=excluded.set_at, issued=excluded.issued, wallet_sig=excluded.wallet_sig,
        listener_sig=excluded.listener_sig, previous=excluded.previous, previous_until=excluded.previous_until`,
      [s.listener, s.wallet, now, s.issued, body.walletSignature, body.listenerSignature, prev, prev ? now + LISTENER_COOLING_MS : null]);
  } else {
    if (!stint || stint.listener !== s.listener) throw fail('That wallet is not under this player.', 404);
    if (s.action === 'hide' && (await primaryRow(env, s.listener))?.wallet === s.wallet) throw fail('The wallet with the main name is always shown. Choose another main name first.', 409);
    await run(env, 'UPDATE radio_listener_members SET hidden=? WHERE id=?', [s.action === 'hide' ? 1 : 0, stint.id]);
  }
  await run(env, 'INSERT INTO radio_listener_used(digest, action, used_at) VALUES(?,?,?)', [digest, s.action, now]);
  return listenerView(env, listener, byListener, now);
}

/**
 * The wallets whose songs a player may put in an album (stage 3): the player itself, the wallet it is linked to, and
 * every wallet under it now (hidden ones included). A wallet that has left is not here: its songs are refused.
 */
export async function listenerWallets(env: PppEnv, listener: string): Promise<string[]> {
  await ensureListenerTables(env);
  const [stints, linked] = await Promise.all([openStints(env, listener), linkedOf(env, listener)]);
  return [...new Set([listener, ...(linked ? [linked.main] : []), ...stints.map((s) => s.wallet)])];
}

/**
 * Stage 2 (claude/listener-umbrella-plan.md): the main name each player CHOSE, for crediting plays, likes and awards.
 * Only a choice that still stands: the wallet is still under the player, or is the wallet the player is linked to.
 * Players that never chose are not in the map (their linked wallet keeps the credit, as before). Up to 100 players.
 */
export async function chosenMains(env: PppEnv, listeners: string[]): Promise<Map<string, string>> {
  const list = [...new Set(listeners)].slice(0, 100);
  const out = new Map<string, string>();
  if (!list.length) return out;
  await ensureListenerTables(env);
  const marks = list.map(() => '?').join(',');
  const rows = await all<{ listener: string; wallet: string }>(env, `SELECT listener, wallet FROM radio_listener_primary WHERE wallet IS NOT NULL AND listener IN (${marks})`, list);
  if (!rows.length) return out;
  const members = await all<{ listener: string; wallet: string }>(env, `SELECT listener, wallet FROM radio_listener_members WHERE left_at IS NULL AND listener IN (${marks})`, list);
  let links: { listening: string; main: string }[] = [];
  try { links = await all(env, `SELECT listening, main FROM radio_listening_wallets WHERE listening IN (${marks})`, list); } catch { /* no link table: members only */ }
  for (const r of rows) {
    const stands = members.some((m) => m.listener === r.listener && m.wallet === r.wallet) || links.some((l) => l.listening === r.listener && l.main === r.wallet);
    if (stands) out.set(r.listener, r.wallet);
  }
  return out;
}

/** The players whose chosen main name is this wallet (its likes view takes theirs in too). */
export async function listenersCrediting(env: PppEnv, wallet: string): Promise<string[]> {
  await ensureListenerTables(env);
  const rows = await all<{ listener: string }>(env, 'SELECT listener FROM radio_listener_primary WHERE wallet=? LIMIT 20', [wallet]);
  const chosen = await chosenMains(env, rows.map((r) => r.listener));
  return [...chosen].filter(([, w]) => w === wallet).map(([l]) => l);
}

/** Keep who held each song when an album was made from a player's wallets (the first record stands). */
export async function recordCompilation(env: PppEnv, release: string, listener: string, holders: Map<number, string>, now = Date.now()) {
  await ensureListenerTables(env);
  await run(env, 'INSERT OR IGNORE INTO radio_listener_compilations(release, listener, holders, created_at) VALUES(?,?,?,?)',
    [release, listener, JSON.stringify(Object.fromEntries([...holders].map(([id, w]) => [String(id), w]))), now]);
}

/** An album made from a player's wallets: the player, its main name now, and who held each song when it was made. */
export async function compilationOf(env: PppEnv, release: string): Promise<{ listener: string; primary: string | null; holders: Record<string, string>; at: number } | null> {
  await ensureListenerTables(env);
  const row = (await all<{ listener: string; holders: string; created_at: number }>(env, 'SELECT listener, holders, created_at FROM radio_listener_compilations WHERE release=?', [release]))[0];
  if (!row) return null;
  let holders: Record<string, string> = {};
  try { holders = JSON.parse(row.holders); } catch { /* kept as written; unreadable means none shown */ }
  const v = await listenerView(env, row.listener, false);
  return { listener: row.listener, primary: v.primary?.wallet ?? null, holders, at: Number(row.created_at) };
}
