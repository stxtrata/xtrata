import { describe, expect, it } from 'vitest';
import {
  boolCV,
  cvToHex,
  responseOkCV,
  tupleCV,
  uintCV
} from '@stacks/transactions';
import { extractTokenId } from '../chain';

const mintResult = (tokenId: number) =>
  cvToHex(responseOkCV(tupleCV({ 'token-id': uintCV(tokenId), existed: boolCV(false) })));

describe('extractTokenId', () => {
  it('reads the id from the result hex, which is the authoritative form', () => {
    expect(extractTokenId({ hex: mintResult(2793) })).toBe('2793');
  });

  it('reads a tuple repr written with a space, as Clarity actually renders it', () => {
    // This is the bug this function exists to not repeat: the first version
    // matched /token-id:\s*u(\d+)/ and so returned null for every successful
    // mint, because Clarity renders "(token-id u2793)", not "token-id: u2793".
    expect(
      extractTokenId({ repr: '(ok (tuple (existed false) (token-id u2793)))' })
    ).toBe('2793');
  });

  it('still reads the colon form, in case an API writes it that way', () => {
    expect(extractTokenId({ repr: '(ok {token-id: u41, existed: false})' })).toBe('41');
  });

  it('reads a bare (ok uN) result', () => {
    expect(extractTokenId({ repr: '(ok u7)' })).toBe('7');
  });

  it('prefers hex over repr when both are present', () => {
    expect(
      extractTokenId({ hex: mintResult(100), repr: '(ok (tuple (token-id u999)))' })
    ).toBe('100');
  });

  it('falls back to repr when the hex is unusable rather than giving up', () => {
    expect(
      extractTokenId({ hex: 'not-hex', repr: '(ok (tuple (token-id u55)))' })
    ).toBe('55');
  });

  it('returns null for a pending transaction with no result at all', () => {
    // Null means "no id yet", which the memory endpoint reports as a pending
    // entry. It must never be confused with a mint that failed.
    expect(extractTokenId({})).toBeNull();
  });

  it('returns null for an aborted result carrying an error, not a stray number', () => {
    expect(extractTokenId({ repr: '(err u107)' })).toBeNull();
  });
});
