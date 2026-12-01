/**
 * Wallet bridge protocol.
 *
 * The passkey wallet runs on its OWN ORIGIN inside an iframe. The seed is
 * unsealed, used and wiped entirely inside that origin; the embedding page
 * never receives it. The two sides talk only through the messages defined here.
 *
 * Why the separate origin matters: an in-page key means any XSS anywhere on
 * Xtrata becomes seed theft. Browsers isolate by ORIGIN, so a wallet on its own
 * hostname is unreachable from script running on the main site — the blast
 * radius of an injection on the main site stops at the iframe wall.
 *
 * A same-origin iframe gives NONE of this. `/wallet/` on the main host is not
 * isolation, it is decoration. The wallet needs a genuinely different hostname.
 *
 * Design rule: the protocol has no field capable of carrying a secret. There is
 * no "return me the seed" method and no "return me the private key" result. The
 * 24-word phrase is rendered INSIDE the iframe and never crosses the boundary —
 * `wallet.revealPhrase` returns only an acknowledgement. `assertNoSecrets` below
 * enforces this at runtime, because a protocol that merely omits a dangerous
 * field can grow one by accident.
 */

/** Marker so unrelated postMessage traffic is ignored rather than parsed. */
export const BRIDGE_PROTOCOL = 'xtrata.wallet.bridge.v1';

export type WalletMethod =
  /** Does a wallet exist on this device, and what is its address? */
  | 'wallet.status'
  /** Create a wallet. PRF is proven BEFORE any seed is sealed (PASSKEY-WALLET.md §3.1). */
  | 'wallet.create'
  /** Sign a prepared transaction. Returns signed bytes, never the key. */
  | 'wallet.sign'
  /** Pre-sign a session-wallet return for the server to hold. */
  | 'wallet.preSignReturn'
  /** Display the recovery phrase inside the iframe. Returns acknowledgement only. */
  | 'wallet.revealPhrase'
  /*
   * Temporary listening wallet (radio pay-per-play). Its key is derived from the
   * passkey on unlock and never stored; see src/lib/listening-wallet/derive.ts.
   */
  /** Device state, address, linked main wallet and session summary. */
  | 'listening.status'
  /** Create or unlock with a passkey; the listener taps a button inside the frame. */
  | 'listening.unlock'
  /** Verify the main wallet's link signature and countersign with the listening key. */
  | 'listening.link'
  /** Claim a Music Hero record: shown and confirmed inside the frame, signed for the one award contract it knows. */
  | 'listening.signAward'
  /** Send an inscription the player holds to an address the listener confirms inside the frame. */
  | 'listening.signSendRecord'
  /** Sign a request about the albums this player keeps (structured data; no panel; moves nothing). */
  | 'listening.signShelf'
  /** Give this player's copy of an edition to another player: the FULL recipient is confirmed inside the frame; moves no money. */
  | 'listening.signGive'
  /** Sign an edition (its fixed content and first sale terms) or new sale terms, shown and confirmed inside the frame; moves nothing. */
  | 'listening.signEdition'
  /** Sign a statement about an edition this player made: "human made" (once, for good) or its shop note; shown first, moves nothing. */
  | 'listening.signEditionStatement'
  /** Show the listener their backup words inside the frame; the page learns only that it was done (and its signed proof). */
  | 'listening.backup'
  /** The signed proof that this player's backup words were checked (no panel; moves nothing). */
  | 'listening.backupProof'
  /** Take back a proof signed by this player's own key, from another device (no panel; moves nothing). */
  | 'listening.restoreBackup'
  /** Buy an edition from the player: shown and confirmed inside the frame; pays the artist (and the buyer's own album wallet) exactly. */
  | 'listening.signPurchase'
  /** Join, take out, hide or show a Stacks wallet under this player, or make it the main name: shown first, moves nothing. */
  | 'listening.signListener'
  /** The player's own read of the wallets under it (hidden ones included): no panel, changes nothing. */
  | 'listening.listenerRead'
  /** Sign an album made from songs the wallets under this player hold: shown first, moves nothing. */
  | 'listening.signCompilation'
  /** The second passkey check a `quick` starter player skipped; nothing is signed. */
  | 'listening.prove'
  /** Ask the listener (inside the frame) to approve session spending terms. */
  | 'listening.approveSession'
  /** Sign one paid play within the approved session. Returns signed bytes only. */
  | 'listening.signPlay'
  /** Sign one radio like/unlike within the approved session (network fee only). */
  | 'listening.signLike'
  /** Show a return review inside the frame; sign only if the listener confirms. */
  | 'listening.prepareReturn'
  /** Address of one of this passkey's derived wallets (unlocked only; moves nothing). */
  | 'listening.slotAddress'
  /** Switch the open wallet to another of this passkey's wallets, without another passkey tap. */
  | 'listening.openSlot'
  /** Both the first wallet and the derived one sign that they belong together (no spending, no popup). */
  | 'listening.bindSlot'
  /** Withdraw a waiting panel, as if the listener pressed Cancel. Can never approve anything. */
  | 'listening.cancel'
  /** Stop paying but stay unlocked. */
  | 'listening.stop'
  /** Drop the key from memory. */
  | 'listening.lock'
  | 'listening.forget'
  /*
   * ParallaX Casino testnet wallet (casino-wallet.xtrata.xyz, a SEPARATE wallet origin from the radio's).
   * See src/lib/casino-wallet/ and docs/plans/CASINO-PASSKEY-WALLET-PLAN.md. A radio box does not implement these,
   * and the casino box implements only these.
   */
  /** Device state and, while open, the wallet's address. */
  | 'casino.status'
  /** Create, unlock or open the no-passkey wallet; the player taps a button inside the frame. Also approves buys. */
  | 'casino.open'
  /** Sign one 1-10 STX testnet transfer to the LAYR exchange. Returns signed bytes only. */
  | 'casino.signBuy'
  /** Sign the casino room's free sign-in sentence for the wallet's own address. Returns the signature only. */
  | 'casino.signRoomJoin'
  /** Withdraw a waiting panel, as if the player pressed Cancel. Can never approve anything. */
  | 'casino.cancel'
  /** Drop the key from memory. */
  | 'casino.lock';

