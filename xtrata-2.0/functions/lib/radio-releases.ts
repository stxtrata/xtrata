/**
 * Artists release their own music: the server's part (docs/music/ARTIST-RELEASES.md, stage 1).
 *
 * A release is an album definition stored exactly like a gift player (radio-gifts.ts `storePlayer`: every song a
 * ready song, every song held by its maker right now), made by ANY wallet that holds its songs and signed by it. It
 * comes with no plays and no money passes through here: a listener adds it to their player and plays it with their
 * own plays, each of which already pays the song's holder.
 *
 * A player's SHELF (the releases it has added) is kept here against the player's address, so it follows the player
 * across devices. It is private: every change AND every read is signed by the player's own key inside the wallet box.
 * Only the count of players that have added a release is public.
 *
 * Off unless RADIO_RELEASES_ENABLED=1.
 */
import { queryAll, run } from './db';
import { applyHiroApiKey, getHiroApiKeys, isTransientHiroStatus, shouldRetryWithNextHiroKey } from './hiro-keys';
import { catalogueSongs, ensureGiftTables, GiftError, giftsConfig, playerView, storePlayer, type ChainTransfer, type GiftChain, type GiftDeps, type GiftEnv, type SplitPayment } from './radio-gifts';
import { checkSlotBinding, ensureSlotTable, type SlotSubmission } from './radio-listening-wallet';
import { compilationOf, listenerWallets, recordCompilation } from './radio-listener';
import {
  contentHash, editionLabel, editionName, FORMAT_NAME, HUMAN_DEFINITIONS, perSongShares, playsFor, titleKey, validateContent, validateDraft, validateHuman, validateShopNote, validateTerms,
  verifyContentSignature, verifyHumanSignature, verifyShopNoteSignature, verifyTermsSignature,
  type EditionContent, type EditionDraft, type EditionStatus, type HumanRequest, type HumanVersion, type ShopNoteRequest, type TermsRequest
} from '../../src/lib/music-releases/edition';
import { kindOf } from '../../src/lib/music-releases/kind';
import { isMainnetStandardAddress } from '../../src/lib/listening-wallet/link';
import { isPlayerId, validatePlayer, type PlayerDefinition, type PlayerView } from '../../src/lib/listening-wallet/gift-players';
import {
  isOrderId, orderMemo, playsMemo, releaseDigest, SEND_MANY, SHELF_MAX, stxText, validateGiveRequest, validatePriceRequest, validateReleaseRequest, validateShelfRequest,
  verifyGiveSignature, verifyPriceSignature, verifyReleaseSignature, verifyShelfSignature, type GiveRequest, type OrderView, type PriceRequest, type ReleaseRequest, type ShelfRequest
} from '../../src/lib/music-releases/release';

export type ReleaseEnv = GiftEnv & {
  RADIO_RELEASES_ENABLED?: string;
  /** Stage 3: artists may put a price on a release; buyers pay the artist directly. Off unless "1". */
  RADIO_RELEASE_SALES_ENABLED?: string;
  /** Editions sold with plays included (the artist's share and the buyer's plays in one payment). Off unless "1". */
  RADIO_RELEASE_PLAYS_ENABLED?: string;
};
export const releasesEnabled = (env: ReleaseEnv) => env.RADIO_RELEASES_ENABLED === '1';
export const salesEnabled = (env: ReleaseEnv) => releasesEnabled(env) && env.RADIO_RELEASE_SALES_ENABLED === '1';
/** What the page needs to know: releases on or off, and which ways of distributing one are open. */
/**
 * Editions sold with plays included (claude/album-onboarding-sales-plan.md). Off until buying one (the artist's share and
 * the plays share in one payment) is built: until then no terms with plays can be signed, so nothing is sold that way.
 */
export const playsSalesEnabled = (env: ReleaseEnv) => salesEnabled(env) && env.RADIO_RELEASE_PLAYS_ENABLED === '1';

export function releasesConfig(env: ReleaseEnv, request?: Request) {
  const enabled = releasesEnabled(env);
  let gifts = false;
  try { gifts = giftsConfig(env, null, request).enabled; } catch { /* gifts not set up here */ }
  return { enabled, copies: enabled && env.RADIO_RELEASE_COPIES_ENABLED === '1' && gifts, sales: salesEnabled(env), playsIncluded: playsSalesEnabled(env) };
}
/** Releases one wallet may make in a day. */
export const RELEASES_PER_DAY = 20;
/** Inscriptions looked through when listing the songs a wallet holds. */
export const HELD_MAX = 600;
const CORE_ASSET = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3::xtrata-inscription';
const HIRO = 'https://api.mainnet.hiro.so';

const rows = async <T,>(env: ReleaseEnv, sql: string, binds: unknown[] = []) => ((await queryAll(env, sql, binds)).results ?? []) as T[];
const one = async <T,>(env: ReleaseEnv, sql: string, binds: unknown[] = []) => (await rows<T>(env, sql, binds))[0] ?? null;
const requireOn = (env: ReleaseEnv) => { if (!releasesEnabled(env)) throw new GiftError('Releases are not open yet.', 404); };

const ensured = new WeakSet<object>();
const addColumn = async (env: ReleaseEnv, table: string, column: string) => {
  try { await run(env, `ALTER TABLE ${table} ADD COLUMN ${column}`); } catch (e) { if (!/duplicate column/i.test(String((e as Error)?.message || e))) throw e; }
};
export async function ensureReleaseTables(env: ReleaseEnv) {
  const db = (env as any).DB as object | undefined;
  if (db && ensured.has(db)) return;
  await ensureGiftTables(env);
  // A release marks one stored album definition as public and made by an artist (the definition itself is in radio_gift_players).
  await run(env, 'CREATE TABLE IF NOT EXISTS radio_releases(id TEXT PRIMARY KEY, artist TEXT NOT NULL, created_at INTEGER NOT NULL)');
  await run(env, 'CREATE INDEX IF NOT EXISTS radio_releases_artist ON radio_releases(artist, created_at)');
  // A player's shelf. removed_at set: taken off (kept so the same album can be added again, and so nothing is guessed).
  await run(env, `CREATE TABLE IF NOT EXISTS radio_release_shelf(
    player TEXT NOT NULL, release TEXT NOT NULL, added_at INTEGER NOT NULL, hidden INTEGER NOT NULL DEFAULT 0, removed_at INTEGER, PRIMARY KEY(player, release))`);
  await run(env, 'CREATE INDEX IF NOT EXISTS radio_release_shelf_release ON radio_release_shelf(release)');
  // The time of the last request each player signed: an older (or the same) signed request is refused, so one cannot be replayed.
  await run(env, 'CREATE TABLE IF NOT EXISTS radio_release_seen(player TEXT PRIMARY KEY, issued INTEGER NOT NULL)');
  // Stage 3. A release's price (microSTX; 0 = free) and when its artist last signed one (an older signed price is refused).
  for (const column of ['price INTEGER NOT NULL DEFAULT 0', 'price_issued INTEGER NOT NULL DEFAULT 0']) await addColumn(env, 'radio_releases', column);
  // One listener's purchase of one release: paid straight to the artist, found on chain by its memo. Never deleted.
  await run(env, `CREATE TABLE IF NOT EXISTS radio_release_orders(
    id TEXT PRIMARY KEY, release TEXT NOT NULL, player TEXT NOT NULL, artist TEXT NOT NULL, price INTEGER NOT NULL,
    status TEXT NOT NULL, txid TEXT, created_at INTEGER NOT NULL, paid_at INTEGER, UNIQUE(release, player))`);
  await run(env, 'CREATE UNIQUE INDEX IF NOT EXISTS radio_release_orders_txid ON radio_release_orders(txid) WHERE txid IS NOT NULL');
  // Editions (claude/editions-design.md): a release made like a printed run. Its signed content is kept whole (`edition`,
  // JSON) with its fingerprint and signature; the columns beside it are for finding and checking it. Its sale terms are
  // the price columns above plus status, in_shop and the terms signature.
  for (const column of ['edition TEXT', 'content_hash TEXT', 'content_sig TEXT', 'terms_sig TEXT', 'size INTEGER', 'status TEXT', 'ended_reason TEXT',
    'in_shop INTEGER NOT NULL DEFAULT 0', 'title_key TEXT', 'format TEXT', 'edition_no INTEGER']) await addColumn(env, 'radio_releases', column);
  // One First Edition per artist, title and format; and a signed content can only ever make one edition.
  await run(env, 'CREATE UNIQUE INDEX IF NOT EXISTS radio_releases_edition ON radio_releases(artist, title_key, format, edition_no) WHERE edition_no IS NOT NULL');
  await run(env, 'CREATE UNIQUE INDEX IF NOT EXISTS radio_releases_content ON radio_releases(content_hash) WHERE content_hash IS NOT NULL');
  await run(env, 'CREATE INDEX IF NOT EXISTS radio_releases_shop ON radio_releases(in_shop) WHERE edition IS NOT NULL');
  // An edition's order holds a place while it is paid for (reserved_until), gets its number when the payment confirms
  // (never recomputed), and may belong to a basket (checkout). seen_at: when its payment was first seen.
  for (const column of ['number INTEGER', 'reserved_until INTEGER', 'checkout TEXT', 'seen_at INTEGER']) await addColumn(env, 'radio_release_orders', column);
  await run(env, 'CREATE UNIQUE INDEX IF NOT EXISTS radio_release_orders_number ON radio_release_orders(release, number) WHERE number IS NOT NULL');
  // Plays included (claude/album-onboarding-sales-plan.md): microSTX of each copy's price that funds the buyer's plays of it.
  await addColumn(env, 'radio_releases', 'plays_share INTEGER NOT NULL DEFAULT 0');
  // An order for an edition with plays included: the plays share, and the buyer's album wallet it goes to (its address,
  // its number, and the passkey's signed proof that it is theirs, kept to bind it once paid).
  for (const column of ['plays INTEGER NOT NULL DEFAULT 0', 'plays_to TEXT', 'plays_slot INTEGER', 'plays_binding TEXT']) await addColumn(env, 'radio_release_orders', column);
  // An edition paid per song (stage 4): the song holders' parts this order pays, fixed when its place is taken (JSON).
  await addColumn(env, 'radio_release_orders', 'shares TEXT');
  // The rack (claude/radio-album-rack-plan.md): albums a player has put away that are not on its release shelf (the
  // albums every player comes loaded with, and the albums in its numbered wallets). Still the player's: shown again on request.
  // Stage 2 (claude/radio-shop-tab-plan.md): "human made" declared after pressing (its definition version, when, the
  // artist's signature: once, for good), and the shop note beside the work (its text, the newest signed time, signature).
  for (const column of ['human_version TEXT', 'human_at INTEGER', 'human_sig TEXT', 'human_issued INTEGER', 'shop_note TEXT', 'shop_note_issued INTEGER NOT NULL DEFAULT 0', 'shop_note_sig TEXT'])
    await addColumn(env, 'radio_releases', column);
  await run(env, 'CREATE TABLE IF NOT EXISTS radio_rack_archive(player TEXT NOT NULL, album TEXT NOT NULL, archived_at INTEGER NOT NULL, PRIMARY KEY(player, album))');
  // A copy given from one player to another (claude/player-migration-plan.md): the order keeps its number and moves to the
  // new player; this keeps who gave it, to whom, when, and the giver's signature. Never deleted.
  await run(env, `CREATE TABLE IF NOT EXISTS radio_release_transfers(
    order_id TEXT NOT NULL, release TEXT NOT NULL, number INTEGER, from_player TEXT NOT NULL, to_player TEXT NOT NULL, at INTEGER NOT NULL, issued INTEGER NOT NULL, signature TEXT NOT NULL)`);
  await run(env, 'CREATE INDEX IF NOT EXISTS radio_release_transfers_order ON radio_release_transfers(order_id, at)');
  if (db) ensured.add(db);
}

