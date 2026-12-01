/**
 * Proof that a player's 24 backup words were written down and checked (claude/radio-backup-proof.md).
 *
 * The wallet box keeps "backed up" in its own storage, on one device and browser. Another device, the home-screen app
 * beside Safari, "remove from this device" and a cleared browser all lose it, and with it the 1 STX limit came back.
 * So once the backup check passes the box signs this statement with the player's own key (structured data, not a
 * transaction: it can move nothing), the page keeps it on the server, and on any other device the box takes it back.
 *
 * The box accepts a proof only when the signature is its own player's key, so the server can neither make one up nor
 * move one to another player. A proof says something that happened, once: it does not expire.
 */
import {
  createMessageSignature, createStacksPrivateKey, encodeStructuredData, getAddressFromPublicKey, publicKeyFromSignatureRsv,
  signMessageHashRsv, stringAsciiCV, TransactionVersion, tupleCV, uintCV
} from '@stacks/transactions';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex } from '@noble/hashes/utils';
import { isMainnetStandardAddress } from './link';

export const BACKUP_DOMAIN = 'xtrata.xyz/radio/listening-wallet-backup';
export const BACKUP_PURPOSE = 'The 24 backup words of this player are written down and checked; no spending permission';
/** A sanity floor for the time in a proof (well before backup words existed): anything earlier is not a real proof. */
export const BACKUP_SINCE = Date.UTC(2024, 0, 1);

export interface BackupProof {
  /** The player: the passkey's own wallet (slot 0). Its key signs. */
  player: string;
  /** When the backup check passed (ms). */
  at: number;
}
export interface SignedBackup extends BackupProof { signature: string }

export function validateBackupProof(p: BackupProof, now = Date.now()): BackupProof {
  if (!p || !isMainnetStandardAddress(p.player)) throw new Error('A backup proof needs the player’s address.');
  if (!Number.isSafeInteger(p.at) || p.at < BACKUP_SINCE || p.at > now + 60_000) throw new Error('That backup proof has no believable time.');
  return { player: p.player, at: p.at };
}

export const backupData = (p: BackupProof) => ({
  domain: tupleCV({ name: stringAsciiCV(BACKUP_DOMAIN), version: stringAsciiCV('1'), 'chain-id': uintCV(1) }),
  message: tupleCV({ purpose: stringAsciiCV(BACKUP_PURPOSE), player: stringAsciiCV(p.player), at: uintCV(p.at) })
});
export const backupHash = (p: BackupProof) => bytesToHex(sha256(encodeStructuredData(backupData(p))));

/** True only when `signature` (65-byte RSV hex) was made by the player's own key over this proof. */
export function verifyBackupProof(p: BackupProof, signature: unknown): boolean {
  try {
    if (typeof signature !== 'string') return false;
    const hex = signature.replace(/^0x/, '');
    if (!/^[a-fA-F0-9]{130}$/.test(hex)) return false;
    return getAddressFromPublicKey(publicKeyFromSignatureRsv(backupHash(p), createMessageSignature(hex)), TransactionVersion.Mainnet) === p.player;
  } catch {
    return false;
  }
}

/** Used only inside the wallet origin, where the key lives. */
export const signBackupProof = (p: BackupProof, privateKey: string): string =>
  signMessageHashRsv({ messageHash: backupHash(p), privateKey: createStacksPrivateKey(privateKey) }).data;

/** A stored or sent proof, read defensively: null unless it has every part. */
export const asSignedBackup = (v: any): SignedBackup | null =>
  v && typeof v.player === 'string' && Number.isSafeInteger(v.at) && typeof v.signature === 'string' ? { player: v.player, at: v.at, signature: v.signature } : null;
