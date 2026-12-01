import { describe, expect, it } from 'vitest';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import { asSignedBackup, backupHash, signBackupProof, validateBackupProof, verifyBackupProof } from '../backup';
import { slotHash } from '../slots';

const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const T = 1_796_000_000_000;

describe('backup proofs (claude/radio-backup-proof.md)', () => {
  const k = key(), player = addr(k);
  const proof = { player, at: T };

  it('only the player’s own key makes a proof for that player, and it covers the time', () => {
    const sig = signBackupProof(proof, k);
    expect(verifyBackupProof(proof, sig)).toBe(true);
    expect(verifyBackupProof(proof, signBackupProof(proof, key()))).toBe(false);
    expect(verifyBackupProof({ ...proof, at: T + 1 }, sig)).toBe(false);
    expect(verifyBackupProof({ ...proof, player: addr(key()) }, sig)).toBe(false);
    for (const bad of [undefined, '', 'zz', 5, 'ab'.repeat(65)]) expect(verifyBackupProof(proof, bad)).toBe(false);
  });

  it('never the same message as anything else the player signs', () => {
    expect(backupHash(proof)).not.toBe(slotHash({ root: player, slot: 1, address: addr(key()), issued: T }));
  });

  it('needs a mainnet player and a believable time; it does not expire', () => {
    expect(validateBackupProof(proof, T + 365 * 86_400_000)).toEqual(proof);
    expect(() => validateBackupProof({ ...proof, player: 'ST2294HSREF13E7W9N7ATV92WPTWH4NM9FKHGMH41' }, T)).toThrow(/address/);
    expect(() => validateBackupProof({ ...proof, at: T + 120_000 }, T)).toThrow(/believable/);
    expect(() => validateBackupProof({ ...proof, at: 1000 }, T)).toThrow(/believable/);
    expect(asSignedBackup({ player, at: T })).toBeNull();
    expect(asSignedBackup({ player, at: T, signature: 'x', extra: 1 })).toEqual({ player, at: T, signature: 'x' });
  });
});