// ---------------------------------------------------------------- releasing
export async function createRelease(env: ReleaseEnv, body: { definition?: PlayerDefinition; request?: ReleaseRequest; signature?: unknown; compilation?: unknown }, deps: GiftDeps) {
  requireOn(env);
  let def: PlayerDefinition, req: ReleaseRequest;
  try { def = validatePlayer(body?.definition as PlayerDefinition); req = validateReleaseRequest(body?.request as ReleaseRequest, def, deps.now); }
  catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyReleaseSignature(req, body.signature)) throw new GiftError('That release was not signed by this wallet.', 403);
  await ensureReleaseTables(env);
  const recent = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_releases WHERE artist=? AND created_at>?', [req.artist, deps.now - 86_400_000]);
  if (Number(recent?.n) >= RELEASES_PER_DAY) throw new GiftError('That is a lot of releases for one day. Try again tomorrow.', 429);
  // An album from the wallets under a player (claude/listener-umbrella-plan.md, stage 3): signed by the player alone,
  // each song held by one of its wallets right now. Joining a wallet was its consent to this.
  const compilation = body.compilation === true;
  const allowed = compilation ? new Set(await listenerWallets(env as any, req.artist)) : undefined;
  // Checks every song is a ready song held by this wallet (or one of the player's wallets) right now, then stores the
  // definition (or finds the same one).
  const made = await storePlayer(env, def, req.artist, releaseDigest(req), deps, allowed);
  const stored = await one<{ owner: string }>(env, 'SELECT owner FROM radio_gift_players WHERE id=?', [made.id]);
  if (stored?.owner !== req.artist) throw new GiftError('An album with exactly this title and these songs already exists.', 409);
  await run(env, 'INSERT OR IGNORE INTO radio_releases(id, artist, created_at) VALUES(?, ?, ?)', [made.id, req.artist, deps.now]);
  if (compilation) await recordCompilation(env as any, made.id, req.artist, made.holders, deps.now);
  return { id: made.id, title: made.title, tracks: made.tracks, existing: made.existing };
}

export interface ReleaseView extends PlayerView {
  artist: string; createdAt: number; /** players that have this release on their shelf */ added: number; /** microSTX; "0" is free */ price: string; /** copies paid for */ sold: number;
  /** Present when the release is an edition (claude/editions-design.md, section 3). */
  edition?: EditionView;
  /** Present when it was made from the wallets under a player (stage 3): the player, its main name, who held each song. */
  compilation?: { listener: string; primary: string | null; holders: Record<string, string>; at: number };
}
export interface EditionView {
  content: EditionContent; contentHash: string; contentSignature: string; name: string; label: string;
  /** `plays`: microSTX of the price that funds the buyer's plays of this album ("0": the album only); `playsApprox`: about how many plays. */
  terms: { price: string; status: EditionStatus; endedReason: 'artist' | 'sold-out' | 'master-moved' | null; inShop: boolean; termsIssued: number; termsSignature: string; plays: string; playsApprox: number };
  sold: number; reserved: number; remaining: number; soldOut: boolean;
  /**
   * The artist's declaration that the music is human made: printed into the edition (`pressed`), or declared later
   * (`declared`, with when and the signature). `definition`: exactly what the artist declared. Absent: not declared.
   */
  human?: { how: 'pressed' | 'declared'; version: HumanVersion; definition: string; at?: number; issued?: number; signature?: string };
  /** The artist's note beside the work in the shop (changeable, each change signed). */
  shopNote?: { text: string; issued: number; signature: string };
}
type ReleaseRow = {
  id: string; artist: string; created_at: number; price?: number | null; price_issued?: number | null;
  edition?: string | null; content_hash?: string | null; content_sig?: string | null; terms_sig?: string | null; size?: number | null;
  status?: string | null; ended_reason?: string | null; in_shop?: number | null; edition_no?: number | null; plays_share?: number | null;
  human_version?: string | null; human_at?: number | null; human_sig?: string | null; human_issued?: number | null;
  shop_note?: string | null; shop_note_issued?: number | null; shop_note_sig?: string | null;
};

async function view(env: ReleaseEnv, r: ReleaseRow): Promise<ReleaseView | null> {
  const p = await playerView(env, r.id);
  if (!p) return null;
  const n = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_release_shelf WHERE release=? AND removed_at IS NULL', [r.id]);
  const sold = await one<{ n: number }>(env, "SELECT COUNT(*) AS n FROM radio_release_orders WHERE release=? AND status='paid'", [r.id]);
  const out: ReleaseView = { ...p, tracks: p.tracks.filter((t) => !t.hidden), artist: r.artist, createdAt: Number(r.created_at), added: Number(n?.n) || 0, price: String(BigInt(r.price ?? 0)), sold: Number(sold?.n) || 0 };
  if (r.edition) out.edition = await editionView(env, r, out.sold);
  const c = await compilationOf(env as any, r.id).catch(() => null);
  if (c) out.compilation = c;
  return out;
}

/** Orders holding a place: not yet paid, and either their payment has been seen or their 30 minutes are not up. */
const LIVE = "status='pending' AND (txid IS NOT NULL OR reserved_until > ?)";
async function editionView(env: ReleaseEnv, r: ReleaseRow, sold: number): Promise<EditionView> {
  const content = JSON.parse(r.edition!) as EditionContent;
  const live = await one<{ n: number }>(env, `SELECT COUNT(*) AS n FROM radio_release_orders WHERE release=? AND ${LIVE}`, [r.id, Date.now()]);
  const size = Number(r.size), reserved = Number(live?.n) || 0;
  return {
    content, contentHash: r.content_hash!, contentSignature: r.content_sig!, name: editionName(content.editionNo), label: editionLabel(content),
    terms: { price: String(BigInt(r.price ?? 0)), status: (r.status ?? 'on-sale') as EditionStatus, endedReason: (r.ended_reason ?? null) as EditionView['terms']['endedReason'],
      inShop: !!r.in_shop, termsIssued: Number(r.price_issued) || 0, termsSignature: r.terms_sig ?? '',
      plays: String(BigInt(r.plays_share ?? 0)), playsApprox: playsFor(BigInt(r.plays_share ?? 0)) },
    sold, reserved, remaining: Math.max(0, size - sold - reserved), soldOut: sold >= size,
    ...humanOf(content, r), ...(r.shop_note ? { shopNote: { text: r.shop_note, issued: Number(r.shop_note_issued), signature: r.shop_note_sig ?? '' } } : {})
  };
}
const isVersion = (v: unknown): v is HumanVersion => typeof v === 'string' && Object.prototype.hasOwnProperty.call(HUMAN_DEFINITIONS, v);
function humanOf(content: EditionContent, r: ReleaseRow): Pick<EditionView, 'human'> {
  if (isVersion(content.humanMade)) return { human: { how: 'pressed', version: content.humanMade, definition: HUMAN_DEFINITIONS[content.humanMade] } };
  if (isVersion(r.human_version)) return { human: { how: 'declared', version: r.human_version, definition: HUMAN_DEFINITIONS[r.human_version], at: Number(r.human_at), issued: Number(r.human_issued), signature: r.human_sig ?? '' } };
  return {};
}

/**
 * The artist declares an edition's music human made, after pressing it without the declaration. Once only, and for
 * good: it can never be taken back or changed (an edition pressed with it already has it). Any status: it is about the
 * music, not the sale.
 */
