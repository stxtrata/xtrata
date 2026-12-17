/**
 * Listening wallet engine. Runs ONLY inside the wallet origin (wallet.xtrata.xyz).
 *
 * The key is derived from the passkey on unlock (derive.ts), kept in this module's
 * memory, and dropped on lock or when the frame unloads. Nothing secret is written to
 * storage: the store holds only credential ids, addresses and public link signatures.
 *
 * Every interactive step (create, unlock, approve spending, return funds) is shown and
 * confirmed INSIDE this frame, so the embedding page can ask but cannot approve.
 */
import { makeContractCall, makeSTXTokenTransfer } from '@stacks/transactions';
import { deriveSlotIdentity, isSlot, listeningBase, type ListeningIdentity } from '../../lib/listening-wallet/derive';
import { decoyWords, derivePhraseSlot, isPhraseUserId, newPhraseUserId, phraseBase, phraseFromPrf, type PhraseBase } from '../../lib/listening-wallet/phrase';
import { signSlotBinding, validateSlotBinding } from '../../lib/listening-wallet/slots';
import { isMainnetStandardAddress, signLink, verifyLinkSignature } from '../../lib/listening-wallet/link';
import {
  costPerPlay, LIKE_FEE, MOVE_FEE_CAP, MOVE_MIN, RESERVE, returnPlan, SessionLedger, stx, TARGET, validateSessionTerms, type SessionTerms
} from '../../lib/listening-wallet/policy';
import { AWARDS_DROP, awardClaimOptions, inscriptionSendOptions, likeCallOptions, moveTransferOptions, playCallOptions, PURCHASE_FEE_CAP, purchaseSharesFee, purchaseSharesOptions, purchaseSplitOptions, purchaseTransferOptions, returnTransferOptions } from '../../lib/listening-wallet/tx';
import { AWARD_CLASS, AWARD_CLASS_NAME, parseRecord } from '../../lib/music-awards/record';
import { playerHash, validatePlayer, type PlayerDefinition } from '../../lib/listening-wallet/gift-players';
import { isOrderId, orderMemo, releaseDigest, SHARES_MAX_LEGS, playsMemo as playsMemoOf, PRICE_MAX, SEND_MANY, signGiveRequest, signShelfRequest, validateGiveRequest, validateShelfRequest, type ShelfAction } from '../../lib/music-releases/release';
import { asSignedBackup, signBackupProof, validateBackupProof, verifyBackupProof } from '../../lib/listening-wallet/backup';
import { contentHash, editionLabel, HUMAN_DEFINITIONS, HUMAN_NOW, PAYOUT_TEXT, humanDigest, playsFor, shopNoteDigest, signDigest, termsDigest, validateContent, validateHuman, validateShopNote, validateTerms, type EditionContent } from '../../lib/music-releases/edition';
import type {
  BackupProofResult, BindSlotParams, BindSlotResult, LinkParams, LinkResult, MoveParams, MoveResult, OpenSlotResult, ReturnParams, ReturnResult, SessionSummary, SignedResult, SignLikeParams,
  SendRecordParams, SendRecordResult, SignPurchaseParams, SignPurchaseResult, SignListenerParams, SignListenerResult, SignCompilationParams, SignCompilationResult, SignEditionParams, SignEditionResult, SignEditionStatementParams, SignEditionStatementResult, SignGiveParams, SignGiveResult, SignShelfParams, SignShelfResult, SignAwardParams, SignAwardResult, SignPlayParams, SlotAddressResult, SlotParams, StatusParams, StatusResult, TermsParams, UnlockParams, UnlockResult
} from '../../lib/listening-wallet/messages';
import { LISTENING_FEATURES } from '../../lib/listening-wallet/messages';
import { signListenerStatement, validateListenerStatement, type ListenerStatement } from '../../lib/listening-wallet/listener';


export interface PasskeyPort {
  /** WebAuthn present at all. PRF support is only known after a real ceremony. */
  available(): boolean;
  /**
   * Create a discoverable passkey; `prf` is set when the authenticator evaluated PRF at creation.
   * `exclude` lists existing listening-wallet credentials the authenticator must not duplicate: given when making a
   * wallet with no main wallet, empty when making one for a specific main wallet (a new passkey beside the others).
   */
  create(exclude?: string[], name?: string, userId?: string): Promise<{ credentialId: string; prf?: Uint8Array }>;
  /**
   * Assertion with PRF. Without a credential id the browser offers any listening-wallet passkey. `userHandle` is the
   * passkey's public user id (base64url), used to recognise a passkey made in another tab.
   */
  evaluate(credentialId?: string): Promise<{ credentialId: string; prf: Uint8Array; userHandle?: string }>;
  /**
   * True where passkeys cannot be CREATED inside this frame (WebKit: Safari and every iPhone browser refuse
   * creation in a cross-origin frame, though they allow sign-in). The passkey is then made on a top-level
   * wallet page in a new tab (`openCreator`), and the frame signs in with it as usual.
   */
  createsInNewTab?(): boolean;
  /**
   * True when that top-level page opens in THIS tab and sends the listener back to the radio afterwards (the radio
   * reloads and the frame carries on from its pending record), instead of a second tab they must close.
   */
  createsInSameTab?(): boolean;
  /**
   * Opens the top-level create page. Must run synchronously inside the listener's tap (popup rules). `userId` (16 random
   * bytes, base64url, public) becomes the new passkey's user id, so the frame can tell that exact passkey apart.
   */
  openCreator?(exclude: string[], name: string, userId: string): void;
}

export interface Panel {
  kind: 'forget' | 'create' | 'confirm-passkey' | 'verify-passkey' | 'unlock' | 'session' | 'return' | 'link' | 'backup' | 'phrase' | 'phrase-check' | 'award' | 'send-record' | 'give' | 'edition' | 'purchase' | 'listener';
  title: string;
  /**
   * One or two plain lines shown above the button. When set, `lines` and `warnings` fold into a
   * "Details" section below it, so the button is in view without scrolling. Without it, every line
   * stays visible (used where the detail IS the thing to check, e.g. the full return address).
   */
  summary?: string;
  lines: string[];
  confirmLabel: string;
  /** Lines the listener must not miss (shown as warnings). */
  warnings?: string[];
  /**
   * A second choice beside the confirm button (the casino wallet's "Make a new one"). Shown only when `act` is also given an
   * `alt` action and the frame has a #p-alt button; the radio never uses it.
   */
  altLabel?: string;
  /** The backup words, shown in order as a numbered grid (kind 'phrase'). They exist only inside the wallet origin. */
  words?: string[];
  /**
   * One question with a few answers to tap (kind 'phrase-check'). The frame writes the tapped answer's index into
   * `chosen` and keeps confirm off until there is one; the action reads it.
   */
  pick?: { options: string[]; chosen: number | null };
}

/**
 * The secret every wallet of a passkey is derived from, held in memory while unlocked. Version 1 (derive.ts): the
 * passkey's secret itself, as a non-extractable key. Version 2 (phrase.ts): the accounts node of its 24-word phrase.
 */
export type WalletBase = { v: 1; key: CryptoKey } | { v: 2; phrase: PhraseBase };
const baseFor = async (v: 1 | 2, prf: Uint8Array): Promise<WalletBase> => (v === 2 ? { v: 2, phrase: await phraseBase(prf) } : { v: 1, key: await listeningBase(prf) });
const slotOf = async (b: WalletBase, n: number): Promise<ListeningIdentity> => (b.v === 2 ? derivePhraseSlot(b.phrase, n) : deriveSlotIdentity(b.key, n));
const wipeBase = (b: WalletBase | null) => { if (b?.v === 2) b.phrase.wipe(); };

export interface IdleView {
  state: StatusResult['state'];
  address?: string;
  linked?: string;
  session: SessionSummary | null;
}

export interface UiPort {
  /**
   * Show `panel` and wait. When the listener presses confirm, `action` runs inside that
   * click handler (WebAuthn needs the user activation) and its result resolves the promise.
   * Cancel rejects with CancelledError.
   */
  act<T>(panel: Panel, action: () => Promise<T>, alt?: () => Promise<T>): Promise<T>;
  /**
   * Withdraw the open panel as if Cancel were pressed, unless its confirmed action is already
   * running. Returns whether a waiting panel was withdrawn. Withdrawing can never approve anything.
   */
  cancel(): boolean;
  idle(view: IdleView): void;
}

export interface StorePort {
  get(key: string): string | null;
  set(key: string, value: string): void;
}

export class CancelledError extends Error {
  readonly code = 'CANCELLED';
  constructor(message = 'Cancelled in the listening wallet. Nothing was signed.') { super(message); this.name = 'CancelledError'; }
}

interface WalletRecord {
  credentialId: string;
  address: string;
  link?: { main: string; issued: number; mainSignature: string };
  /**
   * Checked once, not twice: a free starter player made with `quick` (one passkey tap fewer). Status reports it as
   * `unproven`; the second, matching check happens at the next unlock or through `listening.prove`, and clears this.
   * The radio asks for that check before the listener adds anything of their own.
   */
  once?: true;
  /** The name this box gave the passkey when it made it, when it gave one. Shown so passkeys can be told apart. */
  name?: string;
  /**
   * 2: a player with a backup phrase (phrase.ts). Absent: version 1, the passkey's secret itself (derive.ts). Fixed
   * when the passkey was made; a version 1 player never becomes version 2 (its address would change).
   */
  v?: 2;
  /** When the listener finished writing down and checking the backup words on this device. Version 2 only. */
  backedUp?: number;
}
/**
 * A passkey this device has made but not yet proven. Only public ids are kept (never a secret). If the page reloads,
 * the panel is closed or the phone discards the tab before the check finishes, the next attempt picks this up instead
 * of making a second passkey beside it. Nothing is ever funded against it: it becomes a wallet only through `remember`,
 * after the PRF check (docs/PASSKEY-WALLET.md §3.1), and that clears it.
 */
interface PendingPasskey { at: number; tries: number; credentialId?: string; userId?: string; label?: string; v?: 2 }
interface Stored { version: 1; wallets: WalletRecord[]; last?: string; pending?: PendingPasskey }
/** A half-made passkey is picked up for a day; after this many failed pick-ups it is dropped and a fresh one is made. */
const PENDING_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const PENDING_MAX_TRIES = 3;

