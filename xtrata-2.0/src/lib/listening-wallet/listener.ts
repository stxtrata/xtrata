/**
 * One listener, many wallets (claude/listener-umbrella-plan.md): several Stacks wallets joined under one player, so their
 * names and the songs they hold sit under one holder.
 *
 * Every change is a SIP-018 statement (structured data, not a transaction: it can move nothing) under its own domain:
 *  - join:    the joining wallet (Xverse/Leather popup) AND the player (wallet box tap) sign the same statement, so nobody
 *             can add a stranger's wallet, or add a wallet to a stranger's player;
 *  - leave:   EITHER side, alone: the wallet (to step out of someone's player) or the player (to take a wallet out). It is
 *             the only veto. Nothing made before is undone. A wallet signing alone may leave `listener` empty: it then
 *             means "whichever player I am under", so a hidden membership can be left without looking it up;
 *  - primary: the wallet AND the player: that wallet's name becomes the player's main name (with a 7-day cooling-off);
 *  - hide / show: either side: whether the wallet is listed publicly (it still counts as the player's);
 *  - read:    the player alone, no panel: lets the server show the player its own hidden wallets. It changes nothing.
 *
 * The listener is the passkey's own wallet (slot 0, the "root"): album wallets are part of it already.
 */
import {
  createMessageSignature, createStacksPrivateKey, encodeStructuredData, getAddressFromPublicKey, publicKeyFromSignatureRsv,
  signMessageHashRsv, stringAsciiCV, TransactionVersion, tupleCV, uintCV
} from '@stacks/transactions';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex } from '@noble/hashes/utils';
import { isMainnetStandardAddress } from './link';

export const LISTENER_DOMAIN = 'xtrata.xyz/radio/listener';
export const LISTENER_ACTIONS = ['join', 'leave', 'primary', 'hide', 'show', 'read'] as const;
export type ListenerAction = typeof LISTENER_ACTIONS[number];
/** What each statement says, word for word, in the wallet popup and the box. */
export const LISTENER_PURPOSE: Record<ListenerAction, string> = {
  join: 'Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission',
  leave: 'Take this wallet out of an Xtrata Music player; no spending permission',
  primary: 'Make this wallet the main name of an Xtrata Music player; no spending permission',
  hide: 'Hide this wallet from the public list of an Xtrata Music player; no spending permission',
  show: 'Show this wallet in the public list of an Xtrata Music player; no spending permission',
  read: 'Read my own Xtrata Music player, hidden wallets included; no spending permission'
};
/** A statement is accepted for this long after it was made (a wallet popup and a box tap can take a while). */
export const LISTENER_MAX_AGE_MS = 15 * 60 * 1000;
/** At most this many wallets joined to one player. */
export const LISTENER_MAX_WALLETS = 10;
/** Cooling-off: the main name changes at most once in this long; a wallet joins this long before it can be the main name. */
export const LISTENER_COOLING_MS = 7 * 24 * 60 * 60 * 1000;

export interface ListenerStatement {
  action: ListenerAction;
  /** The player (slot 0). Empty only for a `leave` the wallet signs alone. */
  listener: string;
  /** The wallet joining, leaving, becoming the main name or being hidden. For `read`, the player itself. */
  wallet: string;
  /** Milliseconds since epoch. */
  issued: number;
}

export function validateListenerStatement(s: ListenerStatement, now = Date.now()): ListenerStatement {
  if (!s || !(LISTENER_ACTIONS as readonly string[]).includes(s.action)) throw new Error('Unknown request about wallets under a player.');
  const anyListener = s.action === 'leave' && s.listener === '';
  if (!anyListener && !isMainnetStandardAddress(s.listener)) throw new Error('It needs the player’s address.');
  if (!isMainnetStandardAddress(s.wallet)) throw new Error('It needs a Stacks wallet address starting SP.');
  if (s.action === 'read' ? s.wallet !== s.listener : s.wallet === s.listener) throw new Error(s.action === 'read' ? 'A read is the player’s own.' : 'That is the player itself, not another wallet.');
  if (!Number.isSafeInteger(s.issued) || s.issued > now + 60_000 || now - s.issued > LISTENER_MAX_AGE_MS) throw new Error('Request expired. Start again.');
  return { action: s.action, listener: s.listener, wallet: s.wallet, issued: s.issued };
}