export async function declareHuman(env: ReleaseEnv, body: { request?: HumanRequest; signature?: unknown }, now: number): Promise<ReleaseView> {
  requireOn(env);
  let h: HumanRequest;
  try { h = validateHuman(body?.request as HumanRequest, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyHumanSignature(h, body.signature)) throw new GiftError('That declaration was not signed by this player.', 403);
  await ensureReleaseTables(env);
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE content_hash=?', [h.edition]);
  if (!r?.edition) throw new GiftError('That edition was not found.', 404);
  if (r.artist !== h.artist) throw new GiftError('Only the player that made an edition can declare it human made.', 403);
  if ((JSON.parse(r.edition) as EditionContent).humanMade || r.human_version) throw new GiftError('This edition is already declared human made.', 409);
  const done = await run(env, 'UPDATE radio_releases SET human_version=?, human_at=?, human_issued=?, human_sig=? WHERE id=? AND human_version IS NULL',
    [h.version, now, h.issued, String(body.signature), r.id]) as { meta?: { changes?: number }; changes?: number };
  if (!(done?.meta?.changes ?? done?.changes)) throw new GiftError('This edition is already declared human made.', 409);
  return releaseView(env, r.id);
}

/** The artist's note beside the work in the shop: a newer signed note replaces the last; an empty one takes it away. */
export async function setShopNote(env: ReleaseEnv, body: { request?: ShopNoteRequest; signature?: unknown }, now: number): Promise<ReleaseView> {
  requireOn(env);
  let n: ShopNoteRequest;
  try { n = validateShopNote(body?.request as ShopNoteRequest, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyShopNoteSignature(n, body.signature)) throw new GiftError('That note was not signed by this player.', 403);
  await ensureReleaseTables(env);
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE content_hash=?', [n.edition]);
  if (!r?.edition) throw new GiftError('That edition was not found.', 404);
  if (r.artist !== n.artist) throw new GiftError('Only the player that made an edition can write its shop note.', 403);
  const done = await run(env, 'UPDATE radio_releases SET shop_note=?, shop_note_issued=?, shop_note_sig=? WHERE id=? AND shop_note_issued<?',
    [n.note || null, n.issued, String(body.signature), r.id, n.issued]) as { meta?: { changes?: number }; changes?: number };
  if (!(done?.meta?.changes ?? done?.changes)) throw new GiftError('A newer note was already signed. Sign again.', 409);
  return releaseView(env, r.id);
}

/** One release, as anyone may see it. */
export async function releaseView(env: ReleaseEnv, id: unknown): Promise<ReleaseView> {
  requireOn(env);
  if (!isPlayerId(id)) throw new GiftError('That is not a release.', 404);
  await ensureReleaseTables(env);
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE id=?', [id]);
  const v = r ? await view(env, r) : null;
  if (!v) throw new GiftError('That release was not found.', 404);
  return v;
}

/** An artist's releases, newest first. */
export async function releasesBy(env: ReleaseEnv, artist: unknown): Promise<{ releases: ReleaseView[] }> {
  requireOn(env);
  if (typeof artist !== 'string' || !isMainnetStandardAddress(artist)) throw new GiftError('A mainnet wallet address is required.', 400);
  await ensureReleaseTables(env);
  const list = await rows<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE artist=? ORDER BY created_at DESC LIMIT 50', [artist]);
  const out: ReleaseView[] = [];
  for (const r of list) { const v = await view(env, r); if (v) out.push(v); }
  return { releases: out };
}

// ---------------------------------------------------------------- the songs a wallet holds
/** The inscription numbers a wallet holds on the Xtrata core (up to HELD_MAX). Rejects when that cannot be read. */
export type Held = (wallet: string) => Promise<number[]>;

/** The ready songs this wallet holds, for the release picker. A failed read is an error, never an empty list. */
export async function songsHeld(env: ReleaseEnv, wallet: unknown, held: Held): Promise<{ songs: { id: number; title: string; artist: string }[]; more: boolean }> {
  requireOn(env);
  if (typeof wallet !== 'string' || !isMainnetStandardAddress(wallet)) throw new GiftError('A mainnet wallet address is required.', 400);
  let ids: number[];
  try { ids = await held(wallet); } catch { throw new GiftError('Could not read what this wallet holds right now. Try again shortly.', 503); }
  await ensureGiftTables(env);
  const songs: { id: number; title: string; artist: string }[] = [];
  const unique = [...new Set(ids)].filter((n) => Number.isSafeInteger(n) && n > 0).sort((a, b) => a - b);
  for (let i = 0; i < unique.length; i += 100) {
    const found = await catalogueSongs(env, unique.slice(i, i + 100));
    for (const [id, s] of found) if (!s.hidden) songs.push({ id, title: s.title, artist: s.artist });
  }
  songs.sort((a, b) => a.id - b.id);
  return { songs, more: ids.length >= HELD_MAX };
}

/** The image inscriptions a wallet holds (cover choices for an edition). A failed read is an error, never an empty list. */
export async function imagesHeld(env: ReleaseEnv, wallet: unknown, held: Held): Promise<{ images: number[]; more: boolean }> {
  requireOn(env);
  if (typeof wallet !== 'string' || !isMainnetStandardAddress(wallet)) throw new GiftError('A mainnet wallet address is required.', 400);
  let ids: number[];
  try { ids = await held(wallet); } catch { throw new GiftError('Could not read what this wallet holds right now. Try again shortly.', 503); }
  const unique = [...new Set(ids)].filter((n) => Number.isSafeInteger(n) && n > 0).sort((a, b) => a - b);
  const images: number[] = [];
  try {
    for (let i = 0; i < unique.length; i += 100) {
      const part = unique.slice(i, i + 100);
      const found = await rows<{ token_id: number }>(env, `SELECT token_id FROM inscription_index WHERE contract=? AND mime LIKE 'image/%' AND token_id IN (${part.map(() => '?').join(',')})`, [CORE, ...part]);
      images.push(...found.map((x) => Number(x.token_id)));
    }
  } catch { throw new GiftError('Xtrata’s index could not be read right now. Try again shortly.', 503); }
  return { images: images.sort((a, b) => a - b), more: ids.length >= HELD_MAX };
}

export function hiroHeld(env: ReleaseEnv): Held {
  return async (wallet) => {
    const out: number[] = [];
    for (let offset = 0; offset < HELD_MAX; offset += 200) {
      const path = `/extended/v1/tokens/nft/holdings?principal=${wallet}&asset_identifiers=${encodeURIComponent(CORE_ASSET)}&limit=200&offset=${offset}`;
      let page: { total?: unknown; results?: unknown } | null = null;
      for (let attempt = 0; attempt < 3 && !page; attempt++) {
        const keys = [...getHiroApiKeys(env), null];
        for (let i = 0; i < keys.length && !page; i++) {
          const headers = new Headers(); applyHiroApiKey(headers, keys[i]);
          const r = await fetch(HIRO + path, { headers, signal: AbortSignal.timeout(10_000) });
          if (r.ok) { page = await r.json() as { total?: unknown; results?: unknown }; break; }
          if (i < keys.length - 1 && shouldRetryWithNextHiroKey(r.status)) continue;
          if (!isTransientHiroStatus(r.status)) throw new Error('holdings unavailable');
        }
        if (!page) await new Promise((ok) => setTimeout(ok, 300 * (attempt + 1)));
      }
      if (!page || !Array.isArray(page.results) || !Number.isSafeInteger(page.total)) throw new Error('holdings unavailable');
      for (const h of page.results as any[]) { const m = /^u(\d{1,12})$/.exec(String(h?.value?.repr ?? '')); if (!m) throw new Error('holdings unreadable'); out.push(Number(m[1])); }
      if (offset + 200 >= (page.total as number)) break;
    }
    return out;
  };
}

// ---------------------------------------------------------------- a player's shelf
/** `copy`: the number of this player's copy, for an edition it bought (or claimed free). */
export interface ShelfItem extends ReleaseView { hidden: boolean; addedAt: number; copy?: number }
export const ARCHIVE_MAX = 2000;

async function shelfOf(env: ReleaseEnv, player: string): Promise<ShelfItem[]> {
  // The whole release row, so an edition comes with its edition details (its format: the rack shows vinyl as vinyl).
  const list = await rows<ReleaseRow & { added_at: number; hidden: number }>(env,
    `SELECT r.*, s.added_at, s.hidden FROM radio_release_shelf s JOIN radio_releases r ON r.id=s.release
      WHERE s.player=? AND s.removed_at IS NULL ORDER BY s.added_at DESC LIMIT ?`, [player, SHELF_MAX]);
  const out: ShelfItem[] = [];
  const copies = new Map((await rows<{ release: string; number: number }>(env, "SELECT release, number FROM radio_release_orders WHERE player=? AND status='paid' AND number IS NOT NULL", [player]))
    .map((o) => [o.release, Number(o.number)]));
  for (const s of list) {
    const { added_at, hidden, ...row } = s;
    const v = await view(env, row);
    if (v) out.push({ ...v, hidden: !!hidden, addedAt: Number(added_at), ...(copies.has(row.id) ? { copy: copies.get(row.id) } : {}) });
  }
  return out;
}

/** The albums this player has put away that are not on its release shelf (newest first). */
async function archivedOf(env: ReleaseEnv, player: string): Promise<string[]> {
  return (await rows<{ album: string }>(env, 'SELECT album FROM radio_rack_archive WHERE player=? ORDER BY archived_at DESC LIMIT ?', [player, ARCHIVE_MAX])).map((r) => r.album);
}

/**
 * One signed request about a player's shelf: add, hide, show, remove, or just read it. Always answers with the shelf
 * as it now stands. Only the player's own key can ask (the signature names the player and the action), a request is
 * good for a few minutes, and an older one than the last accepted is refused.
 */
export async function shelfAct(env: ReleaseEnv, body: { request?: ShelfRequest; signature?: unknown }, now: number, chain?: Pick<GiftChain, 'ownerOf'>): Promise<{ albums: ShelfItem[]; archived: string[]; pay?: OrderView }> {
  requireOn(env);
  let req: ShelfRequest;
  try { req = validateShelfRequest(body?.request as ShelfRequest, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyShelfSignature(req, body.signature)) throw new GiftError('That request was not signed by this player.', 403);
  await ensureReleaseTables(env);
  const moved = await run(env, 'INSERT INTO radio_release_seen(player, issued) VALUES(?, ?) ON CONFLICT(player) DO UPDATE SET issued=excluded.issued WHERE excluded.issued > radio_release_seen.issued', [req.player, req.issued]) as { meta?: { changes?: number }; changes?: number };
  if (!(moved?.meta?.changes ?? moved?.changes)) throw new GiftError('That request was already used. Try again.', 409);
  if (req.action === 'add') {
    const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE id=?', [req.release]);
    if (!r || !(await playerView(env, r.id))) throw new GiftError('That release was not found.', 404);
    const have = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_release_shelf WHERE player=? AND removed_at IS NULL AND release<>?', [req.player, req.release]);
    if (Number(have?.n) >= SHELF_MAX) throw new GiftError(`A player keeps up to ${SHELF_MAX} albums. Remove one first.`, 409);
    // A release with a price is added by paying its artist. Once paid it is this player's for good (removing it and
    // adding it again costs nothing), and one already on the shelf from before it had a price simply stays.
    const price = BigInt(r.price ?? 0);
    if (r.edition) {
      const order = await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE release=? AND player=?', [req.release, req.player]);
      const onShelf = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_release_shelf WHERE player=? AND release=? AND removed_at IS NULL', [req.player, req.release]);
      // A copy this player already has (paid, or claimed free) comes back for nothing. Otherwise it is a new copy of the run.
      if (order?.status !== 'paid' && !Number(onShelf?.n)) {
        const pay = await editionOrder(env, r, req.player, price, order, now, chain, (body as { fund?: SlotSubmission }).fund);
        if (pay) return { albums: await shelfOf(env, req.player), archived: await archivedOf(env, req.player), pay };
      }
    } else if (price > 0n) {
      const order = await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE release=? AND player=?', [req.release, req.player]);
      const onShelf = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_release_shelf WHERE player=? AND release=? AND removed_at IS NULL', [req.player, req.release]);
      if (order?.status !== 'paid' && !Number(onShelf?.n)) {
        if (!salesEnabled(env)) throw new GiftError('This album is for sale, and sales are paused right now. Nothing was taken.', 503);
        return { albums: await shelfOf(env, req.player), archived: await archivedOf(env, req.player), pay: await openOrder(env, r, req.player, price, order, now) };
      }
    }
    await run(env, `INSERT INTO radio_release_shelf(player, release, added_at, hidden, removed_at) VALUES(?, ?, ?, 0, NULL)
      ON CONFLICT(player, release) DO UPDATE SET hidden=0, added_at=CASE WHEN removed_at IS NULL THEN added_at ELSE excluded.added_at END, removed_at=NULL`, [req.player, req.release, now]);
  } else if (req.action !== 'list') {
    const sql = req.action === 'remove' ? 'UPDATE radio_release_shelf SET removed_at=? WHERE player=? AND release=? AND removed_at IS NULL'
      : `UPDATE radio_release_shelf SET hidden=${req.action === 'hide' ? 1 : 0} WHERE player=? AND release=? AND removed_at IS NULL`;
    const done = await run(env, sql, req.action === 'remove' ? [now, req.player, req.release] : [req.player, req.release]) as { meta?: { changes?: number }; changes?: number };
    if (!(done?.meta?.changes ?? done?.changes)) {
      // Not on its release shelf: an album it came loaded with, or one in its numbered wallets. Hide and show put it
      // away and bring it back (the rack's archive); it cannot be removed, it was never added.
      if (req.action === 'remove') throw new GiftError('That album is not in this player.', 404);
      const known = await one<{ id: string }>(env, 'SELECT id FROM radio_gift_players WHERE id=?', [req.release]);
      if (!known) throw new GiftError('That album was not found.', 404);
      if (req.action === 'hide') {
        const n = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_rack_archive WHERE player=? AND album<>?', [req.player, req.release]);
        if (Number(n?.n) >= ARCHIVE_MAX) throw new GiftError(`A player can put away up to ${ARCHIVE_MAX.toLocaleString('en-GB')} albums.`, 409);
        await run(env, 'INSERT INTO radio_rack_archive(player, album, archived_at) VALUES(?, ?, ?) ON CONFLICT(player, album) DO UPDATE SET archived_at=excluded.archived_at', [req.player, req.release, now]);
      } else await run(env, 'DELETE FROM radio_rack_archive WHERE player=? AND album=?', [req.player, req.release]);
    }
  }
  // Added or shown: on the rack again, wherever it was put away.
  if (req.action === 'add' || req.action === 'show') await run(env, 'DELETE FROM radio_rack_archive WHERE player=? AND album=?', [req.player, req.release]);
  return { albums: await shelfOf(env, req.player), archived: await archivedOf(env, req.player) };
}

// ---------------------------------------------------------------- giving a copy (claude/player-migration-plan.md)
/**
 * A player gives its copy of an edition to another player: the copy (its order, with its number) and its place on the
 * shelf move to the recipient, and the giver no longer has it. Signed by the giver's own key (the box shows the full
 * recipient first). The edition may have ended since: a copy already made is still a copy. Refused for a copy whose
 * plays sit in an album wallet of the giver's passkey (that wallet cannot move with it), when the recipient already has
 * a copy, or is paying for one. No money moves and nothing on chain changes. Answers with the giver's shelf.
 */
export async function giveCopy(env: ReleaseEnv, body: { request?: GiveRequest; signature?: unknown }, now: number): Promise<{ given: { release: string; number: number | null; to: string }; albums: ShelfItem[]; archived: string[] }> {
  requireOn(env);
  let req: GiveRequest;
  try { req = validateGiveRequest(body?.request as GiveRequest, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyGiveSignature(req, body.signature)) throw new GiftError('That was not signed by this player.', 403);
  await ensureReleaseTables(env);
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE id=?', [req.release]);
  if (!r?.edition) throw new GiftError('Only a copy of an edition can be given.', 404);
  const o = await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE release=? AND player=?', [req.release, req.from]);
  if (o?.status !== 'paid') throw new GiftError('This player has no copy of that album to give.', 404);
  if (Number(o.plays) > 0 && o.plays_to) throw new GiftError('This copy came with plays in an album wallet of this player, and that wallet cannot go with it. It stays here for now.', 409);
  const theirs = await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE release=? AND player=?', [req.release, req.to]);
  if (theirs?.status === 'paid') throw new GiftError('That player already has a copy of this album.', 409);
  if (theirs && (theirs.txid || theirs.status === 'flagged')) throw new GiftError('That player is paying for a copy of this album right now, so it cannot be given one.', 409);
  // Used once: an older (or the same) signed request than this player's last is refused.
  const fresh = await run(env, 'INSERT INTO radio_release_seen(player, issued) VALUES(?, ?) ON CONFLICT(player) DO UPDATE SET issued=excluded.issued WHERE excluded.issued > radio_release_seen.issued', [req.from, req.issued]) as { meta?: { changes?: number }; changes?: number };
  if (!(fresh?.meta?.changes ?? fresh?.changes)) throw new GiftError('That request was already used. Try again.', 409);
  const db = (env as any).DB;
  // One transaction. Everything after the order's move happens only if the copy really is the recipient's now (another
  // give of the same copy at the same moment moves it once; the other changes nothing).
  const isTheirs = "EXISTS(SELECT 1 FROM radio_release_orders WHERE id=? AND player=? AND status='paid')";
  const statements = [
    // An unpaid order of the recipient's holds no money (checked above): it makes way for the copy it is given.
    ...(theirs ? [db.prepare("DELETE FROM radio_release_orders WHERE id=? AND status='pending' AND txid IS NULL").bind(theirs.id)] : []),
    db.prepare("UPDATE radio_release_orders SET player=? WHERE id=? AND player=? AND status='paid'").bind(req.to, o.id, req.from),
    db.prepare(`UPDATE radio_release_shelf SET removed_at=? WHERE player=? AND release=? AND removed_at IS NULL AND ${isTheirs}`).bind(now, req.from, req.release, o.id, req.to),
    db.prepare(`INSERT INTO radio_release_shelf(player, release, added_at, hidden, removed_at) SELECT ?, ?, ?, 0, NULL WHERE ${isTheirs}
      ON CONFLICT(player, release) DO UPDATE SET hidden=0, added_at=excluded.added_at, removed_at=NULL`).bind(req.to, req.release, now, o.id, req.to),
    db.prepare(`DELETE FROM radio_rack_archive WHERE player=? AND album=? AND ${isTheirs}`).bind(req.to, req.release, o.id, req.to),
    db.prepare(`INSERT INTO radio_release_transfers(order_id, release, number, from_player, to_player, at, issued, signature) SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE ${isTheirs}`)
      .bind(o.id, req.release, o.number ?? null, req.from, req.to, now, req.issued, String(body.signature), o.id, req.to)
  ];
  const out = await db.batch(statements) as { meta?: { changes?: number } }[];
  if (!out[theirs ? 1 : 0]?.meta?.changes) throw new GiftError('The copy could not be given: it may have just been given already. Nothing changed.', 409);
  return { given: { release: req.release, number: o.number ? Number(o.number) : null, to: req.to }, albums: await shelfOf(env, req.from), archived: await archivedOf(env, req.from) };
}

// ---------------------------------------------------------------- selling a release (stage 3)
type OrderRow = { id: string; release: string; player: string; artist: string; price: number; status: 'pending' | 'paid' | 'flagged'; txid: string | null; created_at: number; paid_at: number | null; number?: number | null; reserved_until?: number | null; seen_at?: number | null;
  plays?: number | null; plays_to?: string | null; plays_slot?: number | null; plays_binding?: string | null; shares?: string | null };
/** A per-song order's parts (the song holders), as stored. */
const sharesOf = (o: Pick<OrderRow, 'shares'>): { to: string; amount: string }[] | null => {
  if (!o.shares) return null;
  try { const x = JSON.parse(o.shares); return Array.isArray(x) && x.length ? x : null; } catch { return null; }
};
const orderView = (o: OrderRow): OrderView => ({
  order: o.id, release: o.release, to: o.artist, amount: String(BigInt(o.price)), memo: orderMemo(o.id),
  status: o.status === 'paid' ? 'paid' : o.status === 'flagged' ? 'flagged' : o.txid ? 'confirming' : 'pending',
  ...(o.number ? { number: Number(o.number) } : {}), ...(o.reserved_until ? { reservedUntil: Number(o.reserved_until) } : {}),
  ...(sharesOf(o) ? { shares: {
    contract: SEND_MANY, legs: sharesOf(o)!,
    ...(Number(o.plays) > 0 && o.plays_to ? { playsTo: o.plays_to, plays: String(BigInt(o.plays!)), playsMemo: playsMemo(o.id), slot: Number(o.plays_slot) } : {})
  } } : Number(o.plays) > 0 && o.plays_to ? { split: {
    contract: SEND_MANY, artist: o.artist, artistAmount: String(BigInt(o.price) - BigInt(o.plays!)), playsTo: o.plays_to, plays: String(BigInt(o.plays!)),
    playsMemo: playsMemo(o.id), slot: Number(o.plays_slot)
  } } : {})
});
const newOrderId = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');

/**
 * The artist signs a price for their release (0 makes it free again). Only the wallet that made the release can, and
 * an older signed price than the last accepted one is refused. Players that already have the album keep it.
 */
export async function setPrice(env: ReleaseEnv, body: { request?: PriceRequest; signature?: unknown }, now: number): Promise<ReleaseView> {
  requireOn(env);
  if (!salesEnabled(env)) throw new GiftError('Selling releases is not open yet.', 404);
  let req: PriceRequest;
  try { req = validatePriceRequest(body?.request as PriceRequest, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyPriceSignature(req, body.signature)) throw new GiftError('That price was not signed by this wallet.', 403);
  await ensureReleaseTables(env);
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE id=?', [req.release]);
  if (!r) throw new GiftError('That release was not found.', 404);
  if (await compilationOf(env as any, r.id).catch(() => null)) throw new GiftError('An album made from your wallets is free for now: selling one comes later.', 409);
  if (r.artist !== req.artist) throw new GiftError('Only the wallet that made a release can set its price.', 403);
  if (r.edition) throw new GiftError('An edition’s price is set with its sale terms.', 409);
  const done = await run(env, 'UPDATE radio_releases SET price=?, price_issued=? WHERE id=? AND artist=? AND price_issued<?', [Number(req.price), req.issued, req.release, req.artist, req.issued]) as { meta?: { changes?: number }; changes?: number };
  if (!(done?.meta?.changes ?? done?.changes)) throw new GiftError('That request was already used. Sign a new one.', 409);
  return releaseView(env, req.release);
}

/** The order for this player and release: the one already open (at the price it was opened at once a payment is on its way), or a new one. */
async function openOrder(env: ReleaseEnv, r: ReleaseRow, player: string, price: bigint, existing: OrderRow | null, now: number): Promise<OrderView> {
  if (existing) {
    if (!existing.txid && BigInt(existing.price) !== price) await run(env, "UPDATE radio_release_orders SET price=? WHERE id=? AND status='pending' AND txid IS NULL", [Number(price), existing.id]);
    return orderView((await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE id=?', [existing.id]))!);
  }
  const id = newOrderId();
  await run(env, "INSERT OR IGNORE INTO radio_release_orders(id, release, player, artist, price, status, created_at) VALUES(?, ?, ?, ?, ?, 'pending', ?)", [id, r.id, player, r.artist, Number(price), now]);
  return orderView((await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE release=? AND player=?', [r.id, player]))!);
}

/** An order as anyone holding its id may see it: where to pay, how much, the memo, and whether it is paid. */
export async function orderStatus(env: ReleaseEnv, id: unknown): Promise<OrderView> {
  requireOn(env);
  if (!isOrderId(id)) throw new GiftError('Unknown order.', 404);
  await ensureReleaseTables(env);
  const o = await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE id=?', [id]);
  if (!o) throw new GiftError('Unknown order.', 404);
  return orderView(o);
}

/**
 * Looks for an order's payment on chain: by the transaction id when given, else by the memo among the artist's recent
 * deposits. The payment may come from any wallet; what must match is the artist, the memo and at least the price.
 * Only a CONFIRMED match puts the album in the player (in one transaction with marking the order paid). A paid order
 * stays paid whatever happens to the price or to sales afterwards.
 */
export async function orderPaid(env: ReleaseEnv, body: { order?: unknown; txid?: unknown }, chain: Pick<GiftChain, 'transfer' | 'inbound' | 'splitPayment' | 'splitPaymentsTo'>, now: number): Promise<OrderView> {
  requireOn(env);
  if (!isOrderId(body?.order)) throw new GiftError('Unknown order.', 404);
  let txid: string | null = null;
  if (body.txid !== undefined && body.txid !== null && body.txid !== '') {
    txid = typeof body.txid === 'string' ? '0x' + body.txid.replace(/^0x/, '').toLowerCase() : '';
    if (!/^0x[0-9a-f]{64}$/.test(txid)) throw new GiftError('Transaction id required.', 400);
  }
  await ensureReleaseTables(env);
  const o = await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE id=?', [body.order]);
  if (!o) throw new GiftError('Unknown order.', 404);
  if (o.status === 'paid' || o.status === 'flagged') return orderView(o);
  if (sharesOf(o) || (Number(o.plays) > 0 && o.plays_to)) return splitPaid(env, o, txid, chain, now);
  const memo = orderMemo(o.id);
  const matches = (t: ChainTransfer) => t.recipient === o.artist && t.memo === memo && t.amount >= BigInt(o.price);
  let t: (ChainTransfer & { txid: string }) | null = null;
  const known = txid ?? o.txid;
  try {
    if (known) { const x = await chain.transfer(known); t = x ? { ...x, txid: known } : null; }
    else t = (await chain.inbound(o.artist)).find((x) => matches(x) && (x.status === 'success' || x.status === 'pending')) ?? null;
  } catch { throw new GiftError('The payment could not be looked up right now. Nothing is lost: try again shortly.', 503); }
  if (!t) return orderView(o); // not seen yet
  if (!matches(t)) throw new GiftError(`That transaction does not pay this order (it needs the memo “${memo}”, the artist’s address and at least ${stxText(BigInt(o.price))} STX).`, 400);
  if (t.status === 'aborted' || t.status === 'dropped') {
    await run(env, "UPDATE radio_release_orders SET txid=NULL WHERE id=? AND status='pending' AND txid=?", [o.id, t.txid]);
    throw new GiftError('That payment did not go through. Nothing was taken; try again.', 400);
  }
  if (o.txid !== t.txid) await run(env, "UPDATE radio_release_orders SET txid=?, seen_at=COALESCE(seen_at, ?) WHERE id=? AND status='pending'", [t.txid, now, o.id]);
  if (t.status === 'pending') return orderView({ ...o, txid: t.txid });
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE id=?', [o.release]);
  if (r?.edition) return confirmEditionOrder(env, r, { ...o, txid: t.txid, seen_at: o.seen_at ?? now }, now);
  const db = (env as any).DB;
  await db.batch([
    db.prepare("UPDATE radio_release_orders SET status='paid', paid_at=?, txid=? WHERE id=? AND status='pending'").bind(now, t.txid, o.id),
    db.prepare(`INSERT INTO radio_release_shelf(player, release, added_at, hidden, removed_at) VALUES(?, ?, ?, 0, NULL)
      ON CONFLICT(player, release) DO UPDATE SET hidden=0, added_at=CASE WHEN removed_at IS NULL THEN added_at ELSE excluded.added_at END, removed_at=NULL`).bind(o.player, o.release, now)
  ]);
  return orderView({ ...o, status: 'paid', txid: t.txid });
}

/**
 * A copy with plays included is paid by ONE send-many call (claude/album-onboarding-sales-plan.md): exactly two legs,
 * the artist's share to the artist with the order's memo, and the plays share to the album wallet fixed on the order
 * with its own memo. The contract makes both transfers or neither, so a successful call is the whole payment.
 */
export function splitMatches(o: Pick<OrderRow, 'id' | 'artist' | 'price' | 'plays' | 'plays_to' | 'shares'>, p: SplitPayment): boolean {
  if (p.contract !== SEND_MANY || p.fn !== 'send-many') return false;
  const parts = sharesOf(o);
  if (parts) {
    // Per song: exactly the stored parts with the order's memo, then the plays (when included), and nothing else.
    const plays = BigInt(o.plays ?? 0);
    const want = [...parts.map((x) => ({ to: x.to, ustx: BigInt(x.amount), memo: orderMemo(o.id) })), ...(plays > 0n && o.plays_to ? [{ to: o.plays_to, ustx: plays, memo: playsMemo(o.id) }] : [])];
    return p.legs.length === want.length && want.every((w, i) => p.legs[i].to === w.to && p.legs[i].ustx === w.ustx && p.legs[i].memo === w.memo)
      && want.reduce((a, w) => a + w.ustx, 0n) === BigInt(o.price);
  }
  if (p.legs.length !== 2) return false;
  const [a, b] = p.legs, plays = BigInt(o.plays ?? 0);
  return a.to === o.artist && a.ustx === BigInt(o.price) - plays && a.memo === orderMemo(o.id)
    && b.to === o.plays_to && b.ustx === plays && b.memo === playsMemo(o.id);
}

async function splitPaid(env: ReleaseEnv, o: OrderRow, txid: string | null, chain: Pick<GiftChain, 'splitPayment' | 'splitPaymentsTo'>, now: number): Promise<OrderView> {
  if (!chain.splitPayment || !chain.splitPaymentsTo) throw new GiftError('The payment could not be looked up right now. Nothing is lost: try again shortly.', 503);
  let p: (SplitPayment & { txid: string }) | null = null;
  const known = txid ?? o.txid;
  try {
    if (known) { const x = await chain.splitPayment(known); p = x ? { ...x, txid: known } : null; }
    // A payment whose txid never reached us: the album wallet is brand new, so its own history is short (per song
    // without plays: the first holder's recent history).
    else p = (await chain.splitPaymentsTo(o.plays_to ?? sharesOf(o)![0].to)).find((x) => splitMatches(o, x) && (x.status === 'success' || x.status === 'pending')) ?? null;
  } catch (e) {
    if (e instanceof GiftError && e.status === 400) throw new GiftError('That transaction does not pay this order.', 400);
    throw new GiftError('The payment could not be looked up right now. Nothing is lost: try again shortly.', 503);
  }
  if (!p) return orderView(o);
  if (!splitMatches(o, p)) throw new GiftError(sharesOf(o)
    ? `That transaction does not pay this order (it needs one payment of ${stxText(BigInt(o.price))} STX, split between the song holders${Number(o.plays) > 0 ? ' and your album wallet' : ''} exactly as the order says).`
    : `That transaction does not pay this order (it needs one payment of ${stxText(BigInt(o.price))} STX: ${stxText(BigInt(o.price) - BigInt(o.plays ?? 0))} to the artist and ${stxText(BigInt(o.plays ?? 0))} into your album wallet).`, 400);
  if (p.status === 'aborted' || p.status === 'dropped') {
    await run(env, "UPDATE radio_release_orders SET txid=NULL WHERE id=? AND status='pending' AND txid=?", [o.id, p.txid]);
    throw new GiftError('That payment did not go through. Nothing was taken; try again.', 400);
  }
  if (o.txid !== p.txid) await run(env, "UPDATE radio_release_orders SET txid=?, seen_at=COALESCE(seen_at, ?) WHERE id=? AND status='pending'", [p.txid, now, o.id]);
  if (p.status === 'pending') return orderView({ ...o, txid: p.txid });
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE id=?', [o.release]);
  if (!r?.edition) throw new GiftError('That edition was not found.', 404);
  const done = await confirmEditionOrder(env, r, { ...o, txid: p.txid, seen_at: o.seen_at ?? now }, now);
  // Paid and numbered: its album wallet now holds the album, in the buyer's player, like a copy sent with plays.
  if (done.status === 'paid' && Number(o.plays) > 0 && o.plays_to) await albumArrived(env, r, o, p, now);
  return done;
}

/**
 * The bought copy's album wallet joins the buyer's player: bound to their passkey (credit and returns follow it) and
 * listed with their albums as a numbered wallet that plays only this album (radio_gifts, source 'sale'; the plays came
 * from the buyer, so whatever is left over returns to whoever paid). Written once; repeating it changes nothing.
 */
async function albumArrived(env: ReleaseEnv, r: ReleaseRow, o: OrderRow, p: SplitPayment & { txid: string }, now: number) {
  const b = JSON.parse(o.plays_binding ?? 'null') as (SlotSubmission & { root: string; slot: number; address: string }) | null;
  if (!b) return;
  await ensureSlotTable(env);
  const content = JSON.parse(r.edition!) as EditionContent;
  const db = (env as any).DB;
  await db.batch([
    db.prepare(`INSERT OR IGNORE INTO radio_listening_slots(address, root, slot, issued, root_signature, slot_signature, created_at) VALUES(?, ?, ?, ?, ?, ?, ?)`)
      .bind(b.address, b.root, b.slot, b.issued, b.rootSignature, b.slotSignature, now),
    db.prepare(`INSERT OR IGNORE INTO radio_gifts(id, code_hash, amount, source, gifter, label, status, created_at, expires_at, claimed_by, claim_txid, claimed_at, updated_at, player_id, root, slot)
      VALUES(?, ?, ?, 'sale', ?, ?, 'claimed', ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(`sale-${o.id}`, `sale:${o.id}`, Number(o.plays), p.sender, editionLabel(content).slice(0, 80), now, now, b.address, p.txid, now, now, r.id, b.root, b.slot)
  ]);
}

// ---------------------------------------------------------------- editions (claude/editions-design.md)
/** How long an order holds its place in an edition while it is paid for. */
export const RESERVE_MS = 30 * 60_000;
const CORE = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3';

/**
 * Who holds each of these inscriptions must be `artist`, right now. A chain that cannot answer is "try again", never "yes".
 * `what` names the piece in the message (song, cover, artwork).
 */
async function requireHeld(chain: Pick<GiftChain, 'ownerOf'>, artist: string, pieces: { id: number; what: string }[], allowed?: ReadonlySet<string>): Promise<Map<number, string>> {
  const out = new Map<number, string>();
  for (let i = 0; i < pieces.length; i += 8) {
    let held: (readonly [{ id: number; what: string }, string | null])[];
    try { held = await Promise.all(pieces.slice(i, i + 8).map(async (p) => [p, await chain.ownerOf(p.id)] as const)); }
    catch { throw new GiftError('Who holds these could not be read from the chain right now. Nothing was made: try again shortly.', 503); }
    for (const [p, holder] of held) {
      if (holder && (holder === artist || allowed?.has(holder))) { out.set(p.id, holder); continue; }
      throw new GiftError(allowed && allowed.size > 1
        ? `The ${p.what} #${p.id} is not held by this player or any wallet under it. An edition can only be made from what your wallets hold.`
        : `The ${p.what} #${p.id} is not held by this player. An edition can only be made by whoever holds every song, the cover and every artwork in it.`, 403);
    }
  }
  return out;
}

/** The artwork (and audio) inscriptions the songs draw on: their image and audio dependencies in Xtrata's index. */
async function artOf(env: ReleaseEnv, tracks: number[]): Promise<number[]> {
  const marks = tracks.map(() => '?').join(',');
  let indexed: { token_id: number }[], deps: { dependency_id: number }[];
  try {
    indexed = await rows(env, `SELECT token_id FROM inscription_index WHERE contract=? AND token_id IN (${marks})`, [CORE, ...tracks]);
    deps = await rows(env, `SELECT DISTINCT d.dependency_id FROM inscription_dependencies d JOIN inscription_index i ON i.contract=d.contract AND i.token_id=d.dependency_id
      WHERE d.contract=? AND d.child_id IN (${marks}) AND (i.mime LIKE 'image/%' OR i.mime LIKE 'audio/%')`, [CORE, ...tracks]);
  } catch { throw new GiftError('Xtrata’s index could not be read right now. Nothing was made: try again shortly.', 503); }
  const seen = new Set(indexed.map((x) => Number(x.token_id)));
  const missing = tracks.find((id) => !seen.has(id));
  if (missing !== undefined) throw new GiftError(`Song #${missing} is not in Xtrata’s index yet, so its artwork cannot be checked. Try again in a few minutes.`, 503);
  return [...new Set(deps.map((x) => Number(x.dependency_id)))].filter((id) => !tracks.includes(id)).sort((a, b) => a - b);
}

/** Running lengths the record shop has learnt (its own table); a song it has not timed yet is left out. */
async function lengthsOf(env: ReleaseEnv, tracks: number[]): Promise<Map<number, number>> {
  try {
    const got = await rows<{ token_id: number; seconds: number }>(env, `SELECT token_id, seconds FROM shop_song_lengths WHERE token_id IN (${tracks.map(() => '?').join(',')})`, tracks);
    return new Map(got.map((x) => [Number(x.token_id), Number(x.seconds)]));
  } catch { return new Map(); }
}

/** What the server works out for a draft: which edition it would be, its kind and its artwork. Checks songs and holders. */
async function derive(env: ReleaseEnv, d: EditionDraft, deps: GiftDeps): Promise<Pick<EditionContent, 'editionNo' | 'kind' | 'art'>> {
  const wanted = [...new Set(d.tracks)];
  let songs = await catalogueSongs(env, wanted);
  const unseen = wanted.filter((n) => !songs.has(n));
  if (unseen.length && deps.checkSongs) { await deps.checkSongs(unseen); songs = await catalogueSongs(env, wanted); }
  const notSong = wanted.find((n) => !songs.has(n));
  if (notSong !== undefined) throw new GiftError(`#${notSong} is not a ready song in the radio catalogue.`, 400);
  if (wanted.every((n) => songs.get(n)!.hidden)) throw new GiftError('An edition needs at least one song that is not a hidden track.', 400);
  const art = (await artOf(env, d.tracks)).filter((id) => id !== d.cover);
  // Songs, cover and artwork may be held by any wallet under the player (claude/listener-umbrella-plan.md, stage 4):
  // joining was that wallet's permission. Songs from another wallet mean the edition is paid per song.
  const allowed = new Set(await listenerWallets(env as any, d.artist));
  const holders = await requireHeld(deps.chain, d.artist, [
    ...d.tracks.map((id) => ({ id, what: 'song' })), ...(d.tracks.includes(d.cover) ? [] : [{ id: d.cover, what: 'cover' }]), ...art.map((id) => ({ id, what: 'artwork' }))
  ], allowed);
  if (d.payout !== 'per-song' && d.tracks.some((id) => holders.get(id) !== d.artist))
    throw new GiftError('Some of these songs are in your other wallets: an edition like that is paid per song. Check it and sign again.', 400);
  const lengths = await lengthsOf(env, d.tracks);
  const last = await one<{ n: number | null }>(env, 'SELECT MAX(edition_no) AS n FROM radio_releases WHERE artist=? AND title_key=? AND format=?', [d.artist, titleKey(d.title), d.format]);
  return { editionNo: (Number(last?.n) || 0) + 1, kind: kindOf(d.tracks.map((id) => lengths.get(id))), art };
}

/** Step one of making an edition: the full content for the artist to read and sign (nothing is stored). */
export async function prepareEdition(env: ReleaseEnv, body: { draft?: EditionDraft }, deps: GiftDeps): Promise<{ content: Omit<EditionContent, 'issued'>; name: string }> {
  requireOn(env);
  let d: EditionDraft;
  try { d = validateDraft(body?.draft as EditionDraft); } catch (e) { throw new GiftError((e as Error).message, 400); }
  await ensureReleaseTables(env);
  const more = await derive(env, d, deps);
  return { content: { ...d, explicit: d.explicit ?? [], notes: d.notes ?? {}, ...more }, name: editionName(more.editionNo) };
}

/**
 * Step two: the signed content and its first sale terms. Everything the server worked out is worked out again and
 * must match what was signed; songs, cover and artwork must still be held. Then it is stored, fixed for good.
 */
export async function createEdition(env: ReleaseEnv, body: { content?: EditionContent; signature?: unknown; terms?: TermsRequest; termsSignature?: unknown }, deps: GiftDeps): Promise<ReleaseView> {
  requireOn(env);
  let c: EditionContent, t: TermsRequest;
  try { c = validateContent(body?.content as EditionContent, deps.now); t = validateTerms(body?.terms as TermsRequest, deps.now); }
  catch (e) { throw new GiftError((e as Error).message, 400); }
  const hash = contentHash(c);
  if (!verifyContentSignature(c, body.signature)) throw new GiftError('That edition was not signed by this player.', 403);
  if (t.artist !== c.artist || t.edition !== hash) throw new GiftError('Those sale terms are for a different edition.', 400);
  if (t.status === 'ended') throw new GiftError('A new edition starts on sale or paused.', 400);
  if (!verifyTermsSignature(t, body.termsSignature)) throw new GiftError('Those sale terms were not signed by this player.', 403);
  playsAllowed(env, t);
  await ensureReleaseTables(env);
  const recent = await one<{ n: number }>(env, 'SELECT COUNT(*) AS n FROM radio_releases WHERE artist=? AND created_at>?', [c.artist, deps.now - 86_400_000]);
  if (Number(recent?.n) >= RELEASES_PER_DAY) throw new GiftError('That is a lot of releases for one day. Try again tomorrow.', 429);
  const again = await derive(env, c, deps);
  if (again.editionNo !== c.editionNo) throw new GiftError(`This would now be the ${editionName(again.editionNo)} of that title on ${FORMAT_NAME[c.format]}. Check it and sign again.`, 409);
  if (again.kind !== c.kind || again.art.join(',') !== c.art.join(',')) throw new GiftError('Something about these songs changed since you started. Check the edition and sign again.', 409);
  const def: PlayerDefinition = { title: c.title, subtitle: `${editionName(c.editionNo)} · ${FORMAT_NAME[c.format]}`, tracks: c.tracks, cover: c.cover, ...(c.explicit.length ? { explicit: c.explicit } : {}) };
  const made = await storePlayer(env, def, c.artist, hash, deps, new Set(await listenerWallets(env as any, c.artist)));
  const stored = await one<{ owner: string }>(env, 'SELECT owner FROM radio_gift_players WHERE id=?', [made.id]);
  if (made.existing || stored?.owner !== c.artist) throw new GiftError('That edition already exists.', 409);
  try {
    await run(env, `INSERT INTO radio_releases(id, artist, created_at, price, price_issued, edition, content_hash, content_sig, terms_sig, size, status, in_shop, title_key, format, edition_no, plays_share)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [made.id, c.artist, deps.now, Number(t.price), t.issued, JSON.stringify(c), hash, body.signature, body.termsSignature, c.size, t.status, t.inShop ? 1 : 0, titleKey(c.title), c.format, c.editionNo, Number(t.plays ?? 0)]);
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String((e as Error)?.message ?? e))) throw new GiftError('Another edition of this title and format was made a moment ago. Check it and sign again.', 409);
    throw e;
  }
  return releaseView(env, made.id);
}

/** Terms with plays included only while that way of selling is open (it needs the split payment to buy). */
function playsAllowed(env: ReleaseEnv, t: TermsRequest) {
  if (t.plays && t.plays !== '0' && !playsSalesEnabled(env)) throw new GiftError('Selling with plays included opens soon. Sign it as the album only for now.', 409);
}

/** New sale terms for an edition: price, on sale / paused / ended, in the shop. Ended is for good. */
export async function setTerms(env: ReleaseEnv, body: { request?: TermsRequest; signature?: unknown }, chain: Pick<GiftChain, 'ownerOf'>, now: number): Promise<ReleaseView> {
  requireOn(env);
  let t: TermsRequest;
  try { t = validateTerms(body?.request as TermsRequest, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (!verifyTermsSignature(t, body.signature)) throw new GiftError('Those sale terms were not signed by this player.', 403);
  playsAllowed(env, t);
  await ensureReleaseTables(env);
  const r = await one<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE content_hash=?', [t.edition]);
  if (!r) throw new GiftError('That edition was not found.', 404);
  if (r.artist !== t.artist) throw new GiftError('Only the player that made an edition can set its terms.', 403);
  if (r.status === 'ended') throw new GiftError('This edition has ended for good.', 409);
  if (t.status === 'on-sale' && !perSong(r)) await stillHeld(env, r, chain, now);
  const sold = await one<{ n: number }>(env, "SELECT COUNT(*) AS n FROM radio_release_orders WHERE release=? AND status='paid'", [r.id]);
  const status: EditionStatus = Number(sold?.n) >= Number(r.size) ? 'ended' : t.status;
  const reason = status !== 'ended' ? null : t.status === 'ended' ? 'artist' : 'sold-out';
  const done = await run(env, `UPDATE radio_releases SET price=?, price_issued=?, status=?, ended_reason=?, in_shop=?, terms_sig=?, plays_share=? WHERE id=? AND artist=? AND price_issued<? AND status<>'ended'`,
    [Number(t.price), t.issued, status, reason, t.inShop ? 1 : 0, body.signature, Number(t.plays ?? 0), r.id, r.artist, t.issued]) as { meta?: { changes?: number }; changes?: number };
  if (!(done?.meta?.changes ?? done?.changes)) throw new GiftError('Those terms were already used, or newer ones were signed. Sign again.', 409);
  return releaseView(env, r.id);
}

/** An edition paid per song (stage 4): its share follows each master, so it never ends because a master moved. */
const perSong = (r: ReleaseRow) => { try { return (JSON.parse(r.edition ?? 'null') as EditionContent | null)?.payout === 'per-song'; } catch { return false; } };

/**
 * The parts of a per-song sale, read from the chain now: each song's share goes to whoever holds it (decision 12,
 * claude/listener-umbrella-plan.md). A song held by a contract (listed on a marketplace) pauses sales until it is back
 * in a wallet (decision 13): a share is never paid to a contract. A chain that cannot answer is "try again".
 */
async function sharesFor(r: ReleaseRow, price: bigint, plays: bigint, chain: Pick<GiftChain, 'ownerOf'> | undefined): Promise<{ to: string; amount: string }[]> {
  if (!chain) throw new GiftError('Sales are unavailable right now. Try again shortly.', 503);
  const c = JSON.parse(r.edition!) as EditionContent;
  const holders: string[] = [];
  for (let i = 0; i < c.tracks.length; i += 8) {
    let part: (string | null)[];
    try { part = await Promise.all(c.tracks.slice(i, i + 8).map((id) => chain.ownerOf(id))); }
    catch { throw new GiftError('Who holds this edition’s songs could not be read right now. Nothing was taken: try again shortly.', 503); }
    for (const [j, h] of part.entries()) {
      if (!h || !isMainnetStandardAddress(h)) throw new GiftError(`Song #${c.tracks[i + j]} of this edition is listed for sale on a marketplace right now, so sales are paused until it is back in a wallet. Nothing was taken.`, 409);
      holders.push(h);
    }
  }
  try { return perSongShares(price, plays, holders, r.artist).map((x) => ({ to: x.to, amount: x.amount.toString() })); }
  catch (e) { throw new GiftError((e as Error).message, 409); }
}

/** The edition's maker must still hold every one of its songs. If not, the edition ends for good (master-moved). */
async function stillHeld(env: ReleaseEnv, r: ReleaseRow, chain: Pick<GiftChain, 'ownerOf'> | undefined, now: number) {
  if (!chain) throw new GiftError('Sales are unavailable right now. Try again shortly.', 503);
  const c = JSON.parse(r.edition!) as EditionContent;
  for (const id of c.tracks) {
    let holder: string | null;
    try { holder = await chain.ownerOf(id); } catch { throw new GiftError('Who holds this edition’s songs could not be read right now. Nothing was taken: try again shortly.', 503); }
    if (holder !== r.artist) {
      await run(env, "UPDATE radio_releases SET status='ended', ended_reason='master-moved' WHERE id=? AND status<>'ended'", [r.id]);
      void now;
      throw new GiftError('This edition has ended: its artist no longer holds all of its songs.', 409);
    }
  }
}

/**
 * A new copy of an edition for this player. Free: claimed at once, with the next number. Priced: an order that holds a
 * place for 30 minutes while it is paid. Refused when the edition is not on sale, its maker no longer holds the songs,
 * or every copy is sold or held by an order. Returns the order to pay, or null when the copy was claimed free.
 */
/**
 * The buyer's album wallet for a copy with plays included: a numbered wallet of their passkey (both keys signed the
 * proof), not used by anything yet. Its number and address are fixed on the order, so the payment's second leg can only
 * ever be checked against that wallet.
 */
async function albumWallet(env: ReleaseEnv, player: string, fund: SlotSubmission | undefined, now: number) {
  if (!fund) throw new GiftError('This edition comes with plays: your player needs a wallet for it. Unlock your player and try again.', 400);
  let b: ReturnType<typeof checkSlotBinding>;
  try { b = checkSlotBinding(fund, now); } catch (e) { throw new GiftError((e as Error).message, 400); }
  if (b.root !== player) throw new GiftError('That wallet is not one of your player\'s.', 400);
  await ensureSlotTable(env);
  const gifted = await one<{ id: string }>(env, "SELECT id FROM radio_gifts WHERE claimed_by=? OR (root=? AND slot=?) LIMIT 1", [b.address, b.root, b.slot]);
  const ordered = await one<{ id: string }>(env, "SELECT id FROM radio_release_orders WHERE plays_to=? OR (player=? AND plays_slot=?) LIMIT 1", [b.address, player, b.slot]);
  if (gifted || ordered) throw new GiftError('That wallet number was just taken. Trying the next one…', 409);
  return { slot: b.slot, address: b.address, binding: JSON.stringify({ ...b, rootSignature: fund.rootSignature, slotSignature: fund.slotSignature }) };
}

async function editionOrder(env: ReleaseEnv, r: ReleaseRow, player: string, price: bigint, existing: OrderRow | null, now: number, chain?: Pick<GiftChain, 'ownerOf'>, fund?: SlotSubmission): Promise<OrderView | null> {
  if (r.status === 'ended') throw new GiftError(r.ended_reason === 'sold-out' ? 'This edition is sold out.' : 'This edition has ended.', 409);
  if (r.status === 'paused') throw new GiftError('Sales of this edition are paused right now.', 409);
  // Plays included: bought with one payment that also funds a new album wallet in the buyer's player.
  const plays = BigInt(r.plays_share ?? 0);
  if (plays > 0n && !playsSalesEnabled(env)) throw new GiftError('This edition comes with plays included. Buying it opens soon.', 409);
  // A copy with plays needs its album wallet on the order (an order made before it had one gets it now).
  const wallet = plays > 0n && !(existing?.plays_to) ? await albumWallet(env, player, fund, now) : null;
  // Paid per song (stage 4): the holders' parts, read now; fixed on the order once its place is taken.
  const shares = perSong(r) && price > 0n && !existing?.txid ? JSON.stringify(await sharesFor(r, price, plays, chain)) : null;
  if (existing && (existing.txid || Number(existing.reserved_until) > now)) {
    // Not paid yet: it follows the price and plays share; an order with a payment on its way keeps what it was.
    if (!existing.txid && (BigInt(existing.price) !== price || BigInt(existing.plays ?? 0) !== plays || wallet || (shares && shares !== existing.shares)))
      await run(env, "UPDATE radio_release_orders SET price=?, plays=?, plays_to=COALESCE(?, plays_to), plays_slot=COALESCE(?, plays_slot), plays_binding=COALESCE(?, plays_binding), shares=COALESCE(?, shares) WHERE id=? AND status='pending' AND txid IS NULL",
        [Number(price), Number(plays), wallet?.address ?? null, wallet?.slot ?? null, wallet?.binding ?? null, shares, existing.id]);
    return orderView((await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE id=?', [existing.id]))!);
  }
  if (price > 0n && !salesEnabled(env)) throw new GiftError('This edition is for sale, and sales are paused right now. Nothing was taken.', 503);
  if (!perSong(r)) await stillHeld(env, r, chain, now);
  const taken = await one<{ paid: number; live: number }>(env,
    `SELECT SUM(status='paid') AS paid, SUM(${LIVE} AND player<>?) AS live FROM radio_release_orders WHERE release=?`, [now, player, r.id]);
  if ((Number(taken?.paid) || 0) + (Number(taken?.live) || 0) >= Number(r.size)) throw new GiftError(Number(taken?.paid) >= Number(r.size) ? 'This edition is sold out.' : 'Every copy left is being paid for right now. Try again in a little while.', 409);
  if (price === 0n) {
    // Free: the next number straight away, in one statement so two claims can never share a number.
    const id = existing?.id ?? newOrderId();
    const db = (env as any).DB;
    const claim = existing
      ? db.prepare(`UPDATE radio_release_orders SET status='paid', price=0, paid_at=?, number=(SELECT COALESCE(MAX(number),0)+1 FROM radio_release_orders WHERE release=?) WHERE id=? AND status='pending'`).bind(now, r.id, id)
      : db.prepare(`INSERT INTO radio_release_orders(id, release, player, artist, price, status, created_at, paid_at, number)
          SELECT ?, ?, ?, ?, 0, 'paid', ?, ?, COALESCE(MAX(number),0)+1 FROM radio_release_orders WHERE release=?`).bind(id, r.id, player, r.artist, now, now, r.id);
    try {
      await db.batch([claim, db.prepare(`INSERT INTO radio_release_shelf(player, release, added_at, hidden, removed_at) VALUES(?, ?, ?, 0, NULL)
        ON CONFLICT(player, release) DO UPDATE SET hidden=0, removed_at=NULL`).bind(player, r.id, now)]);
    } catch (e) { if (/UNIQUE|constraint/i.test(String((e as Error)?.message ?? e))) throw new GiftError('Someone claimed a copy at the same moment. Try again.', 409); throw e; }
    await endIfSoldOut(env, r);
    return null;
  }
  if (existing) {
    await run(env, "UPDATE radio_release_orders SET price=?, reserved_until=?, artist=?, plays=?, plays_to=COALESCE(?, plays_to), plays_slot=COALESCE(?, plays_slot), plays_binding=COALESCE(?, plays_binding), shares=? WHERE id=? AND status='pending' AND txid IS NULL",
      [Number(price), now + RESERVE_MS, r.artist, Number(plays), wallet?.address ?? null, wallet?.slot ?? null, wallet?.binding ?? null, shares, existing.id]);
    return orderView((await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE id=?', [existing.id]))!);
  }
  const id = newOrderId();
  await run(env, "INSERT OR IGNORE INTO radio_release_orders(id, release, player, artist, price, status, created_at, reserved_until, plays, plays_to, plays_slot, plays_binding, shares) VALUES(?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?)",
    [id, r.id, player, r.artist, Number(price), now, now + RESERVE_MS, Number(plays), wallet?.address ?? null, wallet?.slot ?? null, wallet?.binding ?? null, shares]);
  return orderView((await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE release=? AND player=?', [r.id, player]))!);
}

async function endIfSoldOut(env: ReleaseEnv, r: ReleaseRow) {
  await run(env, `UPDATE radio_releases SET status='ended', ended_reason='sold-out' WHERE id=? AND status<>'ended'
    AND (SELECT COUNT(*) FROM radio_release_orders WHERE release=? AND status='paid') >= size`, [r.id, r.id]);
}

/**
 * A confirmed payment for an edition's order. It gets the next number if there is still room for it: always when its
 * place was still held when the payment was first seen; otherwise only if the copies paid for and the places others
 * hold leave room. Without room the order is flagged (the buyer and the artist are told; the artist refunds).
 */
async function confirmEditionOrder(env: ReleaseEnv, r: ReleaseRow, o: OrderRow, now: number): Promise<OrderView> {
  const held = Number(o.reserved_until) >= Number(o.seen_at);
  const taken = await one<{ paid: number; live: number }>(env,
    `SELECT SUM(status='paid') AS paid, SUM(${LIVE} AND id<>?) AS live FROM radio_release_orders WHERE release=?`, [now, o.id, r.id]);
  const paid = Number(taken?.paid) || 0, live = Number(taken?.live) || 0, size = Number(r.size);
  const db = (env as any).DB;
  if (paid >= size || (!held && paid + live >= size)) {
    await run(env, "UPDATE radio_release_orders SET status='flagged', txid=? WHERE id=? AND status='pending'", [o.txid, o.id]);
    return orderView({ ...o, status: 'flagged' });
  }
  for (let attempt = 0; ; attempt++) {
    try {
      await db.batch([
        db.prepare(`UPDATE radio_release_orders SET status='paid', paid_at=?, txid=?, number=(SELECT COALESCE(MAX(number),0)+1 FROM radio_release_orders WHERE release=?) WHERE id=? AND status='pending'`).bind(now, o.txid, r.id, o.id),
        db.prepare(`INSERT INTO radio_release_shelf(player, release, added_at, hidden, removed_at) VALUES(?, ?, ?, 0, NULL)
          ON CONFLICT(player, release) DO UPDATE SET hidden=0, added_at=CASE WHEN removed_at IS NULL THEN added_at ELSE excluded.added_at END, removed_at=NULL`).bind(o.player, o.release, now)
      ]);
      break;
    } catch (e) { if (attempt < 2 && /UNIQUE|constraint/i.test(String((e as Error)?.message ?? e))) continue; throw e; }
  }
  await endIfSoldOut(env, r);
  return orderView((await one<OrderRow>(env, 'SELECT * FROM radio_release_orders WHERE id=?', [o.id]))!);
}

/** Every edition in the shop, as the record shop reads it (functions/lib/shop-catalogue.ts and GET /radio/release/shop). */
export async function shopEditions(env: ReleaseEnv): Promise<ReleaseView[]> {
  if (!releasesEnabled(env)) return [];
  await ensureReleaseTables(env);
  const list = await rows<ReleaseRow>(env, 'SELECT * FROM radio_releases WHERE edition IS NOT NULL AND in_shop=1 ORDER BY created_at DESC LIMIT 500');
  const out: ReleaseView[] = [];
  for (const r of list) { const v = await view(env, r); if (v) out.push(v); }
  return out;
}
