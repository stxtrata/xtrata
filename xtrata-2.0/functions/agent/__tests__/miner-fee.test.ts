import { describe, expect, it } from 'vitest';
import {
  MINER_FEE_CEILING,
  MINER_FEE_FLOOR,
  minerFee,
  txByteLength
} from '../[[path]]';
import { DEFAULTS } from '../../lib/agent-wallet';
import type { Env } from '../../lib/db';

const env = (over: Record<string, unknown> = {}) => over as unknown as Env;

describe('minerFee', () => {
  it('leaves everything that already worked at the old flat fee', () => {
    // The fee only rises where the flat one was actually too low. A 2.2 KB
    // inscription went through at 5,000 the morning this was written, and it
    // must not get dearer because of this change.
    expect(minerFee(env(), 300)).toBe(MINER_FEE_FLOOR);
    expect(minerFee(env(), 2_500)).toBe(MINER_FEE_FLOOR);
    expect(minerFee(env(), 3_333)).toBe(MINER_FEE_FLOOR);
  });

  it('covers an 8.5 KB transaction, which the flat fee did not', () => {
    // The regression this exists for. Stacks prices mempool admission by
    // transaction LENGTH at roughly 1 uSTX/byte, so a flat 5,000 was short by
    // thousands and the node answered FeeTooLow with the reason masked by a
    // generic error string.
    const fee = minerFee(env(), 8_700);
    expect(fee).toBeGreaterThan(8_700n);
    expect(fee).toBe(13_050n);
  });

  it('never exceeds the ceiling, however large the payload', () => {
    // An unbounded fee drains the wallet, and costMicroStx tracks only the
    // protocol fee, so nothing else would catch it.
    expect(minerFee(env(), 524_288)).toBe(MINER_FEE_CEILING);
  });

  it('has a ceiling that actually covers the configured payload limit', () => {
    // The guard rail. Silently clamping to a fee the node will reject is the
    // exact failure this change exists to remove, so if maxBytes is ever raised
    // past what the ceiling can pay for, it should break here and not in
    // production.
    const worstCase = BigInt(Math.ceil(DEFAULTS.maxBytes * 1.5));
    expect(worstCase).toBeLessThanOrEqual(MINER_FEE_CEILING);
  });

  it('lets an explicit override win outright', () => {
    expect(minerFee(env({ AGENT_MINER_FEE_USTX: '12345' }), 8_700)).toBe(12_345n);
  });

  it('ignores a malformed or zero override rather than charging nothing', () => {
    expect(minerFee(env({ AGENT_MINER_FEE_USTX: '0' }), 300)).toBe(MINER_FEE_FLOOR);
    expect(minerFee(env({ AGENT_MINER_FEE_USTX: 'abc' }), 300)).toBe(MINER_FEE_FLOOR);
    expect(minerFee(env({ AGENT_MINER_FEE_USTX: '-5' }), 300)).toBe(MINER_FEE_FLOOR);
  });
});

describe('txByteLength', () => {
  it('reads a Uint8Array', () => {
    expect(txByteLength({ serialize: () => new Uint8Array(1234) })).toBe(1234);
  });

  it('reads a hex string, with or without 0x', () => {
    // Getting this wrong would halve or double the fee silently.
    expect(txByteLength({ serialize: () => 'ab'.repeat(1234) })).toBe(1234);
    expect(txByteLength({ serialize: () => '0x' + 'ab'.repeat(1234) })).toBe(1234);
  });
});