export const listenerData = (s: ListenerStatement) => ({
  domain: tupleCV({ name: stringAsciiCV(LISTENER_DOMAIN), version: stringAsciiCV('1'), 'chain-id': uintCV(1) }),
  message: tupleCV({
    purpose: stringAsciiCV(LISTENER_PURPOSE[s.action]),
    action: stringAsciiCV(s.action),
    listener: stringAsciiCV(s.listener),
    wallet: stringAsciiCV(s.wallet),
    issued: uintCV(s.issued)
  })
});
export const listenerDigest = (s: ListenerStatement) => bytesToHex(sha256(encodeStructuredData(listenerData(s))));

/** The address that made this signature over this statement, or null when it is not a signature at all. */
export function listenerSigner(s: ListenerStatement, signature: unknown): string | null {
  try {
    if (typeof signature !== 'string') return null;
    const hex = signature.replace(/^0x/, '');
    if (!/^[a-fA-F0-9]{130}$/.test(hex)) return null;
    return getAddressFromPublicKey(publicKeyFromSignatureRsv(listenerDigest(s), createMessageSignature(hex)), TransactionVersion.Mainnet);
  } catch { return null; }
}
/** True only when `address` signed this statement. */
export const verifyListenerSignature = (s: ListenerStatement, signature: unknown, address: string): boolean =>
  !!address && listenerSigner(s, signature) === address;

/** Used only inside the wallet box, where the player's key lives. */
export const signListenerStatement = (s: ListenerStatement, privateKey: string): string =>
  signMessageHashRsv({ messageHash: listenerDigest(s), privateKey: createStacksPrivateKey(privateKey) }).data;

/** Who must sign: both sides, or either one. */
export const LISTENER_SIGNERS: Record<ListenerAction, 'both' | 'either' | 'listener'> = {
  join: 'both', primary: 'both', leave: 'either', hide: 'either', show: 'either', read: 'listener'
};

/** One wallet under a player, as the server shows it. */
export interface ListenerMember { wallet: string; joinedAt: number; hidden?: boolean }
/** A player and the wallets under it. `linked`: the Stacks wallet the player was linked to before (always its own). */
export interface ListenerView {
  listener: string;
  linked: string | null;
  members: ListenerMember[];
  /** Wallets the player chose to hide from the public list (the player's own read shows them, with `hidden`). */
  hiddenCount: number;
  /** The wallet whose name is the player's main name: chosen (signed), or the linked wallet until one is chosen. */
  primary: { wallet: string; source: 'chosen' | 'linked'; setAt: number | null } | null;
  /** The main name before the last change, shown for 7 days after it. */
  previous: { wallet: string; until: number } | null;
  /** When the main name may change again (null: it may now). */
  nextPrimaryAt: number | null;
  /** True when this is the player's own read (hidden wallets included). */
  own: boolean;
}

/** A server answer as a view, or null when it is not one. Never trusts the shape blindly. */
export function asListenerView(x: any): ListenerView | null {
  if (!x || !isMainnetStandardAddress(x.listener) || !Array.isArray(x.members)) return null;
  const members = x.members.filter((m: any) => isMainnetStandardAddress(m?.wallet) && Number.isSafeInteger(m?.joinedAt))
    .map((m: any) => ({ wallet: m.wallet, joinedAt: m.joinedAt, ...(m.hidden ? { hidden: true } : {}) }));
  const p = x.primary;
  const primary = p && isMainnetStandardAddress(p.wallet) && (p.source === 'chosen' || p.source === 'linked')
    ? { wallet: p.wallet, source: p.source, setAt: Number.isSafeInteger(p.setAt) ? p.setAt : null } : null;
  const prev = x.previous && isMainnetStandardAddress(x.previous.wallet) && Number.isSafeInteger(x.previous.until) ? { wallet: x.previous.wallet, until: x.previous.until } : null;
  return {
    listener: x.listener, linked: isMainnetStandardAddress(x.linked) ? x.linked : null, members,
    hiddenCount: Number.isSafeInteger(x.hiddenCount) && x.hiddenCount > 0 ? x.hiddenCount : 0,
    primary, previous: prev, nextPrimaryAt: Number.isSafeInteger(x.nextPrimaryAt) ? x.nextPrimaryAt : null, own: x.own === true
  };
}
