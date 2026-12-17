/**
 * Radio pay-per-play controller (runs on xtrata.xyz, holds NO key material).
 *
 * Walks a listener from "turn on" to their first confirmed paid play, then lets them pay
 * automatically for each song listened to for 30 seconds. The key lives only in the listening wallet frame on its
 * own origin; this side reads the chain, broadcasts what the frame signed, and keeps a
 * public history. Music always keeps playing: any failure means that start plays free.
 */
import { addressToString, deserializeTransaction, cvToJSON } from '@stacks/transactions';
import { isMainnetStandardAddress, linkData, type LinkRequest } from '../lib/listening-wallet/link';
import { type FunderResult } from '../lib/listening-wallet/funder';
import { buildLedger, excessTarget, planReturns, type History, type LedgerPart, type ReturnStep } from '../lib/listening-wallet/ledger';
import type { PlayerView } from '../lib/listening-wallet/gift-players';
import {
  balanceState, costPerPlay, stx, DEFAULT_PLAY_FEE, DEFAULT_RETURN_FEE, fundingAllowance, LIKE_FEE, LIKE_FEE_OLD, LIKES_FLOAT, playsCovered, RESERVE, TARGET,
  type BalanceState, type ReturnMode
} from '../lib/listening-wallet/policy';
import { AWARDS_CONTRACT, purchaseSharesFee, RADIO_CORE_INDEX } from '../lib/listening-wallet/tx';
import { sharesLegs, type SharesView } from '../lib/music-releases/release';
import type { SendRecordResult, SignCompilationParams, SignCompilationResult, SignListenerParams, SignListenerResult, SignAwardResult, SignEditionParams, SignEditionResult, SignEditionStatementParams, SignEditionStatementResult, SignGiveParams, SignGiveResult, SignShelfResult } from '../lib/listening-wallet/messages';
import type { BackupProofResult, BindSlotResult, MoveResult, SignPurchaseParams, SignPurchaseResult, OpenSlotResult, ReturnResult, SessionSummary, SignedResult, StatusResult, TermsParams } from '../lib/listening-wallet/messages';
import type { Entry } from '../radio-test-wallet/model';

export interface GateConfig {
  enabled: boolean;
  allowed: boolean;
  /** True only on the dedicated pay-per-play radio host; elsewhere the panel points there. */
  here: boolean;
  radioUrl: string | null;
  walletOrigin: string | null;
  canary: boolean;
  /** Listeners without a Stacks wallet may use a passkey listening wallet alone (default off). */
  passkeyOnly?: boolean;
  limits: { playFee: string; returnFee: string; maxSessionPlays: number; sessionHours: number };
  /** Gift wallets (functions/lib/radio-gifts.ts): off unless the deployment has a gift treasury. */
  gifts?: { enabled: boolean; treasury: string | null; turnstileSiteKey: string | null; admin: boolean; fee: string; /** days a prefunded batch's copies stay claimable */ batchDays?: number };
  /** Ways to add plays beyond sending STX (src/lib/listening-wallet/restock.ts). Absent: STX only. */
  restock?: { sbtc?: boolean; card?: boolean };
}
/** What the server knows about a gifted listening wallet (GET /radio/gift/for). */
export interface GiftInfo {
  /** Where the unused part of the gift goes back to: the friend who paid, or the treasury for a campaign. */
  returnTo: string;
  from: string | null;
  source: string;
  amount: string;
  /** The gift treasury: transfers from it are the gift, anything else that arrived is a top-up. */
  treasury: string;
  state: 'arriving' | 'arrived' | 'sending';
  /** The album this gift came with. Null for a plain gift: the radio then carries on as normal. */
  player: PlayerView | null;
  /** 'players': one of the numbered free players on the giveaway wall, so it has a class. null: it is not. Absent: not known. */
  drop?: 'players' | null;
}
/** Where a player stands with its Music Hero record, as the server says (see AwardStatus there). */
export interface AwardView {
  state: 'off' | 'not-a-player' | 'unavailable' | 'earning' | 'ready' | 'paused' | 'class-full' | 'not-open' | 'claimed';
  cls?: string; number?: number; need?: number; have?: number; inscription?: number; holds?: boolean | null; reason?: string;
}
/** Network fee offered for a claim (microSTX): about twice its size in bytes. The box refuses more than its own cap. */
export const AWARD_FEE = 1_500n;
/** Network fees offered when the player buys an edition: a transfer, or a send-many call with plays included. */
export const PURCHASE_FEE = 3_000n;
export const PURCHASE_SPLIT_FEE = 6_000n;
export interface StoredLink { listening: string; issued: number; mainSignature: string }

export interface Bridge { request<T = unknown>(method: string, params?: unknown): Promise<T> }
export interface Chain {
  verify(): Promise<void>;
  balance(address: string): Promise<bigint>;
  account(address: string): Promise<{ balance: bigint; nonce: bigint }>;
  /** Next nonce from confirmed chain state (no mempool). */
  confirmedNonce(address: string): Promise<bigint>;
  owner(core: number, id: number): Promise<string>;
  broadcast(raw: string, txid: string): Promise<string>;
  transaction(txid: string): Promise<any | null>;
}
export interface PppDeps {
  now(): number;
  main(): string | undefined;
  config(main: string | undefined): Promise<GateConfig>;
  links(main: string): Promise<StoredLink[]>;
  saveLink(body: LinkRequest & { mainSignature: string; listeningSignature: string }): Promise<void>;
  /** Mounts the wallet frame for this origin (once) and resolves when it can take requests. */
  bridge(origin: string): Promise<Bridge>;
  chain: Chain;
  /** SIP-018 signature from the connected main wallet (one popup). */
  signWithMain(main: string, data: ReturnType<typeof linkData>): Promise<string>;
  /** STX transfer from the main wallet (one popup). Resolves with the txid. */
  deposit(main: string, recipient: string, amount: bigint): Promise<string>;
  /** Validates a signed play/return against its approved terms (radio-test-wallet validateSaved). */
  validate(entry: Entry): void;
  /** Hold the single-tab lock for this listening wallet; false if another tab has it. */
  tabLock(listening: string): Promise<boolean>;
  store: { get(key: string): string | null; set(key: string, value: string): void };
  changed(): void;
  /** A like or unlike from the listening wallet confirmed: the radio should re-read its likes. */
  likesChanged?(): void;
  /** Who funded this listening wallet (first meaningful deposit). `{ok:false}` means the lookup failed, not that there is none. */
  funder?(listening: string): Promise<FunderResult>;
  /**
   * The main wallet the server holds a verified, dual-signed link for (public). Used only to say whose
   * listening wallet this is when no Stacks wallet is connected, e.g. a passkey synced to a new device.
   */
  mainOf?(listening: string): Promise<string | null>;
  /** The song's on-chain like state for the main wallet, including linked listening wallets (`by`). */
  likeState?(main: string, song: number): Promise<{ liked: boolean; by: string[] }>;
  /** A like/unlike from the listening wallet was sent, or could not be: the radio's heart follows. */
  likeSent?(song: number, liked: boolean): void;
  likeFailed?(song: number): void;
  /** The wallet's own transaction check saw a like or unlike confirm: the heart stops waiting for the likes list. */
  likeConfirmed?(song: number, liked: boolean): void;
  /** Pause between checks while a like waits for an earlier transaction (tests pass a fake). */
  wait?(ms: number): Promise<void>;
  /** A display name (e.g. BNS) for a main wallet, if one is already known. Shown in the wallet box; never needed. */
  nameOf?(address: string): string | undefined;
  /**
   * Was this listening wallet gifted? `null` means it was not; a rejection means the server could not be asked (never read as "not a gift").
   */
  giftInfo?(listening: string): Promise<GiftInfo | null>;
  /**
   * Music Hero awards (functions/lib/radio-awards.ts). `awardStatus`: where a player stands; a rejection means it
   * could not be asked (never read as "nothing"). `awardName`: the name its record would carry now. `awardNote`: the
   * record's bytes and their signed note, for a player whose record is ready.
   */
  awardStatus?(player: string): Promise<AwardView>;
  awardName?(player: string): Promise<string | null>;
  awardNote?(player: string, name: 'auto' | 'none'): Promise<{ cls: number; number: number; plays: number; record: string; signature: string; name: string | null }>;
  /** Every inbound (and outgoing) STX transfer of the listening wallet, or `{ok:false}` when the list is not complete. */
  history?(listening: string, withOutgoing: boolean): Promise<History>;
  /**
   * Backup proofs kept by the server (claude/radio-backup-proof.md): a player's own signed statement that its backup
   * words were checked. `get` resolves null when there is none and rejects when it could not be asked.
   */
  backups?: { get(player: string): Promise<BackupProofResult | null>; save(proof: BackupProofResult): Promise<void> };
}

/**
 * Album top-ups offered from Your player, counted in plays: the listener only ever sees plays. The STX moved is
 * worked out from the play cost of the day (`topUpCost`), so the album gets exactly that many plays.
 */
export const TOP_UP_PLAYS = [100, 250, 500] as const;
/** What adding `plays` plays costs at this play fee (microSTX). */
export const topUpCost = (plays: number, fee: bigint) => BigInt(plays) * costPerPlay(fee);

export type Step =
  | 'off' | 'elsewhere' | 'connect' | 'not-invited' | 'unsupported' | 'intro' | 'locked' | 'link' | 'loading'
  | 'wrong-wallet' | 'fund' | 'over' | 'ready';

export interface Snapshot {
  step: Step;
  busy: string | null;
  message: string;
  error: string;
  /**
   * The last check of the network or wallet box did not answer. Shown as a calm "still trying" update, never as an
   * error: nothing has failed yet, and it clears by itself on the next good check.
   */
  notice: string;
  gate: GateConfig | null;
  main?: string;
  listening?: string;
  linked?: string;
  /** A free starter player whose passkey has had one check, not two: `prove()` runs the second before anything is added. */
  unproven: boolean;
  /** This player has 24 backup words that open it in other Stacks wallets (players made since backup phrases). */
  phrase: boolean;
  /** The listener wrote the backup words down and checked them on this device. */
  backedUp: boolean;
  /**
   * The player's Music Hero record: where it stands, the name it would carry (`undefined` while that is not known),
   * and a claim on its way (`claimTx`). Null when awards are off, this is not a numbered player, or nothing is known yet.
   */
  award: (AwardView & { name?: string | null; claimTx?: string; /** the record is on its way to another address */ sendTx?: string }) | null;
  /** A backed-up player holding more than 1 STX: allowed, and it keeps paying. The page says so quietly; nothing is blocked. */
  aboveTarget: boolean;
  balance?: bigint;
  balanceState?: BalanceState;
  playsLeft: number;
  allowance: bigint;
  session: SessionSummary | null;
  /** The listener's switch: once on, every song listened to for 30 seconds pays until they switch it off or funds run out. */
  payingOn: boolean;
  entries: Entry[];
  depositTxid?: string;
  /** A deposit was sent and has not confirmed yet: no further deposit is offered. */
  depositPending: boolean;
  /**
   * Plays are expected any moment (a gift is being claimed or is on its way, or has just landed and the balance
   * has not caught up). `since` is when the wait began; nothing is shown as wrong while it lasts, and the page
   * draws a progress bar from it. Null when nothing is expected.
   */
  arrival: { since: number; graceMs: number } | null;
  /**
   * The wallet box (deployed separately, at wallet.xtrata.xyz) is an older build without like
   * signing: the heart falls back to the main-wallet page until it is updated.
   */
  walletOutdated: boolean;
  /** The wallet box can make a second, separate player on a device that already has one (for a free-player claim). */
  canAnother: boolean;
  /** The wallet box can remove a player from this device (replacing an old player). */
  canForget: boolean;
  /** The name the wallet box gave this player's passkey, when it gave one. */
  passkeyName?: string;
  /** Whether the player this device shows was itself a gift: true, false, or null when that has not been read yet. */
  hadGift: boolean | null;
  /** Listening wallets linked to the connected main wallet (dual-signed, public), newest first. */
  linkedListening: string[];
  /** The server holds a link for this listening wallet, so linking needs no new wallet popup. */
  serverLinked: boolean;
  /**
   * The unlock confirm is already waiting inside the listening wallet, so the listener's first tap
   * there goes straight to their passkey.
   */
  armed: boolean;
  /** Unresolved payments older than 30 minutes that the chain has never seen. */
  stuck: number;
  /** Songs heard for 30 seconds and waiting to be paid (the wallet was busy with a like or an earlier payment). */
  queued: number;
  /** Passkey-only: no main wallet is involved; the listening address is the listener. */
  solo: boolean;
  /**
   * A Stacks wallet is connected. False while a linked listening wallet runs on its own (`standIn`): `main` is then
   * the wallet it is linked to, credited with every play and like, but nothing can be signed by it or paid from it.
   */
  mainConnected: boolean;
  /** The listener chose a linked Xtrata Music Wallet without connecting its Stacks wallet: the main wallet it is linked to. */
  standIn?: string;
  /** Where a return would go: the linked main wallet, else the address the listener chose, else the funder. */
  returnTo?: string;
  returnToKind?: 'linked' | 'chosen' | 'funder';
  funderState: 'unknown' | 'found' | 'none' | 'failed';
  /** More than one address has sent meaningful funds, so the first is only a suggestion. */
  funderMultiple: boolean;
  /** Passkey-only needs a wallet box that can return to a chosen address and like unlinked. */
  walletCannotSolo: boolean;
  /** The wallet box predates one listening wallet per address: it answers with its last wallet whichever address is connected. */
  walletCannotMulti: boolean;
  /** Main wallets that other listening wallets on this device belong to (not the connected one, not this wallet's). */
  others: string[];
  /**
   * No Stacks wallet connected, but the server holds a link for this listening wallet: whose wallet it is
   * (display only: returns and signing still follow the wallet box's own records).
   */
  creditedTo?: string;
  /**
   * This wallet was created on this device (in this browser), not unlocked from a passkey made elsewhere. Only such
   * a wallet takes a gift: gifts are for brand-new listening wallets.
   */
  createdHere: boolean;
  /**
   * The open wallet has never held or sent anything (confirmed balance 0 and confirmed nonce 0): brand-new
   * whichever device made it, e.g. a passkey made in another tab after this page reloaded. Gifts may claim
   * into it. Unknown (not yet read, or the read failed) counts as false.
   */
  brandNew: boolean;
  /** This wallet was gifted (the server says so). `player` is the album that came with it, if any. */
  gift: { player: PlayerView | null; from: string | null; source: string; amount: string; drop?: 'players' | null } | null;
  /** Paid plays this gifted wallet still buys, counting payments in flight and songs waiting to be paid. */
  giftPlays: number;
  /** An album wallet with no plays of its own left, playing its songs from the player's main credits. */
  albumFromMain: boolean;
  /** What one play costs right now (microSTX): turns plays into STX for top-ups, never shown to the listener. */
  playCost: bigint;
  /**
   * A curated album stays the only thing on the radio until its own wallet is topped up: a deposit of at least
   * 0.1 STX from an address that is neither the gifter nor the gift treasury (the listener's other wallets count).
   * A default of the radio page, not security. `known` is false until the answer has been read (the radio then waits).
   */
  albumLock: { locked: boolean; known: boolean } | null;
  /** Why the paid radio is blocked. Null while it may play. */
  giftStop: { reason: GiftStopReason; text: string } | null;
  /** How a gifted wallet's balance will go back, worked out from the chain on request. */
  returnPlan: ReturnPlanView;
  /**
   * The wallet that signs and pays for every like: the passkey's own (main listener) wallet, whichever album is open.
   * `low` is set once its balance is known to be below what one like needs; `album` means an album wallet is the open one,
   * so this is a different address from `listening`. Null until a wallet is unlocked.
   */
  /** Which of the passkey's wallets is open: 0 is the listener's own, 1 and up belong to albums. */
  slot: number;
  /** The passkey's own wallet (it signs every like). Absent until a wallet is unlocked. */
  root?: string;
  /** The wallet box predates album wallets (`slots`): albums cannot be claimed or opened until it is updated. */
  walletCannotAlbums: boolean;
  likeFunds: { address: string; balance?: bigint; low: boolean; album: boolean; pending: boolean; txid?: string; main?: string } | null;
}
export type GiftStopReason = 'connect' | 'setup' | 'checking' | 'unavailable' | 'locked' | 'link' | 'over' | 'arriving' | 'out' | 'off' | 'tab';
export type ReturnPlanView =
  | { state: 'none' }
  | { state: 'ready'; steps: { to: string | null; kind: ReturnStep['kind']; send: string }[]; kept: number; excess: string | null }
  | { state: 'unavailable' };