const STORE_KEY = 'xtrata.listening-wallet.v1';
const MAX_WALLETS = 25;
const short = (a: string) => a.slice(0, 6) + '…' + a.slice(-4);
/** STX without trailing zeros, for the one-line summaries (0.00035, 1). */
const stxs = (v: bigint) => stx(v).replace(/\.?0+$/, '');
/** The one-line terms: price per song and the cap before it asks again. */
const toHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const equalBytes = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((v, i) => v === b[i]);

function bigintParam(value: unknown, label: string): bigint {
  if (typeof value !== 'string' || !/^(0|[1-9]\d{0,17})$/.test(value)) throw new Error(`Invalid ${label}.`);
  return BigInt(value);
}

function termsFrom(params: TermsParams | undefined, now: number): SessionTerms | undefined {
  if (!params) return undefined;
  return validateSessionTerms({
    fee: bigintParam(params.fee, 'fee'),
    maxPlays: params.maxPlays,
    budget: bigintParam(params.budget, 'budget'),
    expires: params.expires
  }, now);
}

function termsLines(t: SessionTerms): string[] {
  return [
    `Each song you listen to for 30 seconds pays ${stx(50n)} STX to its holder, plus a ${stx(t.fee)} STX network fee.`,
    t.maxPlays === 1
      ? 'This approves ONE paid play.'
      : `It keeps paying until you switch it off or the wallet runs out, for up to ${stx(t.budget)} STX before it asks again.`,
    'Songs skipped before 30 seconds play free, and paused or muted time does not count.',
    `Tapping the radio's heart likes or unlikes from this wallet too, for a ${stx(LIKE_FEE)} STX network fee, and counts for your linked main wallet (or for this listening address if none is linked).`
  ];
}

