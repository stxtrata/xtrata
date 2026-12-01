import { describe, expect, it } from 'vitest';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion, cvToJSON } from '@stacks/transactions';
import { contentData, contentHash, PAYOUT_TEXT, perSongShares, validateContent, validateDraft, type EditionContent } from '../edition';
import { SEND_MANY, sharesArgs, sharesLegs, type SharesView } from '../release';
import { purchaseSharesFee, purchaseSharesOptions } from '../../listening-wallet/tx';

/** Editions paid per song (claude/listener-umbrella-plan.md, stage 4). */
const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const T = 1_800_000_000_000;
const artist = addr(key()), A = addr(key()), B = addr(key());
const base: EditionContent = { artist, title: 'Across', format: 'cd', tracks: [1, 2, 3], cover: 9, explicit: [], size: 10, notes: {}, editionNo: 1, kind: 'ep', art: [], issued: T };
const keys = (c: EditionContent) => Object.keys((contentData(c).message as any).data);

describe('paid per song', () => {
  it('is signed into the content only when used, word for word', () => {
    expect(keys(base)).not.toContain('payout');
    const c = validateContent({ ...base, payout: 'per-song' }, T);
    expect(c.payout).toBe('per-song');
    expect((contentData(c).message as any).data.payout.data).toBe(PAYOUT_TEXT['per-song']);
    expect(contentHash(c)).not.toBe(contentHash(base));
    expect(() => validateDraft({ ...base, payout: 'whatever' as any })).toThrow(/paying out/);
  });
  it('splits the price less the plays equally by song, one part per wallet, the remainder to the maker', () => {
    // 1 STX, 0.1 STX plays, 3 songs: 0.3 STX each; A holds two songs.
    expect(perSongShares(1_000_000n, 100_000n, [A, B, A], artist)).toEqual([{ to: A, amount: 600_000n }, { to: B, amount: 300_000n }]);
    // 1 STX over 3 songs leaves 1 microSTX: to the maker.
    expect(perSongShares(1_000_000n, 0n, [A, B, B], artist)).toEqual([{ to: A, amount: 333_333n }, { to: B, amount: 666_666n }, { to: artist, amount: 1n }]);
    // The maker holding a song takes the remainder on its own part.
    expect(perSongShares(1_000_000n, 0n, [artist, B, B], artist)).toEqual([{ to: artist, amount: 333_334n }, { to: B, amount: 666_666n }]);
    expect(() => perSongShares(2n, 0n, [A, B, artist], artist)).toThrow(/too small/);
  });
  it('pays every part and the plays in one send-many call, exactly the total', () => {
    const s: SharesView = { contract: SEND_MANY, legs: [{ to: A, amount: '600000' }, { to: B, amount: '300000' }], playsTo: artist, plays: '100000', playsMemo: 'plays x', slot: 2 };
    expect(sharesLegs(s, 'order x').map((l) => [l.to, l.ustx, l.memo])).toEqual([[A, 600000n, 'order x'], [B, 300000n, 'order x'], [artist, 100000n, 'plays x']]);
    expect((cvToJSON(sharesArgs(s, 'order x')[0]) as any).value).toHaveLength(3);
    const o = purchaseSharesOptions(artist, '02'.padEnd(66, '1'), { contract: SEND_MANY, legs: sharesLegs(s, 'order x'), fee: purchaseSharesFee(3), nonce: 1n });
    expect(o.functionName).toBe('send-many');
    expect(String((o.postConditions[0] as any).amount)).toBe('1000000');
    expect(purchaseSharesFee(3)).toBe(6000n);
  });
});