const UNRESOLVED: Entry['status'][] = ['prepared', 'signed', 'unknown', 'pending'];
const STUCK_AFTER_MS = 30 * 60_000;
/** A gift claim is never called late, empty or wrong before this long: a minute is a normal wait, not a fault. */
export const ARRIVAL_GRACE_MS = 60_000;

/** The node refused the transaction outright, so it never entered the mempool and its nonce is unused. */
export const definitelyRejected = (e: unknown) => {
  const err = e as { feeRejected?: boolean; message?: string };
  return err?.feeRejected === true || /\(400\)/.test(err?.message ?? '');
};
/** After a like or unlike confirms, the same song's heart stays locked this long. */
export const LIKE_COOLDOWN_MS = 3_000;
export const OUT_OF_LIKES = 'Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.';
const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

export function createPppController(deps: PppDeps) {
  let gate: GateConfig | null = null;
  let gateAt = -Infinity;
  let gateFor: string | undefined;
  let bridge: Bridge | null = null;
  let status: StatusResult | null = null;
  let balance: bigint | undefined;
  let balanceAt = -Infinity;
  // The passkey's own wallet signs the likes: its balance is read separately while an album wallet is open.
  let rootBalance: { for: string; value: bigint; at: number } | null = null;
  let busy: string | null = null;
  let paying = false;
  let liking = false;
  let checkingLike = false; // a heart tap is reading the song's state: no paid play signs meanwhile
  // A heart tap while locked: sent right after the listener unlocks (within 2 minutes).
  let likeAfterUnlock: { song: number; title?: string; artist?: string; likedBy?: string[]; at: number } | null = null;
  let likesConfirmed = false;
  let message = '';
  let error = '';
  let refreshFails = 0; // consecutive refreshes that could not reach the network or the wallet box
  let depositTxid: string | undefined;
  let serverLink: StoredLink | null = null;
  let serverLinkFor: string | undefined;
  let mainLinks: StoredLink[] = [];
  let mainLinksFor: string | undefined;
  let mainLinksAt = -Infinity;
  const notSeen = new Set<string>();
  // Passkey-only: who funded this wallet (first meaningful deposit), looked up on the page (the frame is offline).
  let funderRes: { for: string; res: FunderResult; at: number } | null = null;
  let funderLooking = false;
  let funderFails = 0;
  let creditedRes: { for: string; main: string | null; ok: boolean; at: number } | null = null;
  let unusedRes: { for: string; unused: boolean } | null = null;
  let creditedLooking = false;
  // Gift: what the server says about this wallet (kept on this device so the album survives an unreachable server).
  let giftRes: { for: string; info: GiftInfo | null; ok: boolean; at: number } | null = null;
  let giftLooking = false;
  let preview: { at: number; balance: bigint; plan: ReturnPlanView; steps: ReturnStep[]; parts: LedgerPart[] } | null = null;
  let previewFailed = false;
  let verified = false;
  let lockHeld = false;
  // One-tap unlock: an unlock panel opened in the frame on page load, waiting for the listener.
  let armed = false;
  let armOff = false;          // the listener cancelled an unlock: wait for them to ask again
  let armFailures = 0;
  let afterArm: (() => Promise<void>) | null = null;
  let armDone: Promise<void> = Promise.resolve();
  const fee = () => BigInt(gate?.limits.playFee ?? DEFAULT_PLAY_FEE.toString());
  // Builds before `features` existed report none: treat them as lacking every newer feature.
  const walletLacks = (feature: string) => !!status && !(status.features ?? []).includes(feature);

  const key = (kind: string, listening: string) => `xtrata.ppp.v1.${kind}:${listening}`;
  /**
   * A linked listening wallet used without its Stacks wallet connected. The wallet box keeps the verified link, so
   * this only picks WHICH of the device's wallets to show; plays and likes are credited to that main wallet as
   * always, returns can still only go to it, and anything that needs the main wallet itself (linking, deposits from
   * it) asks to connect it. A connected Stacks wallet always wins.
   */
  const STAND_IN = 'xtrata.ppp.v1.as-main';
  const standIn = (): string | undefined => {
    if (deps.main()) return undefined;
    const v = deps.store.get(STAND_IN);
    return v && isMainnetStandardAddress(v) ? v : undefined;
  };
  /** The main wallet plays and likes are credited to: the connected one, else the chosen linked one. */
  const creditMain = (): string | undefined => deps.main() ?? standIn();
  const entries = (listening = status?.address): Entry[] => {
    if (!listening) return [];
    try { const v = JSON.parse(deps.store.get(key('entries', listening)) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
  };
  const saveEntry = (e: Entry) => {
    const list = [e, ...entries(e.address).filter((x) => !(x.txid === e.txid && x.kind === e.kind))].slice(0, 200);
    deps.store.set(key('entries', e.address), JSON.stringify(list));
  };
  // On by default; only an explicit "Switch off" (or Return all) turns it off, and it stays off across visits.
  const payingOn = (listening = status?.address) => !!listening && deps.store.get(key('on', listening)) !== '0';
  const setPayingOn = (on: boolean) => { if (status?.address) deps.store.set(key('on', status.address), on ? '1' : '0'); };
  const unresolved = () => entries().filter((e) => UNRESOLVED.includes(e.status));
  /** Everything still confirming for the open wallet and, while an album is open, for the like-signing wallet too. */
  const unresolvedAll = () => (albumOpen() ? [...unresolved(), ...entries(likeAddr()).filter((e) => UNRESOLVED.includes(e.status))] : unresolved());
  type PendingDeposit = { txid: string; amount: string; at: number };
  const pendingDeposit = (): PendingDeposit | null => {
    return pendingDepositOf(status?.address);
  };
  const pendingDepositOf = (listening?: string): PendingDeposit | null => {
    if (!listening) return null;
    try { return JSON.parse(deps.store.get(key('deposit', listening)) || 'null'); } catch { return null; }
  };
  const setPendingDeposit = (d: PendingDeposit | null, listening = status?.address) => { if (listening) deps.store.set(key('deposit', listening), JSON.stringify(d)); };
  /**
   * Plays that are about to arrive but have no pending deposit to point at yet: the gift claim is in flight, or the
   * deposit has just confirmed and the balance read has not caught up. Held for at least ARRIVAL_GRACE_MS from when
   * the wait began, so a slow network or a lagging index never shows "no funds · artists unpaid" for a gift that
   * is on its way. Kept in memory only: a reload re-reads the real state.
   */
  let arrival: { since: number; until: number } | null = null;
  const expectArrival = (graceMs = ARRIVAL_GRACE_MS) => {
    const now = deps.now();
    arrival = { since: arrival && now < arrival.until ? arrival.since : now, until: Math.max(arrival?.until ?? 0, now + graceMs) };
  };
  const arrivalLive = () => !!arrival && deps.now() < arrival.until && (balance === undefined || balance < RESERVE + costPerPlay(fee()));
  /** Funds are on their way in some form: a recorded deposit, or a gift being claimed or settling. */
  const arrivalExpected = () => !!pendingDeposit() || arrivalLive();
  /** The wallet that signs likes: the passkey's own, even while an album wallet is open (boxes before `rootLike` sign with the open one). */
  const likeAddr = (): string | undefined => (walletLacks('rootLike') ? status?.address : status?.root ?? status?.address);
  const albumOpen = () => !!status?.address && likeAddr() !== status.address;
  const likeBalance = (): bigint | undefined => {
    if (!albumOpen()) return balance;
    return rootBalance && rootBalance.for === likeAddr() ? rootBalance.value : undefined;
  };
  /** What a like pays: the current fee, or the old one while the wallet box is a build that only signs that. */
  const likeFee = () => (walletLacks('likeFee') ? LIKE_FEE_OLD : LIKE_FEE);
  const likeLow = (b: bigint | undefined) => b !== undefined && b < RESERVE + likeFee();
  const stuck = () => unresolved().filter((e) => deps.now() - e.created > STUCK_AFTER_MS && notSeen.has(e.txid!));

  /**
   * Passkey-only: the listener has no main wallet in play (none connected, or one that is not
   * invited), the deployment allows it, and this device's listening wallet is not linked to a main
   * wallet. A connected, invited main wallet keeps the linked flow.
   */
  // `gateFor` must be the current main: a gate fetched for a previous wallet says nothing about this one.
  // A listening wallet that is already linked to a main wallet belongs to a Stacks wallet holder: it is
  // never passkey-only. Without that main connected it asks for the wallet, exactly as before. Only a new
  // visitor, or a wallet that was never linked, goes passkey-only. (Until the frame has answered, `status`
  // is unknown and the visitor is treated as new, so the first check can run.)
  const soloOpen = () => gate?.passkeyOnly === true && (!creditMain() || (gateFor === creditMain() && !gate.allowed));
  const solo = () => soloOpen() && !status?.linked;
  /**
   * The listening wallet the box reports is linked to one main wallet and a different one is connected. A box that
   * supports one listening wallet per address (`multi`) never reports another address's wallet, so this only
   * happens with an older box: the listener then stays locked (nothing unlocks, pays, likes or links) until the
   * linked wallet is connected, and the panel says the box is updating.
   */
  const mismatch = () => {
    const main = creditMain();
    return !solo() && !!main && !!status?.linked && status.linked !== main;
  };
  const chosenKey = (listening: string) => key('return-to', listening);
  const chosenAddress = (listening = status?.address): string | undefined => {
    if (!listening) return undefined;
    const v = deps.store.get(chosenKey(listening));
    return v && isMainnetStandardAddress(v) && v !== listening ? v : undefined;
  };
  const funderFor = (listening = status?.address) => (funderRes && funderRes.for === listening ? funderRes.res : null);
  /** linked main wallet always wins, then the address the listener chose, then the funder. */
  function returnTarget(): { to: string; kind: 'linked' | 'chosen' | 'funder' } | undefined {
    if (!status?.address) return undefined;
    if (status.linked) return { to: status.linked, kind: 'linked' };
    const chosen = chosenAddress();
    if (chosen) return { to: chosen, kind: 'chosen' };
    const f = funderFor();
    if (f?.ok && f.funder) return { to: f.funder, kind: 'funder' };
    return undefined;
  }

  // ---------------------------------------------------------------- gifted wallets
  const giftKey = (listening: string) => key('gift', listening);
  /** The gift record for the open wallet: the latest answer, else the one kept from last time. */
  function giftNow(): GiftInfo | null {
    const listening = status?.address;
    if (!listening) return null;
    if (giftRes?.for === listening) return giftRes.info;
    try {
      const v = JSON.parse(deps.store.get(giftKey(listening)) || 'null');
      return v && typeof v.returnTo === 'string' && typeof v.treasury === 'string' ? (v as GiftInfo) : null;
    } catch { return null; }
  }
  /**
   * Asks the server whether this wallet was gifted. A failed answer keeps what was known and is tried again a
   * minute later; it never turns a gifted wallet into an ordinary one (and so never lets a gift player play free).
   */
  // ---------------------------------------------------------------- Music Hero award
  /** The player itself (the passkey's own wallet): awards belong to it, whichever album is open. */
  const playerAddr = () => (status?.state === 'unlocked' ? status.root ?? status.address : (status?.slot ?? 0) === 0 ? status?.address : undefined);
  let awardRes: { for: string; view: AwardView; at: number } | null = null;
  let awardNameRes: { for: string; name: string | null | undefined; at: number } | null = null;
  let awardLooking = false;
  const claimKey = (player: string) => key('award-claim', player);
  const sendKey = (player: string) => key('award-send', player);
  const sendNow = (player: string): { txid: string; at: number } | null => {
    try { const v = JSON.parse(deps.store.get(sendKey(player)) || 'null'); return v && typeof v.txid === 'string' && deps.now() - v.at < 2 * 3600_000 ? v : null; } catch { return null; }
  };
  // Inscriptions this player sent on (moving to another player): number -> the send, kept a day so the list says so.
  const sentKey = (player: string) => key('sent', player);
  type Sent = { txid: string; at: number; to: string };
  const sentNow = (player: string): Record<string, Sent> => {
    try {
      const v = JSON.parse(deps.store.get(sentKey(player)) || '{}');
      return Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).filter(([id, x]: [string, any]) =>
        /^\d+$/.test(id) && x && typeof x.txid === 'string' && typeof x.to === 'string' && deps.now() - Number(x.at) < 24 * 3600_000)) as Record<string, Sent>;
    } catch { return {}; }
  };
  const claimNow = (player: string): { txid: string; at: number } | null => {
    try { const v = JSON.parse(deps.store.get(claimKey(player)) || 'null'); return v && typeof v.txid === 'string' && deps.now() - v.at < 2 * 3600_000 ? v : null; } catch { return null; }
  };
  /**
   * Asks the server where this player stands. Quiet and best effort: a failed answer keeps what was known (it is
   * shown as "can't check", never as zero plays). Off or not a numbered player: asked rarely.
   */
  async function lookupAward(force = false) {
    const player = playerAddr();
    if (!player || !deps.awardStatus || awardLooking) return;
    const known = awardRes?.for === player ? awardRes : null;
    const s = known?.view.state;
    // A player straight off the giveaway wall is "not a player" for the few minutes its plays take to land: asked
    // again soon, not in half an hour, or its record and progress stay hidden for the whole first visit.
    const landing = s === 'not-a-player' && giftNow()?.drop === 'players';
    const wait = !known ? 0 : landing ? 20_000 : s === 'off' || s === 'not-a-player' ? 30 * 60_000 : claimNow(player) || sendNow(player) ? 20_000 : s === 'claimed' ? 10 * 60_000 : 60_000;
    if (known && !force && deps.now() - known.at < wait) return;
    awardLooking = true;
    try {
      const view = await deps.awardStatus(player);
      awardRes = { for: player, view, at: deps.now() };
      if (view.state === 'claimed') deps.store.set(claimKey(player), '');
      if (view.state === 'claimed' && view.holds === false) deps.store.set(sendKey(player), '');
      // The name its record would carry, once there is a record to claim (asked once; "Check again" asks afresh).
      if (view.state === 'ready' && deps.awardName && awardNameRes?.for !== player) {
        try { awardNameRes = { for: player, name: await deps.awardName(player), at: deps.now() }; }
        catch { awardNameRes = { for: player, name: undefined, at: deps.now() }; }
      }
    } catch {
      awardRes = { for: player, view: known && known.view.state !== 'off' && known.view.state !== 'not-a-player' ? { ...known.view, state: 'unavailable' } : { state: 'unavailable' }, at: deps.now() };
    } finally { awardLooking = false; }
  }
  function awardNow(): Snapshot['award'] {
    const player = playerAddr();
    if (!player || awardRes?.for !== player) return null;
    const v = awardRes.view;
    if (v.state === 'off' || v.state === 'not-a-player') return null;
    const claim = v.state === 'claimed' ? null : claimNow(player);
    const send = v.state === 'claimed' && v.holds !== false ? sendNow(player) : null;
    return { ...v, ...(awardNameRes?.for === player ? { name: awardNameRes.name } : {}), ...(claim ? { claimTx: claim.txid } : {}), ...(send ? { sendTx: send.txid } : {}) };
  }

  async function lookupGift() {
    const listening = status?.address;
    if (!listening || !deps.giftInfo || !gate?.gifts?.enabled || giftLooking) return;
    const known = giftRes?.for === listening ? giftRes : null;
    const wait = !known ? 0 : !known.ok ? 60_000 : known.info ? 30 * 60_000 : 10 * 60_000;
    if (known && deps.now() - known.at < wait) return;
    giftLooking = true;
    const before = giftNow();
    try {
      const info = await deps.giftInfo(listening);
      giftRes = { for: listening, info, ok: true, at: deps.now() };
      deps.store.set(giftKey(listening), JSON.stringify(info));
    } catch { giftRes = { for: listening, info: before, ok: false, at: deps.now() }; }
    finally { giftLooking = false; }
  }

  const inFlightOf = (list: Entry[]) => list.reduce((sum, e) => (UNRESOLVED.includes(e.status) ? sum + BigInt(e.amount || '0') + BigInt(e.fee || '0') : sum), 0n);
  const inFlight = () => inFlightOf(entries());
  /** Paid plays this wallet can still buy: the balance less what is already on its way out and songs waiting to be paid. */
  function playsLeftNow(): number {
    if (balance === undefined) return 0;
    if (fromMain()) {
      // The album's own plays are used up: what the main credits can still pay.
      const main = likeBalance()! - inFlightOf(entries(likeAddr())) - BigInt(queue.length) * costPerPlay(fee());
      return main > 0n ? playsCovered(main, fee()) : 0;
    }
    const spendable = balance - inFlight() - BigInt(queue.length) * costPerPlay(fee());
    return spendable > 0n ? playsCovered(spendable, fee()) : 0;
  }
  /**
   * claude/album-onboarding-sales-plan.md: an album wallet pays its own plays first; once it cannot pay one more, its
   * songs are paid from the player's main credits (the box's `rootPlay`), never by moving money into the album wallet.
   */
  function fromMain(): boolean {
    if (!albumOpen() || walletLacks('rootPlay') || balance === undefined || balance >= RESERVE + costPerPlay(fee())) return false;
    const main = likeBalance();
    return main !== undefined && main - inFlightOf(entries(likeAddr())) >= RESERVE + costPerPlay(fee());
  }
  const OUT_TEXT = 'OUT OF PLAYS — ADD MORE TO KEEP LISTENING';
  const WALLET_EMPTY_TEXT = 'EMPTY — ADD STX TO PLAY';
  function giftStop(): Snapshot['giftStop'] {
    if (!gate?.here) return null;
    const stop = (reason: GiftStopReason, text: string) => ({ reason, text });
    switch (step()) {
      case 'connect': case 'wrong-wallet': return stop('connect', 'CONNECT YOUR WALLET TO LISTEN');
      case 'intro': return stop('setup', 'SET UP YOUR PLAYER TO LISTEN');
      case 'loading': return stop('checking', 'CHECKING YOUR LISTENING WALLET');
      case 'unsupported': return stop('unavailable', 'OPEN IN A BROWSER THAT SUPPORTS PASSKEYS');
      case 'not-invited': case 'off': return stop('unavailable', 'PAID RADIO IS UNAVAILABLE');
      case 'locked': return stop('locked', 'UNLOCK TO LISTEN');
      case 'link': return stop('link', 'FINISH SETUP TO LISTEN');
      case 'over': return stop('over', 'OVER 1 STX — RETURN THE EXCESS');
      case 'fund': return arrivalExpected() ? stop('arriving', 'YOUR PLAYS ARE ARRIVING') : stop('out', albumOpen() ? OUT_TEXT : WALLET_EMPTY_TEXT);
      case 'ready':
        if (!payingOn() || !status?.session || status.session.playsLeft < 1 || status.session.expires <= deps.now()) return stop('off', 'SWITCH ON MUSIC SUPPORT TO LISTEN');
        if (!lockHeld) return stop('tab', 'PLAYING IN ANOTHER TAB');
        return playsLeftNow() < 1 ? stop('out', albumOpen() ? OUT_TEXT : WALLET_EMPTY_TEXT) : null;
      default: return null;
    }
  }

  // ---------------------------------------------------------------- the album lock
  /**
   * A curated album (an album wallet that was gifted with a player) is an album for good: it plays only its own
   * songs, funded or not. Funding it only buys more plays. The open world (FM, LIKED, CHAIN, search) lives in the
   * listener's first wallet. Nothing here reads the chain: there is no unlock to wait for.
   */
  const lockWanted = () => !!status?.address && albumOpen() && !!giftNow()?.player;
  function albumLock(): Snapshot['albumLock'] {
    return lockWanted() ? { locked: true, known: true } : null;
  }

  // ---------------------------------------------------------------- returns that follow the money
  const PREVIEW_MS = 3 * 60_000;
  /** A gifted, unlinked wallet splits its balance by where each part came from. A linked one returns to its main wallet. */
  const ledgerReturns = () => !!giftNow() && !!deps.history && !status?.linked;

  async function readLedger(): Promise<{ balance: bigint; nonce: bigint; parts: LedgerPart[]; steps: ReturnStep[]; tooSmall: number } | null> {
    const listening = status!.address!;
    const info = giftNow()!;
    const { balance: b, nonce } = await deps.chain.account(listening);
    const h = await deps.history!(listening, true);
    if (!h.ok) return null;
    // An address the listener chose (moving to another player, say) takes their own top-ups, as it does for a player
    // that was not a gift. The gift's unused part still goes back to whoever gave it: that is never the listener's to redirect.
    const chosen = chosenAddress();
    const ledger = buildLedger({ self: listening, balance: b, inbound: h.inbound, outgoing: h.outgoing, gift: { sender: info.treasury, payer: info.returnTo }, ...(chosen ? { chosen } : {}) });
    if (!ledger.ok) return null;
    const deposits = ledger.parts.filter((p) => p.kind === 'deposit');
    const parts: LedgerPart[] = chosen && deposits.length
      ? [...ledger.parts.filter((p) => p.kind !== 'deposit'), { to: chosen, kind: 'deposit' as const, amount: deposits.reduce((t, p) => t + p.amount, 0n), newest: Math.max(...deposits.map((p) => p.newest)) }]
        .sort((a, b) => a.newest - b.newest)
      : ledger.parts;
    const plan = planReturns(parts, DEFAULT_RETURN_FEE);
    return { balance: b, nonce, parts, steps: plan.steps, tooSmall: plan.tooSmall.length };
  }

  const returnPlanView = (): ReturnPlanView => {
    if (previewFailed) return { state: 'unavailable' };
    if (!preview || deps.now() - preview.at > PREVIEW_MS || (balance !== undefined && balance !== preview.balance)) return { state: 'none' };
    return preview.plan;
  };

  function step(): Step {
    if (!gate?.enabled) return 'off';
    if (!gate.here) return 'elsewhere';
    const main = creditMain();
    if (!solo()) {
      if (!main) return 'connect';
      if (!gate.allowed) return 'not-invited';
    }
    if (!status) return 'loading';
    if (status.state === 'unsupported') return 'unsupported';
    if (status.state === 'none') return 'intro';
    if (mismatch()) return 'wrong-wallet';
    if (status.state === 'known') return 'locked';
    if (!solo() && status.linked !== main) return 'link';
    if (balance === undefined) return 'loading';
    // More than 1 STX stops paying until the excess is returned, unless the player's backup words are written down.
    if (balance > TARGET && !status.backedUp) return 'over';
    // An album with no plays of its own left keeps playing (its own songs) from the main credits.
    if (balance < RESERVE + costPerPlay(fee())) return fromMain() ? 'ready' : 'fund';
    return 'ready';
  }

  const snapshot = (): Snapshot => ({
    step: step(), busy, message, error, notice: noticeText(), gate, main: creditMain(), mainConnected: !!deps.main(), standIn: standIn(),
    listening: status?.address, linked: status?.linked, award: awardNow(), unproven: !!status?.unproven, phrase: !!status?.hasBackup, backedUp: !!status?.backedUp, balance,
    balanceState: balance === undefined ? undefined : ((b: BalanceState): BalanceState => (b === 'over' && status?.backedUp ? 'ok' : b))(balanceState(balance, fee())), // backed up: over 1 STX reads as a healthy balance
    aboveTarget: balance !== undefined && balance > TARGET && !!status?.backedUp,
    playsLeft: balance === undefined ? 0 : playsCovered(balance, fee()),
    allowance: balance === undefined ? TARGET : fundingAllowance(balance, BigInt(pendingDeposit()?.amount ?? '0')),
    session: status?.session ?? null,
    payingOn: payingOn(), entries: entries(), depositTxid: pendingDeposit()?.txid ?? depositTxid,
    depositPending: arrivalExpected(),
    arrival: arrivalExpected() ? { since: pendingDeposit()?.at ?? arrival?.since ?? deps.now(), graceMs: ARRIVAL_GRACE_MS } : null,
    walletOutdated: walletLacks('like'),
    canAnother: !!status && !walletLacks('another'),
    canForget: !!status && !walletLacks('forget'),
    passkeyName: status?.passkeyName,
    hadGift: status?.address && giftRes?.for === status.address && giftRes.ok ? !!giftRes.info : null,
    linkedListening: mainLinksFor && mainLinksFor === creditMain() ? mainLinks.map((l) => l.listening) : [],
    serverLinked: !!serverLink && serverLinkFor === `${creditMain()}:${status?.address}`,
    stuck: stuck().length, armed,
    queued: queue.length,
    solo: solo(), returnTo: returnTarget()?.to, returnToKind: returnTarget()?.kind,
    funderState: (() => { const f = funderFor(); return !f ? 'unknown' : !f.ok ? 'failed' : f.funder ? 'found' : 'none'; })(),
    funderMultiple: (() => { const f = funderFor(); return !!f && f.ok && f.distinct > 1; })(),
    walletCannotSolo: solo() && walletLacks('standalone'),
    walletCannotMulti: walletLacks('multi'),
    others: (status?.others ?? []).filter((a) => a !== creditMain() && a !== status?.linked),
    creditedTo: solo() && status?.address && creditedRes?.for === status.address && creditedRes.main ? creditedRes.main : undefined,
    createdHere: !!status?.address && deps.store.get(key('created', status.address)) === '1',
    brandNew: !!status?.address && balance === 0n && unusedRes?.for === status.address && unusedRes.unused,
    gift: (() => { const g = giftNow(); return g ? { player: g.player, from: g.from, source: g.source, amount: g.amount, ...(g.drop !== undefined ? { drop: g.drop } : {}) } : null; })(),
    giftPlays: giftNow() ? playsLeftNow() : 0,
    albumFromMain: fromMain(),
    playCost: costPerPlay(fee()),
    giftStop: giftStop(),
    albumLock: albumLock(),
    returnPlan: returnPlanView(),
    slot: status?.state === 'unlocked' ? status.slot ?? 0 : 0,
    root: status?.state === 'unlocked' ? status.root ?? status.address : undefined,
    walletCannotAlbums: walletLacks('slots'),
    likeFunds: (() => {
      const address = likeAddr();
      if (!address || status?.state !== 'unlocked') return null;
      const b = likeBalance();
      return { address, balance: b, low: likeLow(b), album: albumOpen(), pending: !!pendingDepositOf(address), txid: pendingDepositOf(address)?.txid, main: creditMain() };
    })()
  });

  const noticeText = () =>
    !refreshFails ? '' : refreshFails < 3 ? 'Checking the network…' : 'The network is slow to answer. Still trying: nothing is lost.';

  const say = (m: string, e = '') => { message = m; error = e; deps.changed(); };

  async function task(label: string, run: () => Promise<void>) {
    if (busy) return;
    busy = label; error = ''; deps.changed();
    try { await run(); }
    catch (e) {
      const m = e instanceof Error ? e.message : String(e);
      error = /Cancelled in the listening wallet/.test(m) ? '' : m;
      if (!error) { message = 'Not now. Nothing was signed.'; armOff = true; }
    } finally { busy = null; await refresh(true); }
  }

  /** Pay-per-play is open to this visitor: on, on the radio host, and either invited with a main wallet or passkey-only. */
  const open = () => !!gate?.enabled && gate.here && (solo() || (!!creditMain() && gate.allowed));
  /** Open, and not a different wallet's listener: what every action that unlocks, pays or likes requires. */
  const usable = () => open() && !mismatch();
  const wrongWalletMessage = () => 'This device\'s listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.';
  const guardMatch = () => { if (mismatch()) throw new Error(wrongWalletMessage()); };

  // The bridge itself only needs `open`: the page must read which wallet the listener is linked to before it can know.
  async function ensureBridge() {
    if (!open()) throw new Error('Pay-per-play is not open to this wallet yet.');
    if (!gate?.walletOrigin) throw new Error('Pay-per-play is switched off right now.');
    bridge ??= await deps.bridge(gate.walletOrigin);
    return bridge;
  }

  /**
   * The wallet box answers for the connected main wallet's own listening wallet (one per address), or says it has
   * none for it. Boxes older than `multi` ignore the address and answer with their last wallet.
   */
  const readStatus = (b: Bridge) => { const main = creditMain(); return b.request<StatusResult>('listening.status', main ? { main } : undefined); };

  async function refreshBalance(force = false) {
    if (!status?.address) return;
    if (!force && deps.now() - balanceAt < 30_000) return;
    balance = await deps.chain.balance(status.address);
    balanceAt = deps.now();
    await refreshRootBalance(force);
  }

  /** While an album wallet is open, the main listener wallet that signs the likes needs its own balance reading. */
  async function refreshRootBalance(force = false) {
    const root = likeAddr();
    if (!albumOpen() || !root || status?.state !== 'unlocked') return;
    if (!force && rootBalance?.for === root && deps.now() - rootBalance.at < 30_000) return;
    try { rootBalance = { for: root, value: await deps.chain.balance(root), at: deps.now() }; }
    catch { /* unknown, not "empty": the banner waits for a real answer */ }
  }

  /**
   * The main wallet's public links: shown in the panel, and how a link saved from another device is
   * found. Using that link still needs the listener's confirm in the frame.
   */
  async function lookupServerLink(main: string) {
    if (mainLinksFor !== main || deps.now() - mainLinksAt >= 60_000) {
      mainLinks = await deps.links(main);
      mainLinksFor = main;
      mainLinksAt = deps.now();
    }
    if (status?.state !== 'unlocked' || status.linked === main) return;
    const id = `${main}:${status.address}`;
    if (serverLinkFor === id && serverLink) return;
    serverLink = mainLinks.find((l) => l.listening === status!.address) ?? null;
    serverLinkFor = id;
  }

  /**
   * Passkey-only: find who funded the wallet, once it holds something. A failed lookup is reported
   * as failed (and retried after a minute), never as "nobody funded it".
   */
  async function lookupFunder() {
    const listening = status?.address;
    if (!solo() || !listening || status?.linked || !deps.funder || funderLooking) return;
    if (!balance || balance <= 0n) return;
    const known = funderFor(listening);
    if (known?.ok && known.funder) return;
    // Back off after failures (1, 2, 4... minutes, at most 30) so a dust-heavy history cannot hammer the API.
    const wait = known?.ok ? 30_000 : Math.min(60_000 * 2 ** Math.max(0, funderFails - 1), 30 * 60_000);
    if (funderRes && funderRes.for === listening && deps.now() - funderRes.at < wait) return;
    funderLooking = true;
    try { funderRes = { for: listening, res: await deps.funder(listening), at: deps.now() }; }
    catch { funderRes = { for: listening, res: { ok: false }, at: deps.now() }; }
    finally { funderLooking = false; }
    funderFails = funderRes.res.ok ? 0 : funderFails + 1;
  }

  /**
   * Passkey-only view of a wallet that IS linked (its passkey synced to a device where no Stacks wallet is
   * connected): ask the server whose it is, so the panel can say so. A failed lookup is retried after a
   * minute rather than read as "not linked".
   */
  async function lookupCredited() {
    const listening = status?.address;
    if (!solo() || !listening || status?.linked || !deps.mainOf || creditedLooking) return;
    if (creditedRes && creditedRes.for === listening && (creditedRes.ok || deps.now() - creditedRes.at < 60_000)) return;
    creditedLooking = true;
    try { creditedRes = { for: listening, main: await deps.mainOf(listening), ok: true, at: deps.now() }; }
    catch { creditedRes = { for: listening, main: null, ok: false, at: deps.now() }; }
    finally { creditedLooking = false; }
  }

  /**
   * Whether an empty wallet has ever been used: its confirmed nonce is 0 only if it never sent anything, and a
   * balance of 0 then means it never held anything either. Read once per wallet; a failed read is retried later.
   */
  async function lookupUnused() {
    const listening = status?.address;
    if (!listening || status?.state !== 'unlocked' || balance !== 0n || unusedRes?.for === listening) return;
    if (deps.store.get(key('created', listening)) === '1') return; // made here: already known to be new
    try { unusedRes = { for: listening, unused: (await deps.chain.confirmedNonce(listening)) === 0n }; }
    catch { /* unknown: not brand-new for now; tried again on the next refresh */ }
  }

  async function reconcile(): Promise<boolean> {
    const listening = status?.address;
    if (!listening) return false;
    let confirmed: bigint | undefined;
    let landed = false;
    const nonces = new Map<string, bigint>();
    for (const e of unresolvedAll()) {
      try {
        const tx = await deps.chain.transaction(e.txid!);
        if (!tx) {
          notSeen.add(e.txid!);
          // A different transaction already used this nonce: ours can never confirm.
          // Only after 15 minutes: the node's nonce can run ahead of the transaction index for a while.
          if (deps.now() - e.created > 15 * 60_000 && !nonces.has(e.address)) nonces.set(e.address, await deps.chain.confirmedNonce(e.address));
          confirmed = nonces.get(e.address);
          if (confirmed !== undefined && confirmed > BigInt(e.nonce)) { saveEntry({ ...e, status: 'failed', note: 'nonce used by another transaction', raw: undefined }); continue; }
          // Never broadcast, or outcome unknown: resend the SAME signed bytes (idempotent), never a replacement.
          if ((e.status === 'unknown' || e.status === 'signed') && e.raw) {
            try { await deps.chain.broadcast(e.raw, e.txid!); saveEntry({ ...e, status: 'pending' }); }
            catch (err) { if (definitelyRejected(err)) saveEntry({ ...e, status: 'failed', note: (err as Error).message, raw: undefined }); }
          }
          continue;
        }
        notSeen.delete(e.txid!);
        const s = String(tx.tx_status);
        if (s === 'success' && tx.canonical !== false && tx.is_unanchored === false) {
          saveEntry({ ...e, status: 'confirmed', confirmedAt: deps.now(), actualFee: String(tx.fee_rate ?? e.fee), raw: undefined });
          landed = true;
          if (e.kind === 'like') {
            likesConfirmed = true;
            if (e.status !== 'confirmed' && typeof e.liked === 'boolean') try { deps.likeConfirmed?.(e.song, e.liked); } catch { /* radio */ }
          }
        } else if (s.startsWith('abort_') || s.startsWith('dropped_')) {
          saveEntry({ ...e, status: 'failed', note: s, raw: undefined });
        } else if (e.status !== 'pending') saveEntry({ ...e, status: 'pending' });
      } catch { /* try again on the next refresh */ }
    }
    for (const at of albumOpen() ? [listening, likeAddr()!] : [listening]) {
      const d = pendingDepositOf(at);
      if (!d) continue;
      try {
        const tx = await deps.chain.transaction(d.txid);
        const s = String(tx?.tx_status ?? '');
        if ((s === 'success' && tx.is_unanchored === false) || s.startsWith('abort_') || s.startsWith('dropped_') || (!tx && deps.now() - d.at > 2 * 3600_000)) {
          setPendingDeposit(null, at);
          // It confirmed (or was dropped): give the balance a moment to show it before anything reads as empty.
          if (s === 'success') expectArrival(20_000);
          balanceAt = -Infinity;
          rootBalance = null;
          // "Gift on its way" / "deposit on its way" is over: say nothing rather than leave it up while paying.
          if (/on its way/i.test(message)) message = '';
        }
      } catch { /* keep waiting */ }
    }
    return landed;
  }

  async function refresh(force = false) {
    try {
      const main = creditMain();
      // The kill switch and allowlist are re-read at least every 5 minutes, and on every action.
      if (force || !gate || gateFor !== main || deps.now() - gateAt > 300_000) { gate = await deps.config(main); gateAt = deps.now(); gateFor = main; }
      if (!gate.enabled || !gate.here || (!solo() && (!main || !gate.allowed))) {
        if (bridge && status?.session) await bridge.request('listening.stop').catch(() => undefined);
        if (armed) void disarm();
        deps.changed();
        return;
      }
      await ensureBridge();
      status = await readStatus(bridge!);
      if (mismatch() && status.state === 'unlocked') {
        // Another wallet was connected while this listener was unlocked (it is not that wallet's): lock it again.
        forgetQueue();
        await bridge!.request('listening.lock').catch(() => undefined);
        balance = undefined;
        status = await readStatus(bridge!);
      }
      if (main && gate.allowed) await lookupServerLink(main);
      if (status?.state !== 'unlocked') backupAsked.clear(); // a fresh unlock asks at once
      await syncBackup().catch(() => undefined);
      await refreshBalance(force);
      await lookupFunder();
      await lookupCredited();
      await lookupUnused();
      await lookupGift();
      await lookupAward();
      // A payment that has just landed has changed the balance: read it again now, so plays-left is exact.
      if (await reconcile()) await refreshBalance(true);
      await refreshRootBalance(); // a confirmed top-up clears the cached one: read it again now
      await ensureLikesFloat();
      refreshFails = 0;
    } catch {
      // A check that did not answer is not a failure: say we are still trying (amber), never show it as an error.
      // It clears on the next good check. Real failures (a refused payment, a cancelled passkey) still set `error`.
      refreshFails++;
    }
    if (step() === 'locked') arm();
    else if (armed) void disarm();
    if (likesConfirmed) { likesConfirmed = false; try { deps.likesChanged?.(); } catch { /* the radio re-reads on its own schedule */ } }
    deps.changed();
    // A confirmation may have freed the wallet for songs waiting to be paid.
    if (queue.length && !draining) void drain();
  }

  // ---------------------------------------------------------------- backup proofs (claude/radio-backup-proof.md)
  // "Backed up" used to live only in the wallet box on one device. Now the box signs a proof with the player's own key
  // and the server keeps it: this device sends it once, and a device that does not know takes it back (the box checks
  // the signature is its own player's, never trusting the server). So the 1 STX limit does not come back.
  const backupSentKey = (player: string) => key('backup-sent', player);
  // When the server was last asked for a player's proof and had none: asked again after a while (a backup made on
  // another device meanwhile is found), never on every check.
  const backupAsked = new Map<string, number>();
  const BACKUP_ASK_MS = 10 * 60_000;
  async function syncBackup() {
    if (!deps.backups || status?.state !== 'unlocked' || !status.hasBackup || walletLacks('backupProof') || !bridge) return;
    const player = status.root ?? status.address;
    if (!player) return;
    if (status.backedUp) {
      if (deps.store.get(backupSentKey(player)) === '1') return;
      await deps.backups.save(await bridge.request<BackupProofResult>('listening.backupProof'));
      deps.store.set(backupSentKey(player), '1');
      return;
    }
    if (deps.now() - (backupAsked.get(player) ?? -Infinity) < BACKUP_ASK_MS) return;
    backupAsked.set(player, deps.now());
    try {
      const found = await deps.backups.get(player);
      if (!found) return;
      await bridge.request('listening.restoreBackup', found);
      status = await readStatus(bridge);
      if (status.backedUp) {
        deps.store.set(backupSentKey(player), '1');
        message = 'Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.';
      }
    } catch (e) { backupAsked.delete(player); throw e; } // not answered: asked again on the next check
  }

  /**
   * An unlock lands on the passkey's own first wallet (the plain player); albums are chosen from there. The one
   * exception: a first wallet that cannot pay for a single play yet (a new listener who was only gifted an album)
   * opens the album that was last open on this device, so the gift is what they see. Best effort.
   */
  async function landOnWallet(b: Bridge) {
    const root = status?.root;
    if (!root || status?.slot || !status?.address || walletLacks('slots')) return;
    const n = Number(deps.store.get(key('slot', root)));
    if (!Number.isSafeInteger(n) || n < 1) return;
    try {
      const { balance: own } = await deps.chain.account(status.address);
      if (own >= RESERVE + costPerPlay(fee())) return; // it can play: stay on the first wallet
      await b.request<OpenSlotResult>('listening.openSlot', { slot: n });
      status = await readStatus(b); balance = undefined; balanceAt = -Infinity;
    } catch { /* stays on the listener's own wallet */ }
  }

  /** Unlock inside the frame, resuming paying unless this device switched it off. */
  async function unlockWith(b: Bridge, anyPasskey: boolean) {
    guardMatch();
    const resume = !status?.address || payingOn(status.address);
    const label = status?.linked ? deps.nameOf?.(status.linked) : undefined;
    await b.request('listening.unlock', { mode: 'unlock', terms: resume ? onTerms() : undefined, anyPasskey, ...(creditMain() ? { main: creditMain() } : {}), ...(label ? { label } : {}) });
    status = await readStatus(b);
    if (resume) {
      // Picked a different wallet that this device has switched off: honour that.
      if (!payingOn(status.address)) await b.request('listening.stop');
      else await holdTab();
    }
    await landOnWallet(b);
    say(resume ? 'Unlocked ✓' : 'Unlocked ✓ Paying is off.');
    const queued = likeAfterUnlock;
    likeAfterUnlock = null;
    if (queued && deps.now() - queued.at < 120_000) setTimeout(() => void refresh(true).then(() => toggleLike(queued)), 0);
  }

  /**
   * A locked wallet opens its unlock confirm in the frame straight away (with the paying terms when
   * paying is switched on),
   * so one tap there goes directly to the passkey. Still the listener's own tap, inside the frame.
   */
  function arm() {
    if (armed || busy || armOff || armFailures >= 3 || !bridge || !status?.address) return;
    armed = true;
    armDone = (async () => {
      try { await unlockWith(bridge!, false); armFailures = 0; }
      catch (e) {
        const m = e instanceof Error ? e.message : String(e);
        if (/Cancelled in the listening wallet/.test(m)) {
          if (!afterArm) { armOff = true; say('Not now. Nothing was signed.'); }
        } else if (/did not answer/.test(m)) {
          // The page stopped waiting (30 minutes): withdraw the panel and show a fresh one.
          await bridge?.request('listening.cancel').catch(() => undefined);
        } else {
          armFailures++;
          error = m;
        }
      } finally {
        armed = false;
        const next = afterArm;
        afterArm = null;
        if (next) await next();
        else await refresh(true);
      }
    })();
  }

  /** Withdraw a waiting unlock panel, then run `then`. A panel already confirmed finishes first. */
  async function disarm(then?: () => Promise<void>) {
    if (armed) {
      afterArm = async () => {}; // leaving on purpose: no refresh, no re-arm, no "Cancelled" message
      await bridge?.request('listening.cancel').catch(() => undefined);
      await armDone;
    }
    if (then) await then();
    deps.changed();
  }

  /**
   * "Pay as you listen until you switch it off": up to 1 STX of plays per approval. The wallet still
   * refuses any play the balance cannot cover (songs then play free until a top-up), and the
   * session ends when the page closes; the next visit resumes with one passkey tap.
   */
  const onTerms = (): TermsParams => ({
    fee: fee().toString(),
    maxPlays: gate!.limits.maxSessionPlays,
    budget: TARGET.toString(),
    expires: deps.now() + gate!.limits.sessionHours * 3600_000
  });

  async function holdTab() {
    if (!status?.address) return false;
    lockHeld ||= await deps.tabLock(status.address);
    if (!lockHeld) {
      await bridge?.request('listening.stop').catch(() => undefined);
      throw new Error('Pay-per-play is already running in another tab. Listen from that tab.');
    }
    return true;
  }

  /**
   * Ask the listening wallet to sign one return and send it. The page checks what came back against what it asked
   * for (destination and exact amount) before anything is broadcast, so a wallet box that signed something else
   * is caught here, not on-chain.
   */
  async function sendReturn(p: { mode: ReturnMode; to: string; linked: boolean; amount?: bigint }, acct?: { balance: bigint; nonce: bigint }) {
    const listening = status!.address!;
    const { balance: b, nonce } = acct ?? await deps.chain.account(listening);
    balance = b;
    const r = await bridge!.request<ReturnResult>('listening.prepareReturn', {
      mode: p.mode, balance: b.toString(), nonce: nonce.toString(), fee: DEFAULT_RETURN_FEE.toString(),
      ...(p.amount !== undefined ? { amount: p.amount.toString() } : {}),
      ...(p.linked ? {} : { destination: p.to })
    });
    if (r.recipient !== p.to) throw new Error('Return destination does not match what you approved. Nothing was sent.');
    const expected = p.mode === 'amount' ? p.amount : p.mode === 'all' ? b - DEFAULT_RETURN_FEE : b - TARGET - DEFAULT_RETURN_FEE;
    const tx = deserializeTransaction(r.raw) as any;
    if (cvToJSON(tx.payload.recipient).value !== p.to || String(tx.payload.amount) !== r.amount || (expected !== undefined && r.amount !== expected.toString()))
      throw new Error('Signed return does not match what you approved. Nothing was sent.');
    const entry: Entry = {
      id: randomId(), address: listening, kind: 'withdraw', core: 0, song: 0, recipient: r.recipient, amount: r.amount,
      fee: r.fee, nonce: nonce.toString(), created: deps.now(), status: 'signed', raw: r.raw, txid: r.txid
    };
    deps.validate(entry);
    saveEntry(entry);
    try { await deps.chain.broadcast(r.raw, r.txid); saveEntry({ ...entry, status: 'pending' }); }
    catch (e) { saveEntry({ ...entry, status: 'unknown', note: (e as Error).message }); throw e; }
    return r;
  }

  // ---------------------------------------------------------------- money between the passkey's own wallets
  /** Likes float: the first wallet (it signs every like) gets this much from a new album's gift. About 60 likes. */
  const FLOAT = LIKES_FLOAT;
  const MOVE_FEE = DEFAULT_RETURN_FEE;

  /**
   * Moves STX between the first wallet and the open album wallet (either direction). The box signs it (no panel: the
   * destination is a wallet NUMBER it derives, so the money can only ever stay with this listener) and the page checks the
   * signed bytes before broadcasting. Tracked like any other transaction of those wallets (nonce, confirmation).
   */
  async function sendMove(from: number, to: number, amount: bigint) {
    if (status?.state !== 'unlocked' || !status.address) throw new Error('Unlock the listening wallet first.');
    if (walletLacks('slots') || walletLacks('move')) throw new Error('The listening wallet box needs an update before it can move funds. Try again shortly.');
    const open = status.slot ?? 0;
    if (from === to || ![from, to].includes(open) || ![from, to].includes(0)) throw new Error('Funds move between Your player and the open album only.');
    const root = status.root ?? status.address;
    const fromAddr = from === 0 ? root : status.address, toAddr = to === 0 ? root : status.address;
    const { balance: bal, nonce } = await deps.chain.account(fromAddr);
    if (bal < amount + MOVE_FEE + RESERVE) throw new Error(from === 0 ? 'Your player does not hold enough for that. Add STX to it first.' : 'This album does not hold enough to move.');
    const r = await bridge!.request<MoveResult>('listening.signMove', { from, to, amount: amount.toString(), fee: MOVE_FEE.toString(), nonce: nonce.toString(), balance: bal.toString() });
    const tx = deserializeTransaction(r.raw) as any;
    if (r.from !== fromAddr || r.to !== toAddr || r.amount !== amount.toString() || cvToJSON(tx.payload.recipient).value !== toAddr || String(tx.payload.amount) !== amount.toString())
      throw new Error('Signed move does not match what was asked. Nothing was sent.');
    const entry: Entry = {
      id: randomId(), address: fromAddr, kind: 'withdraw', core: 0, song: 0, recipient: toAddr, amount: r.amount,
      fee: r.fee, nonce: nonce.toString(), created: deps.now(), status: 'signed', raw: r.raw, txid: r.txid
    };
    deps.validate(entry);
    saveEntry(entry);
    try { await deps.chain.broadcast(r.raw, r.txid); saveEntry({ ...entry, status: 'pending' }); }
    catch (e) { saveEntry({ ...entry, status: 'unknown', note: (e as Error).message }); throw e; }
    setPendingDeposit({ txid: r.txid, amount: r.amount, at: deps.now() }, toAddr);
    if (toAddr === root && root !== status.address) rootBalance = null; else balanceAt = -Infinity;
    return r;
  }

  let floating = false;
  const floatTries = new Map<string, { n: number; at: number }>();
  const floatKey = (album: string) => key('float', album);
  /**
   * A new album's gift also gives the passkey's first wallet a small likes float, so hearts work from the first minute. It
   * comes out of the album's own gift (so a gifter who wants the full plays adds the float to the gift amount), happens once
   * per album, never shows a panel, and is skipped when the first wallet already has funds, the album is too small to spare
   * it, or the box cannot move funds yet. Best effort: it never blocks anything and a failure is simply tried again later.
   */
  async function ensureLikesFloat() {
    if (floating || status?.state !== 'unlocked' || !albumOpen() || walletLacks('move') || walletLacks('rootLike') || !status.address) return;
    const album = status.address;
    if (deps.store.get(floatKey(album)) === '1') return;
    const info = giftNow();
    if (!info?.player || info.state !== 'arrived') return;
    const rootBal = likeBalance();
    if (rootBal === undefined || balance === undefined) return;            // unknown is never a reason to move money
    if (!likeLow(rootBal)) { deps.store.set(floatKey(album), '1'); return; } // already able to like: nothing to do, ever
    if (pendingDepositOf(likeAddr()) || walletBusy() || unresolvedAll().length) return;
    if (balance < FLOAT * 4n + RESERVE + MOVE_FEE) return;                  // too small a gift to spare it
    const tries = floatTries.get(album);
    if (tries && (tries.n >= 3 || deps.now() - tries.at < 5 * 60_000)) return;
    floating = true;
    floatTries.set(album, { n: (tries?.n ?? 0) + 1, at: deps.now() });
    try { await sendMove(status.slot ?? 0, 0, FLOAT); deps.store.set(floatKey(album), '1'); }
    catch (e) { console.warn('[radio] likes float not sent yet', e); }
    finally { floating = false; }
  }

  /**
   * A gifted wallet gives each part of its balance back to whoever it came from: the unused gift to the gifter (or
   * the treasury), a listener's own top-up to the listener who sent it. The first call works the split out and shows
   * it; the next one, with the same balance, returns the first part. Each part is its own transaction (one at a time).
   */
  async function returnByLedger(mode: ReturnMode) {
    if (unresolved().length) throw new Error('Wait for the pending payment to confirm, then return funds.');
    if (walletLacks('standalone')) throw new Error('The listening wallet box needs an update before it can return to another address. Try again shortly.');
    const led = await readLedger().catch(() => null);
    if (!led) {
      preview = null; previewFailed = true;
      throw new Error('Could not check where the funds came from right now. Nothing was sent. Try again shortly.');
    }
    previewFailed = false;
    balance = led.balance;
    const acct = { balance: led.balance, nonce: led.nonce };
    if (mode === 'excess') {
      const to = excessTarget(led.parts) ?? chosenAddress();
      if (!to) throw new Error('Choose where to send the excess first.');
      await sendReturn({ mode: 'excess', to, linked: false }, acct);
      preview = null;
      say('Excess returned ✓ Switch paying back on to continue.');
      return;
    }
    const steps = led.steps;
    if (!steps.length) throw new Error('What is left is too small to return: the network fee would take all of it.');
    const same = !!preview && preview.balance === led.balance && deps.now() - preview.at <= PREVIEW_MS
      && preview.steps.length === steps.length && preview.steps.every((x, i) => x.to === steps[i].to && x.mode === steps[i].mode && x.send === steps[i].send);
    if (!same) {
      preview = {
        at: deps.now(), balance: led.balance, steps, parts: led.parts,
        plan: { state: 'ready', steps: steps.map((x) => ({ to: x.to, kind: x.kind, send: x.send.toString() })), kept: led.tooSmall, excess: excessTarget(led.parts) }
      };
      say(steps.length > 1 ? `This goes back in ${steps.length} parts, each to whoever it came from. Check below, then confirm.` : 'Check where it goes, then confirm.');
      return;
    }
    const step = steps[0];
    const to = step.to ?? chosenAddress();
    if (!to) throw new Error('Choose where to send the rest first.');
    if (step.mode === 'amount' && walletLacks('partial')) throw new Error('The listening wallet box needs an update before it can return in parts. Try again shortly.');
    await sendReturn({ mode: step.mode, to, linked: false, ...(step.mode === 'amount' ? { amount: step.send } : {}) }, acct);
    preview = null;
    if (steps.length === 1) { setPayingOn(false); say('Returned ✓ Paying is off.'); }
    else say(`Returned ✓ ${steps.length - 1} more ${steps.length === 2 ? 'part' : 'parts'} to go. Return again once this one confirms.`);
  }

  /** The second passkey check a quick starter player skipped (wallet box `listening.prove`). Nothing if already proven. */
  async function proveNow() {
    if (!status?.unproven) return;
    const b = await ensureBridge();
    await b.request('listening.prove');
    status = await readStatus(b);
  }

  const actions = {
    forceRefresh: () => refresh(true),

    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (main: string | null): Promise<void> => {
      if (deps.main()) return;
      if (main !== null && !isMainnetStandardAddress(main)) return;
      if (main === standIn()) return refresh(true);
      deps.store.set(STAND_IN, main ?? '');
      error = ''; message = '';
      balance = undefined; balanceAt = -Infinity; rootBalance = null;
      await refresh(true);
    },

    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => task('Check the listening wallet…', async () => {
      const b = await ensureBridge();
      if (walletLacks('forget')) throw new Error('The listening wallet box needs an update before it can do this. Try again shortly.');
      if (status?.state !== 'unlocked' || (status.slot ?? 0) !== 0) throw new Error('Unlock your own player first.');
      if (balance === undefined) throw new Error('Could not read what this player holds. Nothing was removed.');
      if (balance > BigInt(gate?.limits.returnFee ?? '3000')) throw new Error('Empty this player first. Nothing was removed.');
      if (unresolved().length) throw new Error('Wait for the pending payment to confirm. Nothing was removed.');
      forgetQueue();
      await b.request('listening.forget');
      balance = undefined;
      status = await readStatus(b);
      setPayingOn(false);
      say('Removed from this device ✓');
    }),

    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (opts?: { quick?: boolean; another?: boolean }) => task('Waiting for your passkey…', async () => {
      const b = await ensureBridge();
      // `another`: a new, separate player beside the one this device has (passkey-only; a free-player claim by someone
      // who made theirs before the giveaway). The open player is locked first: the box makes one only when none is open.
      const another = !!opts?.another && !deps.main() && !walletLacks('another');
      if (another && status?.state === 'unlocked') await b.request('listening.lock');
      await b.request('listening.unlock', { mode: 'create', terms: onTerms(), ...(deps.main() ? { main: deps.main() } : {}), ...(opts?.quick && !deps.main() ? { quick: true } : {}), ...(another ? { another: true } : {}) });
      status = await readStatus(b);
      if (status.address) deps.store.set(key('created', status.address), '1');
      setPayingOn(true);
      say(solo() ? 'Wallet created ✓ Next: add 1 STX.' : 'Wallet created ✓ Next: link it.');
      await holdTab();
    }),

    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => { firstPlayHoldUntil = deps.now() + QUEUE_TTL_MS; },

    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (on: boolean) => {
      if (on) expectArrival(); else arrival = null;
      deps.changed();
    },

    giftSent: (txid: string, amount: bigint) => {
      if (!status?.address || pendingDeposit()) return;
      setPendingDeposit({ txid, amount: amount.toString(), at: deps.now() });
      balanceAt = -Infinity;
      giftRes = null; // the record now exists: ask for it (and the album that came with it) on the next refresh
      if (awardRes) awardRes = { ...awardRes, at: -Infinity }; // and whether it is a numbered player with a record to earn
      say('🎁 Gift on its way ✓ Usually arrives in a few minutes.');
    },

    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (slot: number): Promise<BindSlotResult> => {
      guardMatch();
      if (status?.state !== 'unlocked') throw new Error('Unlock the listening wallet first.');
      if (walletLacks('slots')) throw new Error('The listening wallet box needs an update before it can hold albums. Try again shortly.');
      return (await ensureBridge()).request<BindSlotResult>('listening.bindSlot', { slot, issued: deps.now() });
    },

    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (slot: number, address: string, txid: string, amount: bigint) => {
      setPendingDeposit({ txid, amount: amount.toString(), at: deps.now() }, address);
      giftRes = null;
      await actions.openAlbum(slot);
      say('🎁 Album on its way ✓ Usually arrives in a few minutes.');
    },

    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (slot: number): Promise<void> => task('Opening…', async () => {
      guardMatch();
      if (status?.state !== 'unlocked') throw new Error('Unlock the listening wallet first.');
      if (walletLacks('slots')) throw new Error('The listening wallet box needs an update before it can open albums. Try again shortly.');
      if (paying || liking || checkingLike) throw new Error('Still sending a payment. Open the album again in a moment.');
      if ((status.slot ?? 0) === slot) return;
      forgetQueue();
      await bridge!.request<OpenSlotResult>('listening.openSlot', { slot });
      status = await readStatus(bridge!);
      balance = undefined; balanceAt = -Infinity; preview = null; previewFailed = false;
      const root = status.root;
      if (root && slot > 0) deps.store.set(key('slot', root), String(slot)); // the album a new listener lands on
      say(slot === 0 ? 'Your player ✓' : 'Album opened ✓');
    }),

    unlock: (anyPasskey = false): Promise<void> => {
      const run = () => task('Waiting for your passkey…', async () => unlockWith(await ensureBridge(), anyPasskey));
      if (!armed) return run();
      if (!anyPasskey) return armDone; // the same unlock is already waiting in the frame
      if (walletLacks('cancel')) { say('Tap Cancel in the listening wallet box first, then choose a different wallet.'); return Promise.resolve(); }
      // A different wallet: withdraw the waiting panel, then ask for any listening-wallet passkey.
      return disarm(async () => { if (step() === 'locked' || step() === 'intro') await run(); });
    },

    link: () => task('Sign in your wallet…', async () => {
      guardMatch();
      const main = deps.main();
      if (!main || !status?.address) throw new Error('Connect your main wallet first.');
      const saved = (await deps.links(main)).find((l) => l.listening === status!.address);
      if (saved) {
        // Linked before (another device): no new signature popup, but the frame still asks to confirm.
        await bridge!.request('listening.link', { main, issued: saved.issued, mainSignature: saved.mainSignature });
      } else {
        const link: LinkRequest = { main, listening: status.address, issued: deps.now() };
        const mainSignature = await deps.signWithMain(main, linkData(link));
        const r = await bridge!.request<{ listeningSignature: string }>('listening.link', { main, issued: link.issued, mainSignature });
        await deps.saveLink({ ...link, mainSignature, listeningSignature: r.listeningSignature });
        mainLinksAt = -Infinity;
      }
      say('Linked ✓');
    }),

    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async (): Promise<boolean> => {
      if (!status?.unproven) return true;
      await task('One more passkey check…', proveNow);
      return !status?.unproven;
    },

    deposit: () => task('Approve the deposit in your wallet…', async () => {
      guardMatch();
      await proveNow();
      const main = deps.main();
      if (!main || !status?.address) throw new Error('Connect your main wallet first.');
      if (pendingDeposit()) throw new Error('A deposit is still confirming. Wait for it before adding more.');
      // Safety: a gift is being claimed or has just been sent to this wallet. Those plays are free, so nothing is added yet.
      if (arrivalLive()) throw new Error('Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.');
      await refreshBalance(true);
      const amount = fundingAllowance(balance ?? 0n);
      if (amount <= 0n) throw new Error('This wallet already holds 1 STX. No deposit needed.');
      depositTxid = await deps.deposit(main, status.address, amount);
      if (depositTxid) setPendingDeposit({ txid: depositTxid, amount: amount.toString(), at: deps.now() });
      say('Deposit sent ✓ Usually confirms in a few minutes.');
    }),

    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => task('Approve the top-up in your wallet…', async () => {
      guardMatch();
      await proveNow();
      const main = deps.main(), to = likeAddr();
      if (!main || !to) throw new Error('Connect your main wallet first, or send STX to the address shown.');
      if (pendingDepositOf(to)) throw new Error('A top-up is still confirming. Wait for it before adding more.');
      const current = await deps.chain.balance(to);
      if (albumOpen()) rootBalance = { for: to, value: current, at: deps.now() }; else { balance = current; balanceAt = deps.now(); }
      const amount = fundingAllowance(current);
      if (amount <= 0n) throw new Error('Your main listener wallet already holds 1 STX. No top-up needed.');
      const txid = await deps.deposit(main, to, amount);
      if (txid) setPendingDeposit({ txid, amount: amount.toString(), at: deps.now() }, to);
      say('Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.');
    }),

    /** Add plays to the open album from Your player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (plays: number): Promise<void> => task('Adding plays…', async () => {
      guardMatch();
      if (!albumOpen()) throw new Error('Open the album you want to add plays to first.');
      if (!(TOP_UP_PLAYS as readonly number[]).includes(plays)) throw new Error('Choose one of the amounts offered.');
      const amount = topUpCost(plays, fee());
      if (paying || liking || checkingLike) throw new Error('Still sending a payment. Try again in a moment.');
      if (unresolvedAll().length || pendingDeposit()) throw new Error('Wait for the pending payment to confirm, then add more.');
      await sendMove(0, status!.slot ?? 0, amount);
      say('Plays added ✓ They arrive in a few minutes.');
    }),

    switchOn: () => task('Confirm in the listening wallet…', async () => {
      if (!usable()) throw new Error('Connect your wallet first.');
      await holdTab();
      await bridge!.request('listening.approveSession', onTerms());
      setPayingOn(true);
      say('Paying is on ✓');
    }),

    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => task('Clearing…', async () => {
      for (const e of stuck()) {
        if (await deps.chain.transaction(e.txid!)) continue;
        saveEntry({ ...e, status: 'failed', note: 'never seen on-chain; cleared by listener', raw: undefined });
      }
      say('Cleared ✓');
    }),

    switchOff: () => task('Switching off…', async () => {
      forgetQueue();
      await bridge?.request('listening.stop');
      setPayingOn(false);
      say('Music support is off. Playback is paused.');
    }),

    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => task('Showing your backup words in the box…', async () => {
      if (!status?.hasBackup) throw new Error('This player was made before backup words existed, so it has none.');
      const b = await ensureBridge();
      const r = await b.request<{ backedUp: true; proof?: BackupProofResult }>('listening.backup');
      status = await readStatus(b);
      // Kept by the server, so this player stays backed up on every device (best effort: sent again on the next check).
      const player = status.root ?? status.address;
      if (r?.proof && player && deps.backups) await deps.backups.save(r.proof).then(() => deps.store.set(backupSentKey(player), '1'), () => undefined);
      say('Backed up ✓ Keep those 24 words somewhere safe and private.');
    }),

    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (action: 'add' | 'hide' | 'show' | 'remove' | 'list', release?: string): Promise<SignShelfResult> => {
      if (status?.state !== 'unlocked') throw new Error('Unlock your player first.');
      if (walletLacks('shelf')) throw new Error('The listening wallet box needs an update before it can keep albums. Try again shortly.');
      const b = await ensureBridge();
      return b.request<SignShelfResult>('listening.signShelf', { action, ...(release ? { release } : {}) });
    },

    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (mode: SignEditionParams['mode'], content: unknown, terms: SignEditionParams['terms']): Promise<SignEditionResult> => {
      if (status?.state !== 'unlocked') throw new Error('Unlock your player first (under You), then try again.');
      if (walletLacks('edition')) throw new Error('The listening wallet box needs an update before it can sign editions. Try again shortly.');
      if (terms.plays && terms.plays !== '0' && walletLacks('playsIncluded')) throw new Error('The listening wallet box needs an update before it can include plays. Try again shortly.');
      // An older box would leave liner notes, song notes or "human made" out of what it signs: never let it.
      const c = (content ?? {}) as { notes?: { liner?: string }; songNotes?: unknown[]; humanMade?: string };
      if ((c.notes?.liner || c.songNotes?.length || c.humanMade) && walletLacks('editionWords')) throw new Error('The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.');
      if (busy) throw new Error('Your player is busy. Try again in a moment.');
      busy = 'Confirm in the listening wallet…'; error = ''; deps.changed();
      try {
        const b = await ensureBridge();
        return await b.request<SignEditionResult>('listening.signEdition', { mode, content, terms } satisfies SignEditionParams);
      } finally { busy = null; deps.changed(); }
    },

    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (kind: SignEditionStatementParams['kind'], content: unknown, note?: string): Promise<SignEditionStatementResult> => {
      if (status?.state !== 'unlocked') throw new Error('Unlock your player first (under You), then try again.');
      if (walletLacks('editionWords')) throw new Error('The listening wallet box needs an update before it can sign this. Try again shortly.');
      if (busy) throw new Error('Your player is busy. Try again in a moment.');
      busy = 'Confirm in the listening wallet…'; error = ''; deps.changed();
      try {
        const b = await ensureBridge();
        return await b.request<SignEditionStatementResult>('listening.signEditionStatement', { kind, content, ...(note !== undefined ? { note } : {}) } satisfies SignEditionStatementParams);
      } finally { busy = null; deps.changed(); }
    },

    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: (): boolean => status?.state === 'unlocked' && !walletLacks('listener'),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (action: SignListenerParams['action'], wallet: string, name?: string, issued?: number): Promise<SignListenerResult> => {
      if (status?.state !== 'unlocked') throw new Error('Unlock your player first (under You), then try again.');
      if (walletLacks('listener')) throw new Error('The listening wallet box needs an update before it can do this. Try again shortly.');
      if (busy) throw new Error('Your player is busy. Try again in a moment.');
      busy = 'Confirm in the listening wallet…'; error = ''; deps.changed();
      try {
        const b = await ensureBridge();
        return await b.request<SignListenerResult>('listening.signListener', { action, wallet, ...(name ? { name } : {}), ...(issued !== undefined ? { issued } : {}) } satisfies SignListenerParams);
      } finally { busy = null; deps.changed(); }
    },
    /** Whether this box can sign an album made from the wallets under the player (stage 3). */
    canCompile: (): boolean => status?.state === 'unlocked' && !walletLacks('compilation'),
    /** An album made from songs the wallets under this player hold, signed by the player. Shown in the box first. */
    signCompilation: async (definition: SignCompilationParams['definition'], wallets?: number): Promise<SignCompilationResult> => {
      if (status?.state !== 'unlocked') throw new Error('Unlock your player first (under You), then try again.');
      if (walletLacks('compilation')) throw new Error('The listening wallet box needs an update before it can do this. Try again shortly.');
      if (busy) throw new Error('Your player is busy. Try again in a moment.');
      busy = 'Confirm in the listening wallet…'; error = ''; deps.changed();
      try {
        const b = await ensureBridge();
        return await b.request<SignCompilationResult>('listening.signCompilation', { definition, ...(wallets ? { wallets } : {}) } satisfies SignCompilationParams);
      } finally { busy = null; deps.changed(); }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async (): Promise<SignListenerResult> => {
      if (status?.state !== 'unlocked') throw new Error('Unlock your player first.');
      if (walletLacks('listener')) throw new Error('The listening wallet box needs an update first.');
      const b = await ensureBridge();
      return b.request<SignListenerResult>('listening.listenerRead');
    },

    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => { awardNameRes = null; await lookupAward(true); deps.changed(); },

    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (name: 'auto' | 'none') => task('Confirm in the listening wallet…', async () => {
      const player = playerAddr();
      if (status?.state !== 'unlocked' || !player) throw new Error('Unlock your player first.');
      if (!deps.awardNote) throw new Error('Awards are not available here.');
      if (walletLacks('award')) throw new Error('The listening wallet box needs an update before it can claim a record. Try again shortly.');
      if (claimNow(player)) throw new Error('Your claim is already on its way. It usually confirms in a minute or two.');
      if (paying || liking || checkingLike || unresolvedAll().length) throw new Error('A payment is still confirming. Claim as soon as it has.');
      await holdTab();
      const note = await deps.awardNote(player, name);
      const { balance: bal, nonce } = await deps.chain.account(player);
      if (bal < AWARD_FEE) throw new Error('Your player needs a little STX for the network fee to claim. Add plays first.');
      const b = await ensureBridge();
      const r = await b.request<SignAwardResult>('listening.signAward', {
        cls: note.cls, number: note.number, plays: note.plays, record: note.record, signature: note.signature,
        fee: AWARD_FEE.toString(), nonce: nonce.toString(), balance: bal.toString()
      });
      const tx = deserializeTransaction(r.raw) as any;
      if (r.hero !== player || r.number !== note.number || tx.payload?.functionName?.content !== 'claim' || tx.payload?.contractName?.content !== AWARDS_CONTRACT.split('.')[1])
        throw new Error('The signed claim does not match what was asked. Nothing was sent.');
      await deps.chain.broadcast(r.raw, r.txid);
      deps.store.set(claimKey(player), JSON.stringify({ txid: r.txid, at: deps.now() }));
      balanceAt = -Infinity;
      if (awardRes) awardRes = { ...awardRes, at: -Infinity };
      say('Record claimed ✓ It is being made now: about a minute.');
    }),

    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (to: string) => task('Confirm in the listening wallet…', async () => {
      const player = playerAddr();
      const a = awardNow();
      if (status?.state !== 'unlocked' || !player) throw new Error('Unlock your player first.');
      if (a?.state !== 'claimed' || a.inscription === undefined) throw new Error('There is no record to send yet.');
      if (a.holds === false) throw new Error('This record has already been sent.');
      if (a.holds !== true) throw new Error('Could not check that your player still holds the record. Try again shortly.');
      if (sendNow(player)) throw new Error('Your record is already on its way.');
      const recipient = to.trim();
      if (!isMainnetStandardAddress(recipient)) throw new Error('Enter a Stacks address starting SP. A .btc name will not work here.');
      if (recipient === player) throw new Error('That is your player itself. Enter the address to send it to.');
      if (walletLacks('sendRecord')) throw new Error('The listening wallet box needs an update before it can send a record. Try again shortly.');
      if (paying || liking || checkingLike || unresolvedAll().length) throw new Error('A payment is still confirming. Send as soon as it has.');
      await holdTab();
      const { balance: bal, nonce } = await deps.chain.account(player);
      if (bal < AWARD_FEE) throw new Error('Your player needs a little STX for the network fee. Add plays first.');
      const b = await ensureBridge();
      const r = await b.request<SendRecordResult>('listening.signSendRecord', { inscription: a.inscription, recipient, fee: AWARD_FEE.toString(), nonce: nonce.toString(), balance: bal.toString() });
      const tx = deserializeTransaction(r.raw) as any;
      if (r.from !== player || r.recipient !== recipient || r.inscription !== a.inscription || tx.payload?.functionName?.content !== 'transfer' || cvToJSON(tx.payload.functionArgs?.[2]).value !== recipient)
        throw new Error('The signed send does not match what was asked. Nothing was sent.');
      await deps.chain.broadcast(r.raw, r.txid);
      deps.store.set(sendKey(player), JSON.stringify({ txid: r.txid, at: deps.now() }));
      balanceAt = -Infinity;
      if (awardRes) awardRes = { ...awardRes, at: -Infinity };
      say('Record sent ✓ It arrives in a minute or two.');
    }),

    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (inscription: number, to: string) => task('Confirm in the listening wallet…', async () => {
      const player = playerAddr();
      if (status?.state !== 'unlocked' || !player) throw new Error('Unlock your player first.');
      if (!Number.isSafeInteger(inscription) || inscription < 0) throw new Error('That cannot be sent.');
      if (sentNow(player)[String(inscription)]) throw new Error('That is already on its way.');
      const recipient = String(to ?? '').trim();
      if (!isMainnetStandardAddress(recipient)) throw new Error('Enter a Stacks address starting SP. A .btc name will not work here.');
      if (recipient === player) throw new Error('That is your player itself. Enter the address to send it to.');
      if (walletLacks('sendRecord')) throw new Error('The listening wallet box needs an update before it can send this. Try again shortly.');
      if (paying || liking || checkingLike || unresolvedAll().length) throw new Error('A payment is still confirming. Send as soon as it has.');
      await holdTab();
      const { balance: bal, nonce } = await deps.chain.account(player);
      if (bal < AWARD_FEE) throw new Error('Your player needs a little STX for the network fee.');
      const b = await ensureBridge();
      const r = await b.request<SendRecordResult>('listening.signSendRecord', { inscription, recipient, fee: AWARD_FEE.toString(), nonce: nonce.toString(), balance: bal.toString() });
      const tx = deserializeTransaction(r.raw) as any;
      if (r.from !== player || r.recipient !== recipient || r.inscription !== inscription || tx.payload?.functionName?.content !== 'transfer'
        || cvToJSON(tx.payload.functionArgs?.[0]).value !== String(inscription) || cvToJSON(tx.payload.functionArgs?.[2]).value !== recipient)
        throw new Error('The signed send does not match what was asked. Nothing was sent.');
      await deps.chain.broadcast(r.raw, r.txid);
      deps.store.set(sentKey(player), JSON.stringify({ ...sentNow(player), [String(inscription)]: { txid: r.txid, at: deps.now(), to: recipient } }));
      // The player's own record: the award view says it is on its way too.
      const a = awardNow();
      if (a?.state === 'claimed' && a.inscription === inscription) { deps.store.set(sendKey(player), JSON.stringify({ txid: r.txid, at: deps.now() })); if (awardRes) awardRes = { ...awardRes, at: -Infinity }; }
      balanceAt = -Infinity;
      say(`#${inscription} sent ✓ It arrives in a minute or two.`);
    }),

    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("Your player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (o: { order: string; to: string; amount: string; memo: string; split?: { contract: string; artistAmount: string; playsTo: string; plays: string; playsMemo: string; slot: number }; shares?: SharesView }, title?: string): Promise<string> => {
      const player = playerAddr();
      if (status?.state !== 'unlocked' || !player) throw new Error('Unlock your player first (under You).');
      if (walletLacks('payFromPlayer')) throw new Error('The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.');
      if (busy) throw new Error('Your player is busy. Try again in a moment.');
      if (paying || liking || checkingLike || unresolvedAll().length) throw new Error('A payment is still confirming. Buy as soon as it has.');
      if (o.shares && walletLacks('perSong')) throw new Error('The listening wallet box needs an update before your player can buy this album. Try again shortly, or pay from a Stacks wallet.');
      const amount = BigInt(o.amount), fee = o.shares ? purchaseSharesFee(sharesLegs(o.shares, o.memo).length) : o.split ? PURCHASE_SPLIT_FEE : PURCHASE_FEE;
      busy = 'Confirm in the listening wallet…'; error = ''; deps.changed();
      try {
        await holdTab();
        const { balance: bal, nonce } = await deps.chain.account(player);
        if (bal < amount + fee) { const t = (v: bigint) => stx(v).replace(/\.?0+$/, ""); throw new Error(`Your player has ${t(bal)} STX: this costs ${t(amount)} STX plus a ${t(fee)} STX network fee. Add plays under You, or pay from a Stacks wallet.`); }
        const b = await ensureBridge();
        const r = await b.request<SignPurchaseResult>('listening.signPurchase', {
          order: o.order, ...(title ? { title } : {}), to: o.to, amount: o.amount, memo: o.memo, ...(o.shares ? { shares: o.shares } : o.split ? { split: o.split } : {}),
          fee: fee.toString(), nonce: nonce.toString(), balance: bal.toString()
        } satisfies SignPurchaseParams);
        // What was signed must be exactly what was asked: from this player, to this artist, this amount.
        const tx = deserializeTransaction(r.raw) as any;
        const fromOk = r.from === player && r.to === o.to && r.amount === o.amount;
        const sendMany = (contract: string) => tx.payload?.functionName?.content === 'send-many' && `${addressToString(tx.payload.contractAddress)}.${tx.payload.contractName?.content}` === contract;
        // Per song: every part exactly as the order says, in order (to, amount, memo), and nothing else.
        const legsOk = () => {
          try {
            const got = (cvToJSON(tx.payload.functionArgs[0]) as any).value as any[];
            const want = sharesLegs(o.shares!, o.memo);
            const memoOf = (hex: string) => new TextDecoder().decode(Uint8Array.from((hex.replace(/^0x/, '').match(/../g) ?? []).map((h) => parseInt(h, 16))));
            return got.length === want.length && want.every((w, i) => got[i].value.to.value === w.to && String(got[i].value.ustx.value) === w.ustx.toString() && memoOf(String(got[i].value.memo.value)) === w.memo);
          } catch { return false; }
        };
        const shapeOk = o.shares ? sendMany(o.shares.contract) && legsOk()
          : o.split
          ? sendMany(o.split.contract)
          : cvToJSON(tx.payload?.recipient).value === o.to && String(tx.payload?.amount) === o.amount;
        if (!fromOk || !shapeOk) throw new Error('The signed payment does not match the order. Nothing was paid.');
        await deps.chain.broadcast(r.raw, r.txid);
        balanceAt = -Infinity;
        return r.txid;
      } finally { busy = null; deps.changed(); }
    },

    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: (): bigint | undefined => likeBalance(),
    canPayFromPlayer: (): boolean => status?.state === 'unlocked' && !!playerAddr() && !walletLacks('payFromPlayer'),
    /** The network fee for paying an order from the player: plain, split (plays included), or per song (more parts). */
    purchaseFee: (o: { split?: unknown; shares?: SharesView; memo?: string } | boolean): bigint =>
      typeof o === 'boolean' ? (o ? PURCHASE_SPLIT_FEE : PURCHASE_FEE)
        : o.shares ? purchaseSharesFee(sharesLegs(o.shares, o.memo ?? '').length) : o.split ? PURCHASE_SPLIT_FEE : PURCHASE_FEE,

    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: (): Record<string, { txid: string; at: number; to: string }> => { const p = playerAddr(); return p ? sentNow(p) : {}; },

    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (release: string, to: string, shown: { title?: string; copy?: number } = {}): Promise<SignGiveResult> => {
      const player = playerAddr();
      if (status?.state !== 'unlocked' || !player) throw new Error('Unlock your player first.');
      if (walletLacks('give')) throw new Error('The listening wallet box needs an update before it can give a copy. Try again shortly.');
      const recipient = String(to ?? '').trim();
      if (!isMainnetStandardAddress(recipient)) throw new Error('Enter a Stacks address starting SP. A .btc name will not work here.');
      if (recipient === player) throw new Error('That is your player itself. Enter the player to give it to.');
      if (busy) throw new Error('Your player is busy. Try again in a moment.');
      busy = 'Confirm in the listening wallet…'; error = ''; deps.changed();
      try {
        const b = await ensureBridge();
        const r = await b.request<SignGiveResult>('listening.signGive', { release, to: recipient, ...shown } satisfies SignGiveParams);
        if (r?.request?.release !== release || r.request.to !== recipient || r.request.from !== player) throw new Error('The signed gift does not match what was asked. Nothing was given.');
        return r;
      } finally { busy = null; deps.changed(); }
    },

    lock: () => task('Locking…', async () => {
      forgetQueue();
      await bridge?.request('listening.lock');
      balance = undefined;
      say('Locked ✓');
    }),

    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (address: string) => {
      const a = String(address ?? '').trim();
      if (!status?.address) return say('', 'Unlock the listening wallet first.');
      if (!isMainnetStandardAddress(a)) return say('', 'Enter a standard mainnet address (it starts with SP).');
      if (a === status.address) return say('', 'That is this listening wallet itself. Enter a different address.');
      deps.store.set(chosenKey(status.address), a);
      say('Returns will go to that address. You confirm it in the listening wallet before anything is sent.');
    },
    clearReturnAddress: () => {
      if (status?.address) deps.store.set(chosenKey(status.address), '');
      deps.changed();
    },

    returnFunds: (mode: ReturnMode) => task('Check the return in the listening wallet…', async () => {
      if (!usable()) throw new Error('Connect your wallet first.');
      if (!status?.address) throw new Error('Unlock the listening wallet first.');
      // A gifted wallet splits its balance by where each part came from (the gift, and each top-up).
      if (ledgerReturns()) return returnByLedger(mode);
      // A linked main wallet always wins; otherwise the destination is the one the listener chose
      // or the funder found on chain. The frame shows the full address and the listener confirms it.
      const target = returnTarget();
      if (!target) throw new Error(solo() ? 'Choose where to send the funds first.' : 'Link your main wallet first.');
      if (target.kind !== 'linked' && walletLacks('standalone')) throw new Error('The listening wallet box needs an update before it can return to another address. Try again shortly.');
      if (unresolved().length) throw new Error('Wait for the pending payment to confirm, then return funds.');
      await sendReturn({ mode, to: target.to, linked: target.kind === 'linked' });
      if (mode === 'all') setPayingOn(false);
      say(mode === 'all'
        ? (target.kind === 'linked' ? 'Returned to your wallet ✓ Paying is off.' : 'Returned ✓ Paying is off.')
        : 'Excess returned ✓ Switch paying back on to continue.');
    })
  };

  /**
   * A song heard for 30 seconds (half of a shorter song) is a play, and a play gets paid. It is queued the
   * moment it is heard and paid as soon as the wallet is free: only one transaction can be in flight per
   * wallet (nonces), so a like, a return or an earlier play still confirming used to make a play that
   * crossed 30 seconds at that moment go unpaid. Never throws and never affects playback.
   */
  type Heard = { song: number; id: string; title?: string; artist?: string; at: number };
  const queue: Heard[] = [];
  const QUEUE_MAX = 10;
  const QUEUE_TTL_MS = 30 * 60_000;
  let draining = false;
  /**
   * A brand-new player's first song starts before the player has its plays (page.ts, the intro song). Until this
   * time a play heard meanwhile is kept and paid when the plays land, instead of being let through unpaid.
   */
  let firstPlayHoldUntil = 0;
  const holdingFirstPlay = (s: Step) => deps.now() < firstPlayHoldUntil && (s === 'intro' || s === 'locked' || s === 'link' || (s === 'fund' && arrivalExpected()));
  const walletBusy = () => paying || !!busy || liking || checkingLike;
  const forgetQueue = () => { if (queue.length) { queue.length = 0; deps.changed(); } };

  async function onListened(detail: { song: number; id: string; title?: string; artist?: string }) {
    if (!queue.some((q) => q.id === detail.id) && !entries().some((e) => e.id === detail.id)) {
      queue.push({ ...detail, at: deps.now() });
      if (queue.length > QUEUE_MAX) queue.shift(); // oldest first: a long backlog is not worth paying hours later
    }
    if (walletBusy() || unresolved().length) {
      const n = queue.length;
      message = `Queued ${n === 1 ? 'this song' : n + ' songs'}: paid as soon as the wallet is free.`;
      deps.changed();
    }
    await drain();
  }

  /** Pay queued songs one at a time, oldest first. Called when a play is heard and whenever the wallet frees up. */
  async function drain() {
    if (draining) return;
    draining = true;
    try {
      while (queue.length) {
        while (queue.length && deps.now() - queue[0].at > QUEUE_TTL_MS) queue.shift(); // too old: that listen plays free
        if (!queue.length || walletBusy()) return; // the blocker calls drain() again when it finishes
        const outcome = await payOne(queue[0]);
        if (outcome === 'wait') return; // retried after the earlier transaction confirms (refresh)
        queue.shift();
      }
    } finally { draining = false; deps.changed(); }
  }

  /** 'wait' keeps the song queued; 'done' drops it (paid, or not payable now: it plays free). */
  async function payOne(detail: Heard): Promise<'wait' | 'done'> {
    paying = true;
    try {
      // Background tabs barely run timers: catch up on confirmations and the kill switch here.
      await refresh();
      const s = step();
      if (s === 'loading' || holdingFirstPlay(s)) return 'wait';
      if (s !== 'ready' || !payingOn() || !status?.session || status.session.playsLeft < 1 || !lockHeld) return 'done';
      // The album's own plays are used up: its songs are paid from the main credits (the player's own wallet).
      const main = fromMain();
      if (main ? entries(likeAddr()).some((e) => UNRESOLVED.includes(e.status)) : unresolved().length) return 'wait'; // one transaction in flight per wallet
      if (!verified) { await deps.chain.verify(); verified = true; }
      const listening = main ? likeAddr()! : status.address!;
      const { balance: b, nonce } = await deps.chain.account(listening);
      if (main) rootBalance = { for: listening, value: b, at: deps.now() }; else { balance = b; balanceAt = deps.now(); }
      const recipient = await deps.chain.owner(RADIO_CORE_INDEX, detail.song);
      if (recipient === listening || recipient === status.address || recipient === creditMain()) return 'done'; // you hold this song: plays free
      const signed = await bridge!.request<SignedResult>('listening.signPlay', {
        core: RADIO_CORE_INDEX, song: detail.song, receipt: detail.id, fee: fee().toString(), nonce: nonce.toString(), balance: b.toString(), ...(main ? { from: 'root' } : {})
      });
      const entry: Entry = {
        id: detail.id, address: listening, kind: 'play', core: RADIO_CORE_INDEX, song: detail.song, recipient, amount: '50',
        fee: fee().toString(), nonce: nonce.toString(), created: deps.now(), status: 'signed', raw: signed.raw, txid: signed.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...(detail.title ? { title: String(detail.title).slice(0, 120) } : {}),
        ...(detail.artist ? { artist: String(detail.artist).slice(0, 120) } : {})
      } as Entry;
      deps.validate(entry);
      saveEntry(entry);
      const label = detail.title ? `“${detail.title}”${detail.artist ? ` by ${detail.artist}` : ''}` : `song #${detail.song}`;
      try { await deps.chain.broadcast(signed.raw, signed.txid); saveEntry({ ...entry, status: 'pending' }); message = `♪ Paid ${label}${main ? ' from your main credits' : ''}`; error = ''; }
      catch (e) {
        saveEntry({ ...entry, status: definitelyRejected(e) ? 'failed' : 'unknown', note: (e as Error).message, ...(definitelyRejected(e) ? { raw: undefined } : {}) });
        error = (e as Error).message;
      }
      status = await readStatus(bridge!);
      return 'done';
    } catch (e) {
      const why = e instanceof Error ? e.message : 'payment unavailable';
      // A gift player has no free mode: the song stays queued (and counts against the plays) and is tried again.
      if (giftNow()?.player) { message = 'Payment is taking a moment: ' + why; return 'wait'; }
      message = 'This song played free: ' + why;
      return 'done';
    } finally {
      paying = false;
      deps.changed();
    }
  }

  /**
   * The radio's heart on the pay-per-play radio: once a listener has a listening wallet, every tap
   * toggles the like from it, straight on the likes contract (0.0003 STX). It never opens the
   * main-wallet page; anything missing (locked, not linked, no funds) is said in the panel instead.
   */
  function heart(d: { song: number; title?: string; artist?: string; likedBy?: string[] }): boolean {
    if (!gate?.here || !['ready', 'fund', 'over', 'locked', 'link', 'loading'].includes(step())) return false;
    if (walletLacks('like')) return false; // an older wallet box cannot sign likes: the main wallet does it
    void toggleLike(d);
    return true;
  }

  async function toggleLike(d: { song: number; title?: string; artist?: string; likedBy?: string[] }) {
    const label = d.title ? `“${d.title}”` : `song #${d.song}`;
    const fail = (m: string) => { error = m; message = ''; try { deps.likeFailed?.(d.song); } catch { /* radio */ } deps.changed(); };
    // Likes are signed by the passkey's own wallet. While an album wallet is open its funds and plays are its own business:
    // only the main listener wallet's funds matter for a like.
    const album = albumOpen();
    const s0 = step(), main = creditMain();
    const s = album && (s0 === 'fund' || s0 === 'over') ? 'ready' : s0;
    // Passkey-only: the listening address itself is the liker.
    const who = solo() ? likeAddr() : main;
    if (s === 'locked') {
      likeAfterUnlock = { ...d, at: deps.now() };
      say(`Unlock to like ${label}. It sends straight after.`);
      return;
    }
    if (s === 'wrong-wallet') return fail(wrongWalletMessage());
    if (s === 'link') return fail('Link the listening wallet to your main wallet first, so your likes count for it.');
    if (solo() && walletLacks('standalone')) return fail('The listening wallet box needs an update before it can like on its own. Try again shortly.');
    if (s === 'fund') return fail('Top up the listening wallet to like: each like or unlike costs 0.0003 STX.');
    if (s === 'over') return fail('Return the excess first: the listening wallet holds more than 1 STX.');
    if (album) {
      await refreshRootBalance(true);
      const b = likeBalance();
      if (likeLow(b)) { deps.changed(); return fail(OUT_OF_LIKES); }
    }
    if (s !== 'ready' || !who) return fail('Still checking the listening wallet. Try the heart again in a moment.');
    if (!status?.session) return fail('Paying is switched off. Switch it on to like from the listening wallet.');
    if (!lockHeld) return fail('Pay-per-play is running in another tab. Like from that tab.');
    // One like per song at a time: locked until the last one confirms, then 3 more seconds, so a
    // like cannot be toggled on and off in quick succession (each costs a network fee).
    const previous = entries(likeAddr()).find((e) => e.kind === 'like' && e.song === d.song);
    if (previous && UNRESOLVED.includes(previous.status))
      return fail(`Your last like for ${label} is still on its way. It can change again once it confirms.`);
    if (liking) return fail('One like at a time: your last one is still being sent.');
    if (previous?.status === 'confirmed' && deps.now() - (previous.confirmedAt ?? 0) < LIKE_COOLDOWN_MS)
      return fail(`Your like for ${label} has only just confirmed. Try again in a moment.`);
    // Read the song's current state (it may have changed on another device), so the tap toggles it.
    let by: string[] | undefined;
    checkingLike = true;
    try { by = deps.likeState ? (await deps.likeState(who, d.song)).by : d.likedBy ?? []; }
    catch { by = d.likedBy; }
    finally { checkingLike = false; } // like() below takes over synchronously, before any await
    if (!by) return fail(`Could not check ${label} right now. Try the heart again.`);
    const listening = likeAddr()!;
    // The likes list can lag a few minutes behind a like this wallet has already seen confirm: trust our own
    // recent confirmed like or unlike of this song over a stale read, so the next tap goes the right way.
    const lastSure = previous?.status === 'confirmed' && typeof previous.liked === 'boolean' && deps.now() - (previous.confirmedAt ?? previous.created) < 5 * 60_000 ? previous.liked : undefined;
    const mine = lastSure ?? by.includes(listening);
    if (!mine && by.some((a) => a !== listening)) return fail(solo()
      ? `${label} was liked from another wallet of yours. Unlike it there.`
      : `${label} was liked from your main wallet${by.includes(main!) ? '' : ' or another listening wallet'}. Unlike it there (♥ ON-CHAIN).`);
    await like({ song: d.song, liked: !mine, title: d.title, artist: d.artist });
  }

  /** Sign and send a like/unlike from the listening wallet. Never throws. */
  async function like(d: { song: number; liked: boolean; title?: string; artist?: string }) {
    if (liking) { say('Still sending your last like. Try again in a moment.'); return; }
    liking = true;
    const label = d.title ? `“${d.title}”${d.artist ? ` by ${d.artist}` : ''}` : `song #${d.song}`;
    const wait = deps.wait ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
    try {
      say(`${d.liked ? 'Liking' : 'Unliking'} ${label}…`);
      // One transaction in flight per wallet (nonces): wait up to 2 minutes for an earlier one to confirm.
      const until = deps.now() + 120_000;
      while (paying || (albumOpen() ? entries(likeAddr()).some((e) => UNRESOLVED.includes(e.status)) : unresolved().length)) {
        if (deps.now() > until) throw new Error('An earlier payment is still confirming. Try the like again shortly.');
        await wait(5_000);
        await refresh(true);
      }
      if ((!albumOpen() && step() !== 'ready') || status?.state !== 'unlocked' || !status.session) throw new Error('Paying stopped before the like was sent.');
      const listening = likeAddr()!;
      const { balance: b, nonce } = await deps.chain.account(listening);
      if (albumOpen()) rootBalance = { for: listening, value: b, at: deps.now() };
      else { balance = b; balanceAt = deps.now(); }
      if (likeLow(b)) throw new Error(OUT_OF_LIKES);
      const signed = await bridge!.request<SignedResult>('listening.signLike', {
        song: d.song, liked: d.liked, fee: likeFee().toString(), nonce: nonce.toString(), balance: b.toString()
      });
      const entry = {
        id: randomId(), address: listening, kind: 'like', core: 0, song: d.song, liked: d.liked, recipient: '', amount: '0',
        fee: likeFee().toString(), nonce: nonce.toString(), created: deps.now(), status: 'signed', raw: signed.raw, txid: signed.txid,
        ...(d.title ? { title: String(d.title).slice(0, 120) } : {}),
        ...(d.artist ? { artist: String(d.artist).slice(0, 120) } : {})
      } as Entry;
      deps.validate(entry);
      saveEntry(entry);
      try {
        await deps.chain.broadcast(signed.raw, signed.txid);
        saveEntry({ ...entry, status: 'pending' });
        message = `${d.liked ? '♥ Liked' : 'Unliked'} ${label}`;
        error = '';
        try { deps.likeSent?.(d.song, d.liked); } catch { /* radio */ }
      } catch (e) {
        saveEntry({ ...entry, status: definitelyRejected(e) ? 'failed' : 'unknown', note: (e as Error).message, ...(definitelyRejected(e) ? { raw: undefined } : {}) });
        error = (e as Error).message;
        if (definitelyRejected(e)) try { deps.likeFailed?.(d.song); } catch { /* radio */ }
      }
      status = await readStatus(bridge!);
    } catch (e) {
      error = 'Like not sent: ' + (e instanceof Error ? e.message : 'the listening wallet is unavailable');
      try { deps.likeFailed?.(d.song); } catch { /* radio */ }
    } finally {
      liking = false;
      deps.changed();
      void drain(); // a play that crossed 30 seconds while this like was signing is paid next
    }
  }

  return { snapshot, refresh, onListened, heart, toggleLike, ...actions };
}