export const WALLET_METHODS: readonly WalletMethod[] = [
  'wallet.status',
  'wallet.create',
  'wallet.sign',
  'wallet.preSignReturn',
  'wallet.revealPhrase',
  'listening.status',
  'listening.unlock',
  'listening.link',
  'listening.prove',
  'listening.backup',
  'listening.backupProof',
  'listening.restoreBackup',
  'listening.signPurchase',
  'listening.signListener',
  'listening.listenerRead',
  'listening.signCompilation',
  'listening.signAward',
  'listening.signSendRecord',
  'listening.signShelf',
  'listening.signGive',
  'listening.signEdition',
  'listening.signEditionStatement',
  'listening.approveSession',
  'listening.signPlay',
  'listening.signLike',
  'listening.prepareReturn',
  'listening.slotAddress',
  'listening.openSlot',
  'listening.bindSlot',
  'listening.cancel',
  'listening.stop',
  'listening.lock',
  'listening.forget',
  'casino.status',
  'casino.open',
  'casino.signBuy',
  'casino.signRoomJoin',
  'casino.cancel',
  'casino.lock'
];

export interface BridgeRequest {
  protocol: typeof BRIDGE_PROTOCOL;
  kind: 'request';
  id: string;
  method: WalletMethod;
  params?: unknown;
}

export interface BridgeError {
  code: string;
  message: string;
}

export interface BridgeResponse {
  protocol: typeof BRIDGE_PROTOCOL;
  kind: 'response';
  id: string;
  ok: boolean;
  result?: unknown;
  error?: BridgeError;
}

/**
 * Key names that must never appear in a bridge payload.
 *
 * Matched case-insensitively as substrings, so `senderKey`, `SEED_BYTES` and
 * `recoveryPhrase` are all caught. Deliberately blunt: a false positive is a
 * loud developer error, a false negative is a leaked wallet.
 */
const FORBIDDEN_KEY_FRAGMENTS = [
  'seed',
  'mnemonic',
  'phrase',
  'entropy',
  'privatekey',
  'private_key',
  'senderkey',
  'sender_key',
  'secret',
  'prf'
];

export class BridgeSecretLeak extends Error {
  constructor(readonly path: string) {
    super(
      `Bridge payload contains "${path}", which looks like key material. ` +
        'Secrets must never cross the wallet origin boundary. See protocol.ts.'
    );
    this.name = 'BridgeSecretLeak';
  }
}

/**
 * Throw if a payload contains anything shaped like key material.
 *
 * Runs on every outgoing response from the wallet origin. This is a backstop
 * against a future handler casually returning more than it should — the kind of
 * change that reviews miss and that costs users their funds.
 */
export const assertNoSecrets = (value: unknown, path = 'result'): void => {
  if (value === null || typeof value !== 'object') return;

  if (Array.isArray(value)) {
    value.forEach((item, i) => assertNoSecrets(item, `${path}[${i}]`));
    return;
  }

  // Raw bytes are how a seed would most plausibly escape.
  if (value instanceof Uint8Array || value instanceof ArrayBuffer) {
    throw new BridgeSecretLeak(`${path} (raw bytes)`);
  }

  for (const [key, child] of Object.entries(value)) {
    const lowered = key.toLowerCase();
    if (FORBIDDEN_KEY_FRAGMENTS.some((fragment) => lowered.includes(fragment))) {
      throw new BridgeSecretLeak(`${path}.${key}`);
    }
    assertNoSecrets(child, `${path}.${key}`);
  }
};

const isEnvelope = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' &&
  value !== null &&
  (value as Record<string, unknown>).protocol === BRIDGE_PROTOCOL;

export const isBridgeRequest = (value: unknown): value is BridgeRequest =>
  isEnvelope(value) &&
  value.kind === 'request' &&
  typeof value.id === 'string' &&
  value.id.length > 0 &&
  typeof value.method === 'string' &&
  WALLET_METHODS.includes(value.method as WalletMethod);

export const isBridgeResponse = (value: unknown): value is BridgeResponse =>
  isEnvelope(value) &&
  value.kind === 'response' &&
  typeof value.id === 'string' &&
  value.id.length > 0 &&
  typeof value.ok === 'boolean';

/** Correlation id. Unguessable so a hostile frame cannot forge a plausible reply. */
export const newRequestId = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
};