export function createListeningEngine(deps: {
  passkey: PasskeyPort;
  ui: UiPort;
  store: StorePort;
  now?: () => number;
}) {
  const now = deps.now ?? Date.now;
  /** The open wallet: the passkey's own (slot 0) or one derived from it for an album (slot n). */
  let identity: ListeningIdentity | null = null;
  /** The passkey's own wallet, and the non-extractable key every other wallet is derived from. Both drop on lock. */
  let root: ListeningIdentity | null = null;
  let base: WalletBase | null = null;
  let slot = 0;
  let credentialId: string | null = null;
  let ledger: SessionLedger | null = null;
  let interactive = false;
  let signing = false;

  const load = (): Stored => {
    try {
      const parsed = JSON.parse(deps.store.get(STORE_KEY) || 'null');
      if (parsed?.version === 1 && Array.isArray(parsed.wallets)) return parsed;
    } catch { /* fall through */ }
    return { version: 1, wallets: [] };
  };
  const save = (s: Stored) => deps.store.set(STORE_KEY, JSON.stringify(s));
  const record = (id: string | null) => (id ? load().wallets.find((w) => w.credentialId === id) : undefined);
  const lastRecord = () => { const s = load(); return s.wallets.find((w) => w.credentialId === s.last); };
  const remember = (rec: WalletRecord) => {
    const s = load();
    // One listening wallet per main-wallet address, plus a passkey-only one: never silently forget a wallet that may hold funds.
    s.wallets = [rec, ...s.wallets.filter((w) => w.credentialId !== rec.credentialId)].slice(0, MAX_WALLETS);
    s.last = rec.credentialId;
    delete s.pending; // a proven passkey is a wallet now
    save(s);
  };
  const pendingNow = (): PendingPasskey | undefined => {
    const p = load().pending;
    return p && now() - p.at < PENDING_MAX_AGE_MS && p.tries < PENDING_MAX_TRIES ? p : undefined;
  };
  const setPending = (p: PendingPasskey | undefined) => {
    const s = load();
    if (!p && !s.pending) return; // nothing to forget: write nothing
    if (p) s.pending = p; else delete s.pending;
    save(s);
  };
  /**
   * After a failure while proving a passkey. A cancelled or retryable one (closed panel, cancelled prompt, wrong choice in the
   * list) keeps the passkey for the next try. A definite one (an unstable PRF result) forgets it: start over, as §3.1 says.
   */
  const afterFailure = (resume: PendingPasskey | undefined, e: unknown) => {
    const keep = e instanceof CancelledError || !!(e as { retryable?: boolean })?.retryable;
    if (!keep) setPending(undefined);
    else if (resume) setPending({ ...resume, tries: resume.tries + 1 });
  };

  const summary = (): SessionSummary | null => {
    if (!ledger) return null;
    const x = ledger.summary;
    return { plays: x.plays, spent: x.spent.toString(), playsLeft: x.playsLeft, budgetLeft: x.budgetLeft.toString(), expires: x.expires };
  };

  const features = [...LISTENING_FEATURES];
  const validMain = (m: unknown): string | undefined => (typeof m === 'string' && isMainnetStandardAddress(m) ? m : undefined);
  /**
   * Which of this device's listening wallets serves a connected main wallet: the one linked to it; else a wallet
   * that was never linked (a passkey-only one) which that wallet can claim by linking; else none, and the page
   * offers a new one. Without a main wallet, the one used last. A wallet linked to a DIFFERENT main wallet is
   * never offered: each address keeps its own plays, likes and funds.
   */
  const pick = (main?: string): WalletRecord | undefined => {
    if (!main) return lastRecord();
    const wallets = load().wallets;
    return wallets.find((w) => w.link?.main === main) ?? wallets.find((w) => !w.link);
  };
  // The main wallet the open listening wallet was unlocked for, and the one the idle view follows.
  let unlockedFor: string | undefined;
  let viewMain: string | undefined;
  /** Main wallets the device's OTHER listening wallets belong to: not the reported wallet's, and not the connected one. */
  const othersOf = (shown: WalletRecord | undefined, main?: string): { others?: string[] } => {
    const mine = new Set([shown?.link?.main, main].filter(Boolean));
    const others = [...new Set(load().wallets.flatMap((w) => (w.link && !mine.has(w.link.main) ? [w.link.main] : [])))];
    return others.length ? { others } : {};
  };
  /** Version 2 players can write down backup words; whether that was done on this device. */
  // The field is `hasBackup`, never `phrase`: the bridge refuses any reply with a key that reads like key material
  // (protocol.ts assertNoSecrets), and a reply it refuses is a player nobody can make or open.
  const backupOf = (w: WalletRecord | undefined): { hasBackup?: true; backedUp?: true; passkeyName?: string } =>
    ({ ...(w?.v === 2 ? { hasBackup: true as const, ...(w.backedUp ? { backedUp: true as const } : {}) } : {}), ...(w?.name ? { passkeyName: w.name } : {}) });
  /**
   * The open player's backup words were written down and checked on this device. Only then may it hold more than
   * 1 STX and keep paying: losing the passkey no longer loses the money. What one approval may spend is unchanged.
   */
  const backedUpNow = () => !!record(credentialId)?.backedUp;
  const status = (main?: string): StatusResult => {
    if (!deps.passkey.available()) return { state: 'unsupported', session: null, features };
    if (identity) {
      const open = record(credentialId);
      return { state: 'unlocked', address: identity.address, slot, root: (root ?? identity).address, linked: open?.link?.main, ...(open?.once ? { unproven: true as const } : {}), ...backupOf(open), ...othersOf(open, main), session: summary(), features };
    }
    const last = pick(main);
    return last
      ? { state: 'known', address: last.address, linked: last.link?.main, ...(last.once ? { unproven: true as const } : {}), ...backupOf(last), ...othersOf(last, main), session: null, features }
      : { state: 'none', ...othersOf(undefined, main), session: null, features };
  };
  const refreshIdle = () => deps.ui.idle(status(viewMain));
  const lockNow = () => { wipeBase(base); identity = null; root = null; base = null; slot = 0; ledger = null; credentialId = null; unlockedFor = undefined; };

  /** One panel at a time: the listener answers inside the frame, so stacking prompts would confuse. */
  async function interact<T>(run: () => Promise<T>): Promise<T> {
    if (interactive) throw new Error('The listening wallet is already waiting for you in its panel.');
    interactive = true;
    try { return await run(); } finally { interactive = false; refreshIdle(); }
  }

  const requireUnlocked = () => {
    if (!identity) throw new Error('Unlock the listening wallet first.');
    return identity;
  };

  async function create(terms?: SessionTerms, main?: string, quick = false, another = false): Promise<{ id: ListeningIdentity; base: WalletBase }> {
    const existing = load().wallets;
    // `another`: a deliberate second player on a device that already has one. Like a wallet for a specific address, it
    // must be a NEW passkey beside the others, so nothing is excluded (an authenticator refuses to make a passkey while
    // an excluded one is on it). It gets a name with a tag, so the two can be told apart in the device's passkey list.
    // Asked for at all (even on a device with no player left, after an old one was removed): the passkey still gets its
    // tagged name, so it can never be mistaken for an older "Xtrata listening wallet" passkey still on the phone.
    const tagged = another && !main;
    another = tagged && existing.length > 0;
    const exclude = main || another ? [] : existing.map((w) => w.credentialId);
    const anotherId = tagged ? crypto.getRandomValues(new Uint8Array(16)) : null;
    const tagOf = (b: Uint8Array) => Array.from(b.slice(0, 2), (x) => x.toString(16).padStart(2, '0')).join('').toUpperCase();
    const name = main ? `Xtrata listening wallet · ${short(main)}` : anotherId ? `Xtrata player · ${tagOf(anotherId)}` : undefined;
    const createPanel: Panel = {
      kind: 'create',
      title: another ? 'Make a new player' : 'Make your player',
      // One glance, in a listener's words: no prices or wallet talk. The costs and the 1 STX rule are under Details.
      summary: another
        ? `A new, separate player with its own passkey${name ? ` (“${name}”)` : ''}. Your other player and everything in it stay exactly as they are.`
        : 'Kept on this device with your passkey. No app or account needed.'
          + (existing.length ? (main ? ` (A separate wallet for ${short(main)}.)` : ' (A second wallet on this device.)') : ''),
      lines: [
        'A small spending wallet for paying artists as you listen. It is made from a passkey on this device, so there is nothing to install and no key is stored anywhere.',
        'Your browser will ask you to save a passkey (Face ID, Touch ID, Windows Hello or your phone).',
        ...(terms ? termsLines(terms) : [])
      ],
      warnings: [
        'Keep no more than 1 STX in it.',
        'Anyone who can use this passkey on an unlocked device can spend it.',
        'If you lose the passkey, only your 24 backup words can open this wallet. Write them down from your player once it is made. You can return funds to a wallet of yours at any time.',
        ...(existing.length
          ? [`This device already has a listening wallet (${existing.map((w) => short(w.address)).join(', ')}). A new one is a separate wallet${main ? ` for ${short(main)}: each address keeps its own plays, likes and funds. The old one is still there for the wallet it belongs to` : ': to reach the old one later, choose its passkey when unlocking'}.`]
          : [])
      ],
      confirmLabel: terms ? 'Create and start listening' : 'Create with passkey'
    };
    // A passkey made a moment ago that never got proven (reload, closed panel, discarded tab): finish that one.
    const resume = pendingNow();
    let created: { credentialId: string; prf?: Uint8Array };
    // Every new player has a backup phrase (version 2). Only a passkey half-made before that existed finishes as version 1.
    let version: 1 | 2 = 2;
    // The passkey was already USED once to get here (signing in with it after it was made on the create page).
    let usedToArrive = false;
    const sameTab = !!deps.passkey.createsInSameTab?.();
    try {
      if (!deps.passkey.createsInNewTab?.() || !deps.passkey.openCreator) {
        if (resume?.credentialId) { created = { credentialId: resume.credentialId }; version = resume.v === 2 ? 2 : 1; }
        else {
          const uid = anotherId ? newPhraseUserId(anotherId) : newPhraseUserId();
          created = await deps.ui.act(createPanel, () => deps.passkey.create(
            // A wallet for a specific address is meant to be a NEW passkey beside the others. Excluding the existing
            // credentials there makes the authenticator refuse ("already registered") on exactly the device that has them.
            // Without an address the old guard stays: do not quietly make a duplicate of a wallet this device already has.
            exclude, name, uid));
          setPending({ at: now(), tries: 0, credentialId: created.credentialId, v: 2 });
        }
      } else {
        // This browser will not make a passkey inside a frame: make it on wallet.xtrata.xyz in a new tab, then
        // sign in with it here. Nothing secret crosses between the tabs: the frame picks a random public user id for
        // the new passkey and only accepts a sign-in that comes back with it (an older passkey synced to this
        // device cannot pass for the new one, even when this device has no record of it).
        let userId: string, label: string;
        if (resume?.userId && resume.label) {
          // The tab was opened before a reload: go straight back to "Made your passkey?" instead of opening a second one.
          userId = resume.userId; label = resume.label;
        } else {
          const idBytes = anotherId ?? crypto.getRandomValues(new Uint8Array(16));
          userId = newPhraseUserId(idBytes);
          // Four characters to tell this passkey apart in the device's passkey list.
          const tag = Array.from(idBytes.slice(0, 2), (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
          label = anotherId ? name! : `${name ?? 'Xtrata listening wallet'} · ${tag}`;
          const [u, l] = [userId, label];
          await deps.ui.act({
            ...createPanel,
            lines: [...createPanel.lines, sameTab
              ? 'The next screen makes it, then brings you straight back here.'
              : 'On this browser the passkey is made on a wallet.xtrata.xyz page that opens in a new tab. Make it there, then come back to this tab.'],
            confirmLabel: sameTab ? 'Create your player' : 'Make your passkey (new tab)'
          }, async () => { setPending({ at: now(), tries: 0, userId: u, label: l }); deps.passkey.openCreator!(exclude, l, u); return true; });
        }
        const wanted = userId;
        created = await deps.ui.act({
          kind: 'confirm-passkey',
          ...(sameTab
            ? { title: 'One more tap', summary: 'Use Face ID or your passcode once more and your player is ready.', lines: [`If your phone shows a list, choose "${label}".`], confirmLabel: 'Finish' }
            : { title: 'Made your passkey?', summary: `In the new tab, tap "Create your player". Then come back here, tap below and choose "${label}".`,
                lines: ['The wallet is ready as soon as that passkey is confirmed.'], confirmLabel: 'Passkey made? Use it' })
        }, async () => {
          const r = await deps.passkey.evaluate();
          if (r.userHandle !== wanted) {
            r.prf.fill(0);
            throw Object.assign(new Error(`That is a different passkey. Choose "${label}", the one you just made${sameTab ? '' : ' (or make it in the new tab first)'}.`), { retryable: true });
          }
          return r;
        });
        version = isPhraseUserId(userId) ? 2 : 1;
        usedToArrive = true;
        setPending({ at: now(), tries: 0, credentialId: created.credentialId, ...(version === 2 ? { v: 2 as const } : {}) });
      }
    } catch (e) {
      // A pick-up that fails or is cancelled counts; after a few, the half-made passkey is dropped and a fresh one is made.
      afterFailure(resume, e);
      throw e;
    }

    // Prove PRF is live AND stable before the address is ever shown for funding
    // (docs/PASSKEY-WALLET.md §3.1). A wallet whose PRF output changes is unreachable.
    // `quick` (a free starter player only): one result from USING the passkey is enough to start listening, so the
    // PRF is proven live, and the second, matching check is put off (see `once`). A result that came with creation
    // alone never counts for this: the passkey must have been used at least once.
    const outputs: Uint8Array[] = created.prf ? [created.prf] : [];
    // ...which that sign-in was: the result in hand came from using the passkey, not from making it.
    let used = usedToArrive ? 1 : 0;
    try {
      while (outputs.length < 2 && !(quick && used > 0)) {
        const first = outputs.length === 0;
        const r = await deps.ui.act({
          kind: first ? 'confirm-passkey' : 'verify-passkey',
          title: first ? 'Confirm your passkey' : 'One more check',
          lines: [first
            ? 'Tap the passkey you just saved.'
            : 'Once more, to check it gives the same wallet every time.'],
          confirmLabel: 'Use passkey'
        }, () => deps.passkey.evaluate(created.credentialId));
        if (r.credentialId !== created.credentialId) throw new Error('A different passkey was used. Start again with the new one.');
        outputs.push(r.prf);
        used++;
      }
      const once = outputs.length < 2;
      if (!once && !equalBytes(outputs[0], outputs[1]))
        throw new Error('This passkey did not give a stable result, so pay-per-play is not available on this device. Nothing was funded. Listening stays free.');
      const key = await baseFor(version, outputs[0]);
      const id = await slotOf(key, 0);
      credentialId = created.credentialId;
      remember({ credentialId: created.credentialId, address: id.address, ...(once ? { once: true as const } : {}), ...(version === 2 ? { v: 2 as const } : {}), ...(anotherId && name ? { name } : {}) });
      return { id, base: key };
    } catch (e) {
      afterFailure(resume, e);
      throw e;
    } finally {
      outputs.forEach((o) => o.fill(0));
    }
  }

  /** A name from the page, kept to plain letters, digits and . _ - so it cannot carry anything but a name. */
  const cleanLabel = (v: unknown) => (typeof v === 'string' ? v.replace(/[^\p{L}\p{N}._ -]/gu, '').trim().slice(0, 40) : '');

  async function unlockExisting(anyPasskey = false, terms?: SessionTerms, label?: string, forMain?: string): Promise<{ id: ListeningIdentity; base: WalletBase }> {
    const last = anyPasskey ? undefined : pick(forMain);
    // A listening wallet linked to a main wallet is that person's wallet: greet them by it. The listening
    // address is plumbing for them. Without a link (passkey-only) the listening address is the identity.
    const main = last?.link?.main;
    const owner = main ? [cleanLabel(label), short(main)].filter(Boolean).join(' · ') : '';
    const who = main ? (cleanLabel(label) || short(main)) : '';
    const r = await deps.ui.act({
      kind: 'unlock',
      title: who ? `Welcome back, ${who}` : 'Welcome back',
      summary: [main ? (cleanLabel(label) ? short(main) : '') : last ? short(last.address) : '', terms ? 'One tap to carry on listening' : 'Unlock for this visit'].filter(Boolean).join(' · '),
      // Kept short: on the radio this panel opens by itself and its button should sit in view.
      lines: terms
        ? [main ? `Plays and likes are credited to ${owner}. One passkey tap unlocks your listening wallet for this visit and carries on paying as you listen.`
            : last ? `Wallet ${short(last.address)}. One passkey tap unlocks it for this visit and carries on paying as you listen.` : 'Use your listening-wallet passkey to unlock it for this visit and carry on paying as you listen.',
          `Each song you listen to for 30 seconds pays ${stx(50n)} STX to its holder, plus a ${stx(terms.fee)} STX network fee, for up to ${stx(terms.budget)} STX before it asks again. Switch off any time.`]
        : [main ? `Plays and likes are credited to ${owner}. Use your listening wallet's passkey to unlock it for this visit.`
            : last ? `Wallet ${short(last.address)}. Use its passkey to unlock it for this visit.` : 'Use your listening-wallet passkey to unlock it for this visit.',
          'The key is rebuilt from your passkey and forgotten when you lock or close this page.'],
      confirmLabel: terms ? 'Unlock and keep listening' : 'Unlock with passkey'
    }, () => deps.passkey.evaluate(last?.credentialId));
    let second: Uint8Array | undefined;
    try {
      const known = record(r.credentialId);
      if (!known) {
        // First use of this passkey on this device (e.g. synced from another): prove PRF is stable
        // here too before showing an address that might be funded from this device.
        const again = await deps.ui.act({
          kind: 'verify-passkey',
          title: 'One more check',
          lines: ['New device: tap the same passkey once more to check it gives the same wallet.'],
          confirmLabel: 'Use passkey'
        }, () => deps.passkey.evaluate(r.credentialId));
        second = again.prf;
        if (again.credentialId !== r.credentialId || !equalBytes(r.prf, again.prf))
          throw new Error('This passkey did not give a stable result on this device. Nothing was signed. Use the device where you created it.');
      }
      // Which kind of player this passkey is: this device's record says; for a passkey new to this device (synced
      // from another) its public user id does. Without either it is read as the original kind, as it always was.
      const version: 1 | 2 = known ? (known.v === 2 ? 2 : 1) : isPhraseUserId(r.userHandle) ? 2 : 1;
      const key = await baseFor(version, r.prf);
      const id = await slotOf(key, 0);
      if (known && known.address !== id.address)
        throw new Error('This passkey no longer gives the same wallet on this device. Nothing was signed. Use another device to return its funds.');
      credentialId = r.credentialId;
      // A passkey that was checked once at creation has now given the same wallet a second time: it is proven.
      const { once: _once, ...kept } = known ?? ({} as Partial<WalletRecord>);
      remember({ ...kept, credentialId: r.credentialId, address: id.address, ...(version === 2 ? { v: 2 as const } : {}) });
      return { id, base: key };
    } finally {
      r.prf.fill(0);
      second?.fill(0);
    }
  }

  async function approve(terms: SessionTerms, title: string): Promise<void> {
    await deps.ui.act({
      kind: 'session', title, lines: termsLines(terms), confirmLabel: 'Approve',
      summary: `${stxs(costPerPlay(terms.fee))} STX a song · ${stxs(LIKE_FEE)} STX a like · up to ${stxs(terms.budget)} STX`
    }, async () => undefined);
    ledger = new SessionLedger(terms, now());
  }

  const handlers = {
    'listening.status': async (params?: unknown): Promise<StatusResult> => {
      const main = validMain((params as StatusParams | undefined)?.main);
      viewMain = main;
      // A different main wallet is connected than the one this wallet was opened for, and another of this
      // device's wallets serves it: close this one. Locking only ever denies service, and the page then
      // offers the right wallet (or a new one). A wallet opened for this same main wallet stays open.
      if (identity && main !== unlockedFor) {
        if (pick(main)?.credentialId !== credentialId) { lockNow(); refreshIdle(); }
        else unlockedFor = main;
      }
      return status(main);
    },

    'listening.unlock': (params: unknown): Promise<UnlockResult> => interact(async () => {
      const p = params as UnlockParams;
      if (p?.mode !== 'create' && p?.mode !== 'unlock') throw new Error('Choose create or unlock.');
      if (!deps.passkey.available()) throw new Error('This browser does not support passkeys. Listening stays free.');
      const terms = termsFrom(p.terms, now());
      const main = validMain(p.main);
      viewMain = main;
      if (!identity) {
        // The terms are shown on the same panel as the passkey button, so that one confirm click
        // inside the frame both unlocks and approves paying as you listen.
        // `quick` is honoured only for a passkey-only player (no main wallet): the free starter claim.
        const opened = p.mode === 'create' ? await create(terms, main, p.quick === true && !main, p.another === true && !main) : await unlockExisting(p.anyPasskey === true, terms, p.label, main);
        identity = root = opened.id;
        base = opened.base;
        slot = 0;
        unlockedFor = main;
        if (terms) ledger = new SessionLedger(terms, now());
      } else if (terms) await approve(terms, 'Approve paying as you listen');
      return { address: identity.address, session: summary() };
    }),

    // Linking sets the ONLY address funds can be returned to, so it is confirmed in the frame,
    // with the full address, even when the main wallet's signature is valid: anyone can sign a
    // link for an address they control.
    'listening.link': (params: unknown): Promise<LinkResult> => interact(async () => {
      const id = requireUnlocked();
      // The link belongs to the passkey and is signed by its own wallet; albums inherit it through their binding.
      if (slot !== 0) throw new Error('Open your own listening wallet to link a main wallet.');
      const p = params as LinkParams;
      const link = { main: p?.main, listening: id.address, issued: p?.issued };
      if (!isMainnetStandardAddress(link.main) || link.main === id.address || !Number.isSafeInteger(link.issued))
        throw new Error('Invalid main wallet for linking.');
      if (!verifyLinkSignature(link, p.mainSignature, link.main))
        throw new Error('The main wallet signature does not match this listening wallet. Nothing was linked.');
      const current = record(credentialId)?.link?.main;
      if (current === link.main) {
        return { main: link.main, listening: id.address, issued: link.issued, listeningSignature: signLink(link, id.privateKey) };
      }
      await deps.ui.act({
        kind: 'link',
        title: current ? 'Change where returns go?' : 'Confirm your main wallet',
        lines: [
          'Funds in this listening wallet can only ever be returned to:',
          link.main,
          'Check this is your own wallet address before confirming.'
        ],
        warnings: current ? [`Returns currently go to ${current}. Confirming replaces it. If you did not ask for this, press Cancel.`] : undefined,
        confirmLabel: current ? 'Yes, change it' : 'This is your wallet'
      }, async () => undefined);
      if (identity !== id) throw new Error('Wallet locked before linking finished.');
      const rec = record(credentialId);
      remember({ credentialId: credentialId!, address: id.address, ...(rec ?? {}), link: { main: link.main, issued: link.issued, mainSignature: p.mainSignature } });
      return { main: link.main, listening: id.address, issued: link.issued, listeningSignature: signLink(link, id.privateKey) };
    }),

    // One passkey, many wallets: other wallets are derived on demand from the key held since unlock, so none of
    // these need another passkey tap. They only choose WHICH of the passkey's wallets is open; nothing here
    // can move money or change where returns go (that stays with the passkey's link, confirmed in a panel).
    'listening.slotAddress': async (params: unknown): Promise<SlotAddressResult> => {
      requireUnlocked();
      const n = (params as SlotParams | undefined)?.slot;
      if (!isSlot(n) || !base) throw new Error('That wallet number is not available.');
      return { slot: n, address: (await slotOf(base, n)).address };
    },

    'listening.openSlot': async (params: unknown): Promise<OpenSlotResult> => {
      requireUnlocked();
      const n = (params as SlotParams | undefined)?.slot;
      if (!isSlot(n) || !base) throw new Error('That wallet number is not available.');
      if (signing) throw new Error('Still signing. Switch again in a moment.');
      if (interactive) throw new Error('The listening wallet is waiting for you in its panel.');
      if (n === slot) return { slot, address: identity!.address, session: summary() };
      const next = await slotOf(base, n);
      if (!identity || !base || signing) throw new Error('Wallet locked or busy. Nothing changed.');
      identity = next;
      slot = n;
      refreshIdle();
      return { slot, address: next.address, session: summary() };
    },

    'listening.bindSlot': async (params: unknown): Promise<BindSlotResult> => {
      requireUnlocked();
      const p = params as BindSlotParams | undefined;
      if (!base || !root) throw new Error('Unlock the listening wallet first.');
      if (!isSlot(p?.slot)) throw new Error('That wallet number is not available.');
      const derived = await slotOf(base, p!.slot);
      const binding = validateSlotBinding({ root: root.address, slot: p!.slot, address: derived.address, issued: p!.issued }, now());
      return { ...binding, rootSignature: signSlotBinding(binding, root.privateKey), slotSignature: signSlotBinding(binding, derived.privateKey) };
    },

    // Money between the passkey's own wallets (Your player <-> an album, or the first-wallet likes float). The destination is a
    // wallet NUMBER derived here, never an address from the page, so it can only ever land with the same listener: no panel.
    'listening.signMove': async (params: unknown): Promise<MoveResult> => {
      const open = requireUnlocked();
      const p = params as MoveParams | undefined;
      if (!base || !root) throw new Error('Unlock the listening wallet first.');
      const fromSlot = p?.from === undefined ? slot : p.from;
      if (!isSlot(p?.to) || !isSlot(fromSlot) || p!.to === fromSlot) throw new Error('Choose two different wallets of this passkey.');
      if (signing) throw new Error('Still signing. Try again in a moment.');
      signing = true;
      try {
        const amount = bigintParam(p!.amount, 'amount'), fee = bigintParam(p!.fee, 'fee'), nonce = bigintParam(p!.nonce, 'nonce'), balance = bigintParam(p!.balance, 'balance');
        if (amount < MOVE_MIN) throw new Error('That is too small to move.');
        if (fee < 1n || fee > MOVE_FEE_CAP) throw new Error('That network fee is not allowed.');
        if (balance < amount + fee + RESERVE) throw new Error('Not enough in that wallet to move this and keep its reserve.');
        const source = fromSlot === slot ? open : fromSlot === 0 ? root : await slotOf(base, fromSlot);
        const target = await slotOf(base, p!.to);
        const tx = await makeSTXTokenTransfer({ ...moveTransferOptions(target.address, amount, fee, nonce), senderKey: source.privateKey });
        if (identity !== open) throw new Error('Wallet locked before the move was signed. Nothing moved.');
        refreshIdle();
        return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid(), from: source.address, to: target.address, amount: amount.toString(), fee: fee.toString() };
      } finally {
        signing = false;
      }
    },

    /**
     * The second passkey check a `quick` player skipped: the passkey must give the same wallet again. The radio asks
     * for it before the listener adds anything of their own. Nothing is signed. Already proven: answers at once.
     */
    'listening.prove': (): Promise<{ proven: true }> => interact(async () => {
      if (!identity || !credentialId) throw new Error('Unlock the listening wallet first.');
      const id0 = credentialId;
      const rec = record(id0);
      if (!rec?.once) return { proven: true as const };
      const r = await deps.ui.act({
        kind: 'verify-passkey',
        title: 'One more check',
        lines: ['Before you add plays: tap your passkey once more, to check it gives the same player every time.'],
        confirmLabel: 'Use passkey'
      }, () => deps.passkey.evaluate(id0));
      try {
        const again = await slotOf(await baseFor(rec.v === 2 ? 2 : 1, r.prf), 0);
        if (r.credentialId !== id0 || again.address !== rec.address)
          throw new Error('This passkey did not give the same player twice on this device. Do not add plays to it. Nothing was signed.');
        const { once: _once, ...kept } = rec;
        const s = load();
        s.wallets = s.wallets.map((w) => (w.credentialId === id0 ? kept : w));
        save(s);
        return { proven: true as const };
      } finally { r.prf.fill(0); }
    }),

    /**
     * Write down the backup words. Everything happens in this frame: a fresh passkey tap, the 24 words on screen,
     * then three of them asked back. The words are never stored, never sent and never returned to the page: the
     * answer is only that it was done. Version 2 players only (a version 1 player has no phrase).
     */
    'listening.backup': (): Promise<{ backedUp: true; proof?: BackupProofResult }> => interact(async () => {
      if (!identity || !credentialId || !root) throw new Error('Unlock the listening wallet first.');
      const id0 = credentialId, rootAddress = root.address;
      if (record(id0)?.v !== 2) throw new Error('This player was made before backup words existed, so it has none. Its passkey is its only key.');
      const phrase = await deps.ui.act({
        kind: 'backup',
        title: 'Back up your player',
        summary: '24 words that open this player in any Stacks wallet. Only you ever see them: first make sure nobody can see your screen.',
        lines: [
          'The words are worked out on this device from your passkey. They are never stored and never sent anywhere, and Xtrata cannot show them to you again or recover them for you.',
          'With them you can open this same wallet in Leather or Xverse, even if you lose this device and its passkey.'
        ],
        warnings: [
          'Anyone who sees these words can take everything in this player. Make sure nobody is watching your screen.',
          'Write them on paper. Do not take a screenshot, and never type them into a website. Xtrata will never ask for them.'
        ],
        confirmLabel: 'Show your 24 words'
      }, async () => {
        const r = await deps.passkey.evaluate(id0);
        try {
          if (r.credentialId !== id0) throw new Error('A different passkey was used. Nothing was shown.');
          const b = await phraseBase(r.prf);
          try { if (derivePhraseSlot(b, 0).address !== rootAddress) throw new Error('This passkey did not give this player just now. Nothing was shown.'); } finally { b.wipe(); }
          return await phraseFromPrf(r.prf);
        } finally { r.prf.fill(0); }
      });
      const words = phrase.split(' ');
      await deps.ui.act({
        kind: 'phrase', title: 'Write these 24 words down', summary: 'On paper, in this order. Three are asked back next.',
        lines: [], words, confirmLabel: 'Written down: continue'
      }, async () => true);
      // Three of them, asked back: a tap each, no typing.
      const order = Array.from(crypto.getRandomValues(new Uint32Array(words.length)), (r, i) => [r, i]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((x) => x[1]).sort((a, b) => a - b);
      for (const at of order) {
        const options = [words[at], ...decoyWords(3, words)];
        const mix = crypto.getRandomValues(new Uint32Array(options.length));
        const shuffled = options.map((w, i) => [mix[i], w] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
        const panel: Panel = { kind: 'phrase-check', title: `Which is word ${at + 1}?`, summary: 'Tap the word you wrote down.', lines: [], pick: { options: shuffled, chosen: null }, confirmLabel: 'Check' };
        await deps.ui.act(panel, async () => {
          const c = panel.pick!.chosen;
          if (c === null || shuffled[c] !== words[at]) throw Object.assign(new Error(`That is not word ${at + 1}. Look at what you wrote down and try again.`), { retryable: true });
          return true;
        });
      }
      if (credentialId !== id0) throw new Error('The wallet was locked before the backup was checked. Nothing was recorded.');
      const s = load();
      const at = now();
      s.wallets = s.wallets.map((w) => (w.credentialId === id0 ? { ...w, backedUp: at } : w));
      save(s);
      // Signed with the player's own key, so another device's box can take it back (claude/radio-backup-proof.md).
      const proof = validateBackupProof({ player: rootAddress, at }, at);
      return { backedUp: true as const, proof: { ...proof, signature: signBackupProof(proof, root!.privateKey) } };
    }),

    /**
     * The signed proof that this player's backup words were checked, for a player backed up on this device (before
     * proofs existed, or to send again). No panel: it says only that the backup happened, and can move nothing.
     */
    'listening.backupProof': async (): Promise<BackupProofResult> => {
      requireUnlocked();
      if (!root || !credentialId) throw new Error('Unlock the listening wallet first.');
      const r = record(credentialId);
      if (r?.v !== 2 || !r.backedUp) throw new Error('This player has not been backed up on this device.');
      const proof = validateBackupProof({ player: root.address, at: r.backedUp }, now());
      return { ...proof, signature: signBackupProof(proof, root.privateKey) };
    },

    /**
     * A backup proof from another device (kept by the server). Taken only when this player's OWN key signed it, for
     * this player: the server can neither make one up nor move one from another player. Then this device knows the
     * words were written down, and holding more than 1 STX is allowed here too. No panel: nothing is signed or moved.
     */
    'listening.restoreBackup': async (params: unknown): Promise<{ backedUp: true }> => {
      requireUnlocked();
      if (!root || !credentialId) throw new Error('Unlock the listening wallet first.');
      const id0 = credentialId;
      const r = record(id0);
      if (r?.v !== 2) throw new Error('This player was made before backup words existed, so it has none.');
      const given = asSignedBackup(params);
      if (!given || given.player !== root.address) throw new Error('That backup proof is for a different player.');
      let proof;
      try { proof = validateBackupProof(given, now()); } catch (e) { throw new Error((e as Error).message); }
      if (!verifyBackupProof(proof, given.signature)) throw new Error('That backup proof was not signed by this player.');
      if (!r.backedUp) {
        const s = load();
        s.wallets = s.wallets.map((w) => (w.credentialId === id0 ? { ...w, backedUp: proof.at } : w));
        save(s);
      }
      return { backedUp: true as const };
    },

    'listening.approveSession': (params: unknown): Promise<SessionSummary> => interact(async () => {
      requireUnlocked();
      const terms = termsFrom(params as TermsParams, now());
      if (!terms) throw new Error('Session terms required.');
      await approve(terms, 'Approve paying as you listen');
      return summary()!;
    }),

    'listening.signPlay': async (params: unknown): Promise<SignedResult> => {
      const open = requireUnlocked();
      if (!ledger) throw new Error('No approved listening session. This start plays free.');
      // An album wallet with no plays left plays its own songs from the player's main credits (the page knows which
      // songs are the album's; the payment is to the song's holder, exactly as from the album wallet).
      const fromRoot = (params as SignPlayParams | undefined)?.from === 'root';
      if (fromRoot && (!root || root === open)) throw new Error('Main credits pay only while an album wallet is open. This start plays free.');
      const id = fromRoot ? root! : open;
      if (signing) throw new Error('Still signing the previous play. This start plays free.');
      signing = true;
      try {
        const p = params as SignPlayParams;
        const fee = bigintParam(p?.fee, 'fee'), nonce = bigintParam(p?.nonce, 'nonce'), balance = bigintParam(p?.balance, 'balance');
        if (balance > TARGET && !backedUpNow()) throw new Error('This wallet holds more than 1 STX. Return the excess to keep paying, or back up your player.');
        if (balance < RESERVE + costPerPlay(fee)) throw new Error('Balance too low for another paid play. Top up to keep paying.');
        const options = playCallOptions(id.address, id.publicKey, { core: p.core, song: p.song, receipt: p.receipt, fee, nonce });
        const session = ledger;
        session.consume(fee, now());
        const tx = await makeContractCall({ ...options, senderKey: id.privateKey });
        if (identity !== open || ledger !== session) throw new Error('Listening stopped before signing finished. Nothing was returned.');
        refreshIdle();
        return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid() };
      } finally {
        signing = false;
      }
    },

    // A like or unlike is a deliberate tap on the radio's heart, covered by the approved session:
    // it moves nothing (Deny mode, no post-conditions) and costs only the session's network fee.
    'listening.signLike': async (params: unknown): Promise<SignedResult> => {
      const open = requireUnlocked();
      if (!ledger) throw new Error('Paying is switched off, so likes go through your main wallet.');
      // Every like is signed by the passkey's own wallet, whichever album wallet is open, so all of a
      // listener's likes live under one address (linked or not: unlinked likes count for that address).
      const id = root ?? open;
      if (signing) throw new Error('Still signing. Try the like again in a moment.');
      signing = true;
      try {
        const p = params as SignLikeParams;
        const fee = bigintParam(p?.fee, 'fee'), nonce = bigintParam(p?.nonce, 'nonce'), balance = bigintParam(p?.balance, 'balance');
        if (balance > TARGET && !backedUpNow()) throw new Error('This wallet holds more than 1 STX. Return the excess first.');
        if (balance < RESERVE + fee) throw new Error('Your main listener wallet is out of funds. Top it up to like songs.');
        const options = likeCallOptions(id.publicKey, { song: p.song, liked: p.liked, fee, nonce });
        const session = ledger;
        session.consumeLike(fee, now());
        const tx = await makeContractCall({ ...options, senderKey: id.privateKey });
        if (identity !== open || ledger !== session) throw new Error('Listening stopped before signing finished. Nothing was returned.');
        refreshIdle();
        return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid() };
      } finally {
        signing = false;
      }
    },

    'listening.prepareReturn': (params: unknown): Promise<ReturnResult> => interact(async () => {
      const id = requireUnlocked();
      const p = params as ReturnParams;
      // A linked main wallet always wins. Without one, the page supplies the destination (the
      // funder it found on chain, or an address the listener typed) and the listener confirms
      // the FULL address below; this frame cannot read the chain, so it cannot check where it came from.
      const linkedMain = record(credentialId)?.link?.main;
      const supplied = typeof p?.destination === 'string' ? p.destination.trim() : '';
      if (!linkedMain) {
        if (!supplied) throw new Error('Choose where to send the funds first, or link a main wallet.');
        if (!isMainnetStandardAddress(supplied)) throw new Error('Choose a standard mainnet address (starting SP) to send to.');
        if (supplied === id.address) throw new Error('That is this listening wallet itself. Choose a different address.');
      }
      const main = linkedMain ?? supplied;
      const toLabel = linkedMain ? 'your main wallet' : 'this address';
      if (p?.mode !== 'excess' && p?.mode !== 'all' && p?.mode !== 'amount') throw new Error('Choose Return excess, Return all or an amount.');
      const plan = returnPlan(p.mode, bigintParam(p.balance, 'balance'), bigintParam(p.fee, 'fee'), p.mode === 'amount' ? bigintParam(p.amount, 'amount') : undefined);
      const nonce = bigintParam(p.nonce, 'nonce');
      ledger = null; // pause new paid plays while a return is prepared
      await deps.ui.act({
        kind: 'return',
        title: p.mode === 'all' ? 'Return everything' : p.mode === 'amount' ? 'Return part of the balance' : 'Return the excess',
        summary: `Send ${stx(plan.amount)} STX to ${toLabel} ${main}. Network fee ${stx(plan.fee)} STX.`,
        lines: [
          `Send ${stx(plan.amount)} STX to ${toLabel} ${main}.`,
          ...(linkedMain ? [] : ['Check every character of this address. A transfer to a wrong address cannot be undone. Do not send to an exchange deposit address unless it accepts transfers from other wallets.']),
          `Network fee ${stx(plan.fee)} STX. Left in this wallet: ${stx(plan.remaining)} STX.`,
          `Amounts use the balance the radio page reported (${stx(bigintParam(p.balance, 'balance'))} STX). If the real balance differs, the network rejects the transfer and nothing moves.`,
          'Paid listening is paused. Turn it back on any time after this confirms.'
        ],
        confirmLabel: 'Confirm return'
      }, async () => undefined);
      if (identity !== id) throw new Error('Wallet locked before the return was signed.');
      const tx = await makeSTXTokenTransfer({ ...returnTransferOptions(main, plan.amount, plan.fee, nonce), senderKey: id.privateKey });
      return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid(), amount: plan.amount.toString(), fee: plan.fee.toString(), recipient: main, mode: plan.mode };
    }),

    /**
     * Claim a Music Hero record. What the page hands over is not trusted: the box reads the record's bytes itself and
     * accepts them only if they are a genuine record (byte-for-byte what the builder makes) for THIS player's own
     * address and for the class, number and plays being claimed. It shows the listener what the record says, and
     * signs a claim to the one award contract it knows, with a post-condition that the player sends no STX.
     * Signed as the passkey's own wallet (slot 0), whichever album is open. Changes nothing about paid listening.
     */
    'listening.signAward': (params: unknown): Promise<SignAwardResult> => interact(async () => {
      const open = requireUnlocked();
      const hero = root ?? open;
      const p = params as SignAwardParams | undefined;
      const hex = (v: unknown, what: string, max: number) => {
        if (typeof v !== 'string' || v.length % 2 || v.length > max * 2 || !/^[0-9a-f]*$/.test(v)) throw new Error(`Invalid ${what}.`);
        return Uint8Array.from(v.match(/../g) ?? [], (b) => parseInt(b, 16));
      };
      const record = hex(p?.record, 'record', 1024), signature = hex(p?.signature, 'award note', 65);
      const fee = bigintParam(p?.fee, 'fee'), nonce = bigintParam(p?.nonce, 'nonce'), balance = bigintParam(p?.balance, 'balance');
      const says = parseRecord(record, AWARDS_DROP);
      if (!says) throw new Error('That is not a Music Hero record. Nothing was signed.');
      if (says.hero !== hero.address) throw new Error('That record is for a different player. Nothing was signed.');
      if (AWARD_CLASS[says.cls] !== p?.cls || says.number !== p?.number || says.plays !== p?.plays) throw new Error('That record does not match the award being claimed. Nothing was signed.');
      const options = awardClaimOptions(hero.address, hero.publicKey, { cls: p.cls, number: p.number, plays: p.plays, record, signature, fee, nonce });
      if (balance < fee) throw new Error('Your player needs a little STX for the network fee to claim. Add plays first.');
      const className = AWARD_CLASS_NAME[says.cls], no = String(says.number).padStart(4, '0');
      await deps.ui.act({
        kind: 'award',
        title: `Claim your ${className} record`,
        summary: `No. ${no} · ${says.name ? `${says.name} · ` : ''}${short(hero.address)} · ${says.plays.toLocaleString('en')} paid plays. Yours to keep or send on.`,
        lines: [
          `A Music Hero ${className} record, No. ${no}, is made for this player and written to Xtrata for good.`,
          `Its plaque will read: ${says.name ? `${says.name}, ` : ''}${hero.address}, ${says.plays.toLocaleString('en')} paid plays. This cannot be changed afterwards.`,
          `Network fee ${stx(fee)} STX from this player. Nothing else is spent: the claim is refused by the network if it would move any more of your STX.`
        ],
        confirmLabel: 'Claim your record'
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== hero) throw new Error('Wallet locked before the claim was signed.');
      if (signing) throw new Error('Still signing. Try again in a moment.');
      signing = true;
      try {
        const tx = await makeContractCall({ ...options, senderKey: hero.privateKey });
        return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid(), hero: hero.address, number: says.number, cls: p.cls, name: says.name, fee: fee.toString() };
      } finally { signing = false; }
    }),

    /**
     * Send an inscription the player holds (its Music Hero record) to another address. The box cannot read the chain,
     * so it cannot know what the inscription is: it shows its number and the FULL destination, the listener confirms
     * both here, and the transaction is built so that it can move that one inscription and nothing else (Deny mode).
     * If the player does not hold it, the network refuses and nothing moves. Signed as the passkey's own wallet.
     */
    'listening.signSendRecord': (params: unknown): Promise<SendRecordResult> => interact(async () => {
      const open = requireUnlocked();
      const from = root ?? open;
      const p = params as SendRecordParams | undefined;
      const recipient = typeof p?.recipient === 'string' ? p.recipient.trim() : '';
      if (!isMainnetStandardAddress(recipient)) throw new Error('Choose a standard mainnet address (starting SP) to send to.');
      if (recipient === from.address) throw new Error('That is this player itself. Choose a different address.');
      const fee = bigintParam(p?.fee, 'fee'), nonce = bigintParam(p?.nonce, 'nonce'), balance = bigintParam(p?.balance, 'balance');
      const options = inscriptionSendOptions(from.address, from.publicKey, { inscription: p?.inscription as number, recipient, fee, nonce });
      if (balance < fee) throw new Error('Your player needs a little STX for the network fee. Add plays first.');
      await deps.ui.act({
        kind: 'send-record',
        title: 'Send an inscription',
        lines: [
          `Send Xtrata inscription #${p!.inscription} to this address: ${recipient}`,
          'Check every character. Once sent it belongs to that address and cannot be taken back.',
          `Network fee ${stx(fee)} STX from this player. Nothing else can move: only this one inscription.`
        ],
        confirmLabel: 'Send it'
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== from) throw new Error('Wallet locked before the send was signed.');
      if (signing) throw new Error('Still signing. Try again in a moment.');
      signing = true;
      try {
        const tx = await makeContractCall({ ...options, senderKey: from.privateKey });
        return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid(), from: from.address, recipient, inscription: p!.inscription, fee: fee.toString() };
      } finally { signing = false; }
    }),

    /**
     * Sign a request about the albums this player keeps: add one, hide or show it, remove it, or read the list. No
     * panel, like binding an album wallet: the message is structured data under its own domain (not a transaction),
     * it names this player and the time (both filled in here, never taken from the page), and it can move nothing.
     * The worst a page could do with it is change which albums this player's own list shows.
     */
    /**
     * Sign an edition, or new sale terms for one (claude/editions-design.md). The listener reads what is being signed in
     * the box's own panel and confirms it there. Signed as the passkey's own wallet: the box fills in that address and
     * the time itself, and for new terms it works out WHICH edition from the content it is given (so a page cannot put a
     * price on a different edition than the one shown). Two SIP-018 signatures, never a transaction: nothing can move.
     */
    'listening.signEdition': (params: unknown): Promise<SignEditionResult> => interact(async () => {
      const open = requireUnlocked();
      const me = root ?? open;
      const p = params as SignEditionParams | undefined;
      const create = p?.mode === 'create';
      if (!create && p?.mode !== 'terms') throw new Error('Unknown edition request. Nothing was signed.');
      const at = now();
      let content: EditionContent;
      try {
        const given = (p?.content ?? {}) as EditionContent;
        if (!create && given.artist !== me.address) throw new Error('That edition was made by a different player. Nothing was signed.');
        content = validateContent(create ? { ...given, artist: me.address, issued: at } : given, at, create);
      } catch (e) { throw new Error((e as Error).message.replace(/Nothing was signed\.?$/, '').trim() + ' Nothing was signed.'); }
      const hash = contentHash(content);
      const terms = validateTerms({ artist: me.address, edition: hash, price: String(p?.terms?.price ?? ''), status: p?.terms?.status as 'on-sale', inShop: p?.terms?.inShop === true, issued: at,
        ...(p?.terms?.plays !== undefined && p.terms.plays !== '0' ? { plays: String(p.terms.plays) } : {}) }, at);
      if (create && terms.status === 'ended') throw new Error('A new edition starts on sale or paused. Nothing was signed.');
      const playsShare = terms.plays ? BigInt(terms.plays) : 0n;
      const price = terms.price === '0' ? 'Free'
        : playsShare > 0n ? `${stxs(BigInt(terms.price))} STX each: ${stxs(BigInt(terms.price) - playsShare)} STX paid straight to this player, and ${stxs(playsShare)} STX into the buyer's player as about ${playsFor(playsShare).toLocaleString('en')} plays of this album`
        : `${stxs(BigInt(terms.price))} STX each, paid straight to this player`;
      const kinds = { single: 'Single', ep: 'EP', album: 'Album' } as const;
      const state = terms.status === 'on-sale' ? 'On sale' : terms.status === 'paused' ? 'Paused (not on sale)' : 'Ended for good: no more copies will ever be sold';
      await deps.ui.act({
        kind: 'edition',
        title: create ? 'Sign your edition' : 'Change sale terms',
        summary: editionLabel(content),
        lines: create ? [
          `${kinds[content.kind]} · ${content.tracks.length} ${content.tracks.length === 1 ? 'song' : 'songs'} · ${content.size.toLocaleString('en')} ${content.size === 1 ? 'copy' : 'copies'}, numbered 1 to ${content.size.toLocaleString('en')}.`,
          `Price: ${price}. ${state}. ${terms.inShop ? 'Listed in the Xtrata record shop.' : 'Not listed in the record shop.'}`,
          ...(content.notes.liner || content.songNotes?.length ? [`Printed in it: ${[content.notes.liner ? 'liner notes' : '', content.songNotes?.length ? `${content.songNotes.length} song ${content.songNotes.length === 1 ? 'note' : 'notes'}` : ''].filter(Boolean).join(' and ')}.`] : []),
          ...(content.humanMade ? [`You declare this music human made. ${HUMAN_DEFINITIONS[content.humanMade]}`] : []),
          ...(content.payout ? [`Paid per song: some of its songs are in your other wallets. ${PAYOUT_TEXT[content.payout]}`] : []),
          'Once signed, its songs, cover, format, size, notes and words are fixed for good. Only the price, pausing and ending can change later.',
          'This is a signature, not a payment: nothing is spent or moved.'
        ] : [
          `Price: ${price}.`, `${state}.`, terms.inShop ? 'Listed in the Xtrata record shop.' : 'Not listed in the record shop.',
          'Copies already sold are not affected. This is a signature, not a payment: nothing is spent or moved.'
        ],
        confirmLabel: create ? 'Sign edition' : terms.status === 'ended' ? 'End it for good' : 'Sign'
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== me) throw new Error('Wallet locked before the edition was signed.');
      return {
        ...(create ? { content, signature: signDigest(hash, me.privateKey) } : {}),
        terms, termsSignature: signDigest(termsDigest(terms), me.privateKey)
      };
    }),

    /**
     * A statement about an edition this player made, after pressing (claude/radio-shop-tab-plan.md): "human made" (once,
     * for good, with the definition shown in full) or its shop note. The box works out WHICH edition from the content it
     * is given, fills in this player and the time, and signs only once the listener confirms. Structured data: moves nothing.
     */
    'listening.signEditionStatement': (params: unknown): Promise<SignEditionStatementResult> => interact(async () => {
      const open = requireUnlocked();
      const me = root ?? open;
      const p = params as SignEditionStatementParams | undefined;
      if (p?.kind !== 'human' && p?.kind !== 'note') throw new Error('Unknown edition request. Nothing was signed.');
      const at = now();
      let content: EditionContent;
      try {
        const given = (p.content ?? {}) as EditionContent;
        if (given.artist !== me.address) throw new Error('That edition was made by a different player.');
        content = validateContent(given, at, false);
      } catch (e) { throw new Error((e as Error).message.replace(/Nothing was signed\.?$/, '').trim() + ' Nothing was signed.'); }
      const edition = contentHash(content);
      if (p.kind === 'human') {
        if (content.humanMade) throw new Error('This edition was pressed human made already. Nothing was signed.');
        const request = validateHuman({ artist: me.address, edition, version: HUMAN_NOW, issued: at }, at);
        await deps.ui.act({
          kind: 'edition',
          title: 'Declare it human made',
          summary: editionLabel(content),
          lines: [
            `You declare the music of this edition human made. ${HUMAN_DEFINITIONS[request.version]}`,
            'This is for good: once declared, it can never be taken back. The shop shows it as declared after pressing, with the date.',
            'This is a signature, not a payment: nothing is spent or moved.'
          ],
          confirmLabel: 'Declare human made'
        }, async () => undefined);
        if (identity !== open || (root ?? open) !== me) throw new Error('Wallet locked before it was signed.');
        return { request, signature: signDigest(humanDigest(request), me.privateKey) };
      }
      let request;
      try { request = validateShopNote({ artist: me.address, edition, note: typeof p.note === 'string' ? p.note : '', issued: at }, at); }
      catch (e) { throw new Error((e as Error).message + ' Nothing was signed.'); }
      await deps.ui.act({
        kind: 'edition',
        title: request.note ? 'Sign your shop note' : 'Take the shop note away',
        summary: editionLabel(content),
        lines: [
          ...(request.note ? [`Shown beside it in the shop: “${request.note.length > 300 ? request.note.slice(0, 300) + '…' : request.note}”`] : ['The note beside it in the shop is taken away.']),
          'You can change it again any time. This is a signature, not a payment: nothing is spent or moved.'
        ],
        confirmLabel: 'Sign'
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== me) throw new Error('Wallet locked before it was signed.');
      return { request, signature: signDigest(shopNoteDigest(request), me.privateKey) };
    }),

    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). Paid by the passkey's own wallet,
     * whichever album is open. What the page hands over is checked here: the memo must be the order's, the amount within
     * a price's range, and with plays included the plays share must go into an album wallet of THIS passkey, whose address
     * the box works out from its number (a page cannot point it anywhere else). The listener reads the full artist
     * address, the amounts and the fee in the box's own panel. The transaction can move exactly the price and nothing else.
     */
    'listening.signPurchase': (params: unknown): Promise<SignPurchaseResult> => interact(async () => {
      const open = requireUnlocked();
      const payer = root ?? open;
      const p = params as SignPurchaseParams | undefined;
      const fail = (m: string): never => { throw new Error(`${m} Nothing was paid.`); };
      if (!isOrderId(p?.order)) fail('That is not an order.');
      if (p!.memo !== orderMemo(p!.order)) fail('That payment does not carry its order’s memo.');
      const to = typeof p!.to === 'string' ? p!.to.trim() : '';
      if (!isMainnetStandardAddress(to)) fail('The artist’s address is not a standard mainnet address.');
      if (to === payer.address) fail('This player cannot buy from itself.');
      const amount = bigintParam(p!.amount, 'amount'), fee = bigintParam(p!.fee, 'fee'), nonce = bigintParam(p!.nonce, 'nonce'), balance = bigintParam(p!.balance, 'balance');
      if (amount < 1n || amount > PRICE_MAX) fail('That price is not allowed.');
      // Paid per song (stage 4): one part per song holder, then the plays into this player's own album wallet.
      let shares: { legs: { to: string; amount: bigint }[]; plays: bigint; playsTo: string; playsMemo: string; slot: number } | null = null;
      if (p!.shares) {
        const sh = p!.shares;
        if (p!.split) fail('That payment is described two ways.');
        if (sh.contract !== SEND_MANY) fail('That is not the payment contract this box knows.');
        if (!Array.isArray(sh.legs) || !sh.legs.length || sh.legs.length > SHARES_MAX_LEGS) fail('That payment has no parts, or too many.');
        const legs = sh.legs.map((l) => {
          const lt = typeof l?.to === 'string' ? l.to.trim() : '';
          if (!isMainnetStandardAddress(lt)) fail('A part goes to an address that is not a standard mainnet address.');
          const la = bigintParam(l.amount, 'part');
          if (la < 1n) fail('A part of the payment is nothing.');
          return { to: lt, amount: la };
        });
        let plays = 0n, playsTo = '', slot = 0;
        if (sh.plays !== undefined && sh.plays !== '0') {
          if (sh.playsMemo !== playsMemoOf(p!.order)) fail('The plays share does not carry its order’s memo.');
          plays = bigintParam(sh.plays, 'plays share');
          if (plays < 1n) fail('The plays share is nothing.');
          if (!base || !isSlot(sh.slot) || (sh.slot as number) < 1) fail('That album wallet is not one of this player’s.');
          const own = await slotOf(base!, sh.slot as number);
          if (own.address !== sh.playsTo) fail('The plays are not going into an album wallet of this player.');
          playsTo = own.address; slot = sh.slot as number;
        }
        if (legs.reduce((a, l) => a + l.amount, 0n) + plays !== amount) fail('The parts do not add up to the price.');
        shares = { legs, plays, playsTo, playsMemo: plays ? sh.playsMemo! : '', slot };
      }
      const feeCap = shares ? purchaseSharesFee(shares.legs.length + (shares.plays ? 1 : 0)) > PURCHASE_FEE_CAP ? purchaseSharesFee(shares.legs.length + (shares.plays ? 1 : 0)) : PURCHASE_FEE_CAP : PURCHASE_FEE_CAP;
      if (fee < 1n || fee > feeCap) fail('That network fee is not allowed.');
      if (balance < amount + fee) fail(`This player has ${stxs(balance)} STX: not enough for ${stxs(amount)} STX and the ${stxs(fee)} STX network fee.`);
      let split: { artistAmount: bigint; plays: bigint; playsTo: string; slot: number } | null = null;
      if (p!.split) {
        const sp = p!.split;
        if (sp.contract !== SEND_MANY) fail('That is not the payment contract this box knows.');
        if (sp.playsMemo !== playsMemoOf(p!.order)) fail('The plays share does not carry its order’s memo.');
        const artistAmount = bigintParam(sp.artistAmount, 'artist share'), plays = bigintParam(sp.plays, 'plays share');
        if (artistAmount < 1n || plays < 1n || artistAmount + plays !== amount) fail('The two parts do not add up to the price.');
        if (!base || !isSlot(sp.slot) || sp.slot < 1) fail('That album wallet is not one of this player’s.');
        const own = await slotOf(base!, sp.slot);
        if (own.address !== sp.playsTo) fail('The plays are not going into an album wallet of this player.');
        split = { artistAmount, plays, playsTo: own.address, slot: sp.slot };
      }
      const title = typeof p!.title === 'string' ? p!.title.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
      const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;
      await deps.ui.act({
        kind: 'purchase',
        title: title ? `Buy “${title}”` : 'Buy this album',
        lines: [
          `Pay ${stxs(amount)} STX from this player.`,
          ...(shares ? [
            `Split equally by song between the wallets that hold its songs (${shares.legs.length} ${shares.legs.length === 1 ? 'wallet' : 'wallets'}):`,
            ...shares.legs.map((l) => `${stxs(l.amount)} STX to ${short(l.to)}`),
            ...(shares.plays ? [`${stxs(shares.plays)} STX goes into a new album wallet of this player (No. ${shares.slot}), as plays of this album.`] : []),
            'Every part is paid together, or none.'
          ] : split ? [
            `${stxs(split.artistAmount)} STX goes straight to the artist: ${to}`,
            `${stxs(split.plays)} STX goes into a new album wallet of this player (No. ${split.slot}), as plays of this album. Both parts are paid together, or neither.`
          ] : [`Paid straight to the artist: ${to}`]),
          `Network fee ${stxs(fee)} STX. Left in this player: ${stxs(balance - amount - fee)} STX.`,
          'Xtrata takes nothing and never holds the money. A payment cannot be undone: check the artist’s address.'
        ],
        confirmLabel: `Pay ${stxs(amount)} STX`
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== payer) throw new Error('Wallet locked before the payment was signed. Nothing was paid.');
      if (signing) throw new Error('Still signing. Try again in a moment.');
      signing = true;
      try {
        const tx = shares
          ? await makeContractCall({ ...purchaseSharesOptions(payer.address, payer.publicKey, { contract: SEND_MANY, fee, nonce, legs: [
              ...shares.legs.map((l) => ({ to: l.to, ustx: l.amount, memo: p!.memo })),
              ...(shares.plays ? [{ to: shares.playsTo, ustx: shares.plays, memo: shares.playsMemo }] : [])
            ] }), senderKey: payer.privateKey })
          : split
          ? await makeContractCall({ ...purchaseSplitOptions(payer.address, payer.publicKey, { contract: SEND_MANY, artist: to, artistAmount: split.artistAmount, memo: p!.memo, playsTo: split.playsTo, plays: split.plays, playsMemo: p!.split!.playsMemo, fee, nonce }), senderKey: payer.privateKey })
          : await makeSTXTokenTransfer({ ...purchaseTransferOptions(to, amount, p!.memo, fee, nonce), senderKey: payer.privateKey });
        refreshIdle();
        return { raw: toHex(tx.serialize()), txid: '0x' + tx.txid(), from: payer.address, to, amount: amount.toString(), fee: fee.toString() };
      } finally { signing = false; }
    }),

    /**
     * Give this player's copy of an edition to another player (claude/player-migration-plan.md). The box fills in the
     * giving player (the passkey's own wallet) and the time, shows the FULL recipient, and signs only once the listener
     * confirms. Structured data under the shelf domain, not a transaction: it moves no money, only who keeps the copy.
     */
    /**
     * The player's side of a statement about a Stacks wallet under it (claude/listener-umbrella-plan.md). The box fills in
     * the player (the passkey's own wallet) and the time, and shows the FULL wallet address: the page only names it.
     */
    'listening.signListener': (params: unknown): Promise<SignListenerResult> => interact(async () => {
      const open = requireUnlocked();
      const me = root ?? open;
      const p = params as SignListenerParams | undefined;
      if (!['join', 'leave', 'primary', 'hide', 'show'].includes(p?.action as string)) throw new Error('Unknown request about your wallets. Nothing was signed.');
      // A join or a main name is signed by the wallet first: the page passes that statement's time so both sign the same one.
      const at = now();
      const issued = Number.isSafeInteger(p!.issued) && Math.abs(at - (p!.issued as number)) < 10 * 60_000 ? p!.issued as number : at;
      let request: ListenerStatement;
      try { request = validateListenerStatement({ action: p!.action, listener: me.address, wallet: p!.wallet, issued }, at); }
      catch (e) { throw new Error((e as Error).message + ' Nothing was signed.'); }
      const name = typeof p!.name === 'string' && /^[a-z0-9._-]{1,64}$/i.test(p!.name) ? ` (${p!.name})` : '';
      const w = request.wallet;
      const panel = {
        join: { title: 'Add a wallet to your player', confirmLabel: 'Add it', lines: [
          `Add this wallet${name}: ${w}`,
          'Check every character. Add only a wallet of yours, or of someone you make music with.',
          'Its songs count as this player’s, and this player can sign compilations of them. Either side can take it out at any time; nothing made before is undone.',
          'This is a signature, not a payment: nothing is spent or moved.'
        ], warnings: ['Anyone can see that this wallet and this player belong together (you can hide it from the list later).'] },
        leave: { title: 'Take a wallet out', confirmLabel: 'Take it out', lines: [
          `Take this wallet${name} out of your player: ${w}`,
          'Its songs stop counting as this player’s for anything new. Anything made before stays as it is. It can join again later, signed again by both.',
          'This is a signature, not a payment: nothing is spent or moved.'
        ] },
        primary: { title: 'Make it your main name', confirmLabel: 'Make it the main name', lines: [
          `Show your player under this wallet’s name${name}: ${w}`,
          'The main name can change once a week, and the old one is shown beside it for 7 days.',
          'This is a signature, not a payment: nothing is spent or moved.'
        ] },
        hide: { title: 'Hide a wallet', confirmLabel: 'Hide it', lines: [
          `Take this wallet${name} off your player’s public list: ${w}`,
          'It stays yours under this player, and its songs still count. You can show it again any time.',
          'This is a signature, not a payment: nothing is spent or moved.'
        ] },
        show: { title: 'Show a wallet', confirmLabel: 'Show it', lines: [
          `List this wallet${name} publicly with your player again: ${w}`,
          'This is a signature, not a payment: nothing is spent or moved.'
        ] }
      }[request.action as SignListenerParams['action']];
      await deps.ui.act({ kind: 'listener', ...panel }, async () => undefined);
      if (identity !== open || (root ?? open) !== me) throw new Error('Wallet locked before it was signed. Nothing was signed.');
      return { request, signature: signListenerStatement(request, me.privateKey) };
    }),

    /**
     * An album made from songs the wallets under this player hold (stage 3). The box checks the album itself and shows
     * its title and how many songs; it signs the release as the player. The server checks every song is held by one of
     * the player's wallets at that moment.
     */
    'listening.signCompilation': (params: unknown): Promise<SignCompilationResult> => interact(async () => {
      const open = requireUnlocked();
      const me = root ?? open;
      const p = params as SignCompilationParams | undefined;
      let definition;
      try { definition = validatePlayer(p?.definition as PlayerDefinition); }
      catch (e) { throw new Error((e as Error).message + ' Nothing was signed.'); }
      const wallets = Number.isSafeInteger(p?.wallets) && (p!.wallets as number) > 1 ? ` from ${p!.wallets} of your wallets` : ' from your wallets';
      const n = definition.tracks.length;
      await deps.ui.act({
        kind: 'listener',
        title: 'Make an album from your wallets',
        lines: [
          `“${definition.title}”${definition.subtitle ? ` · ${definition.subtitle}` : ''} · ${n} ${n === 1 ? 'song' : 'songs'}${wallets}`,
          'Listeners can add it to their player. Each play pays whichever wallet holds that song.',
          'It is made by this player. This is a signature, not a payment: nothing is spent or moved.'
        ],
        confirmLabel: 'Make the album'
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== me) throw new Error('Wallet locked before it was signed. Nothing was signed.');
      const request = { artist: me.address, hash: playerHash(definition), issued: now() };
      return { definition, request, signature: signDigest(releaseDigest(request), me.privateKey) };
    }),

    /** The player's own read of the wallets under it, hidden ones included. No panel: it changes nothing and grants nothing. */
    'listening.listenerRead': async (): Promise<SignListenerResult> => {
      const open = requireUnlocked();
      const me = root ?? open;
      const request = validateListenerStatement({ action: 'read', listener: me.address, wallet: me.address, issued: now() }, now());
      return { request, signature: signListenerStatement(request, me.privateKey) };
    },

    'listening.signGive': (params: unknown): Promise<SignGiveResult> => interact(async () => {
      const open = requireUnlocked();
      const me = root ?? open;
      const p = params as SignGiveParams | undefined;
      const request = validateGiveRequest({ release: p?.release as string, from: me.address, to: p?.to as string, issued: now() }, now());
      const title = typeof p?.title === 'string' ? p.title.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
      const copy = Number.isSafeInteger(p?.copy) && (p!.copy as number) > 0 ? ` No. ${p!.copy}` : '';
      await deps.ui.act({
        kind: 'give',
        title: 'Give your copy',
        lines: [
          `Give your copy${copy}${title ? ` of “${title}”` : ''} (album ${request.release}) to this player: ${request.to}`,
          'Check every character. Once given it is that player’s copy, and it leaves this player. Only that player can give it back.',
          'Nothing is paid and no STX moves: this only changes which player keeps the copy.'
        ],
        confirmLabel: 'Give it'
      }, async () => undefined);
      if (identity !== open || (root ?? open) !== me) throw new Error('Wallet locked before it was signed. Nothing was given.');
      return { request, signature: signGiveRequest(request, me.privateKey) };
    }),

    'listening.signShelf': async (params: unknown): Promise<SignShelfResult> => {
      const open = requireUnlocked();
      const me = root ?? open;
      const p = params as SignShelfParams | undefined;
      const request = validateShelfRequest({ action: p?.action as ShelfAction, release: p?.action === 'list' ? '' : (p?.release as string), player: me.address, issued: now() }, now());
      return { request, signature: signShelfRequest(request, me.privateKey) };
    },

    /**
     * Remove the OPEN player from this device's list (for someone replacing an old player with a new one). It must be
     * unlocked, so only someone holding its passkey can do this, and the box asks in its own panel. Only this device's
     * note of the player goes: the passkey is not touched (a page cannot delete one, and this box never asks the phone
     * to), so the player can always be opened again with "Already have a listening wallet". The box cannot see
     * balances, so the panel says plainly to empty it first; nothing here can move or lose money.
     */
    'listening.forget': (): Promise<{ forgotten: string; left: number }> => interact(async () => {
      const id = requireUnlocked();
      const me = root ?? id;
      const gone = credentialId;
      if (!gone || !record(gone)) throw new Error('This player is not on this device’s list.');
      await deps.ui.act({
        kind: 'forget',
        title: 'Remove this player from this device?',
        summary: `Player ${short(me.address)}. Only do this once it is empty.`,
        lines: [
          'This device will stop showing this player. Its passkey stays on your phone until you delete it yourself, and with that passkey the player can be opened again at any time.',
          'Anything still in it stays in it: nothing is sent anywhere by this.'
        ],
        warnings: ['Empty it first. If you later delete its passkey from your phone, anything left in this player is lost for good.'],
        confirmLabel: 'Remove from this device'
      }, async () => true);
      const s = load();
      s.wallets = s.wallets.filter((w) => w.credentialId !== gone);
      if (s.last === gone) s.last = s.wallets[0]?.credentialId;
      save(s);
      lockNow();
      return { forgotten: me.address, left: s.wallets.length };
    }),

    // The page may withdraw a panel it asked for (e.g. to unlock a different wallet instead).
    'listening.cancel': async () => ({ cancelled: deps.ui.cancel() }),

    'listening.stop': async () => { ledger = null; refreshIdle(); return { stopped: true }; },

    'listening.lock': async () => { lockNow(); refreshIdle(); return { locked: true }; }
  };

  refreshIdle();
  return { handlers, status, lock: () => void handlers['listening.lock']() };
}
