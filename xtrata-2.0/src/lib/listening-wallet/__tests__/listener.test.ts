import { describe, expect, it } from 'vitest';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import {
  asListenerView, LISTENER_MAX_AGE_MS, LISTENER_PURPOSE, listenerData, listenerSigner, signListenerStatement,
  validateListenerStatement, verifyListenerSignature, type ListenerStatement
} from '../listener';

const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const NOW = Date.parse('2026-12-01T15:00:00Z');
const playerKey = key(), walletKey = key(), PLAYER = addr(playerKey), WALLET = addr(walletKey);
const st = (o: Partial<ListenerStatement> = {}): ListenerStatement => ({ action: 'join', listener: PLAYER, wallet: WALLET, issued: NOW, ...o });

describe('wallets under one player: statements', () => {
  it('both sides sign the same statement, and each signature names its signer', () => {
    const s = validateListenerStatement(st(), NOW);
    const w = signListenerStatement(s, walletKey), p = signListenerStatement(s, playerKey);
    expect(verifyListenerSignature(s, w, WALLET)).toBe(true);
    expect(verifyListenerSignature(s, p, PLAYER)).toBe(true);
    expect(verifyListenerSignature(s, w, PLAYER)).toBe(false);
    expect(listenerSigner(s, w)).toBe(WALLET);
    // A signature over one action is not a signature over another.
    expect(verifyListenerSignature({ ...s, action: 'leave' }, w, WALLET)).toBe(false);
    expect(verifyListenerSignature({ ...s, issued: NOW + 1 }, w, WALLET)).toBe(false);
    expect(listenerSigner(s, 'nope')).toBeNull();
    expect(verifyListenerSignature(s, undefined, WALLET)).toBe(false);
  });
  it('says what it does in the popup, with no spending permission', () => {
    for (const p of Object.values(LISTENER_PURPOSE)) expect(p).toMatch(/no spending permission$/);
    const d = listenerData(st()) as any;
    expect(d.message.data.purpose.data).toBe(LISTENER_PURPOSE.join);
  });
  it('refuses the player itself, odd actions, bad addresses and old or future times', () => {
    expect(() => validateListenerStatement(st({ wallet: PLAYER }), NOW)).toThrow(/player itself/);
    expect(() => validateListenerStatement(st({ action: 'steal' as any }), NOW)).toThrow(/Unknown/);
    expect(() => validateListenerStatement(st({ wallet: 'SP123' }), NOW)).toThrow(/SP/);
    expect(() => validateListenerStatement(st({ issued: NOW - LISTENER_MAX_AGE_MS - 1 }), NOW)).toThrow(/expired/);
    expect(() => validateListenerStatement(st({ issued: NOW + 120_000 }), NOW)).toThrow(/expired/);
  });
  it('an empty player is allowed only for a wallet leaving on its own; a read is the player’s own', () => {
    expect(validateListenerStatement(st({ action: 'leave', listener: '' }), NOW).listener).toBe('');
    expect(() => validateListenerStatement(st({ action: 'join', listener: '' }), NOW)).toThrow(/player/);
    expect(validateListenerStatement(st({ action: 'read', wallet: PLAYER }), NOW).action).toBe('read');
    expect(() => validateListenerStatement(st({ action: 'read' }), NOW)).toThrow(/own/);
  });
  it('reads a server answer carefully', () => {
    expect(asListenerView(null)).toBeNull();
    const v = asListenerView({ listener: PLAYER, linked: 'x', members: [{ wallet: WALLET, joinedAt: 1, hidden: true }, { wallet: 'bad', joinedAt: 2 }], hiddenCount: -1, primary: { wallet: WALLET, source: 'chosen', setAt: 5 }, previous: null, nextPrimaryAt: 'soon', own: true });
    expect(v).toEqual({ listener: PLAYER, linked: null, members: [{ wallet: WALLET, joinedAt: 1, hidden: true }], hiddenCount: 0, primary: { wallet: WALLET, source: 'chosen', setAt: 5 }, previous: null, nextPrimaryAt: null, own: true });
  });
});
