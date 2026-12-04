import { describe, expect, it } from 'vitest';
import {
  AnchorMode,
  FungibleConditionCode,
  PostConditionMode,
  bufferCV,
  listCV,
  makeContractCall,
  makeStandardSTXPostCondition,
  stringAsciiCV,
  uintCV
} from '@stacks/transactions';
import {
  MINER_FEE_CEILING,
  MINER_FEE_FLOOR,
  estimateTxBytes,
  minerFee,
  txByteLength
} from '../[[path]]';
import { network } from '../chain';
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

describe('quoting the fee before the transaction exists', () => {
  it('refuses a missing size instead of turning it into NaN', () => {
    // The outage this pins: two call sites passed no size after the fee became
    // size-based. undefined * 1.5 is NaN and BigInt(NaN) throws, so every
    // estimate and every inscription failed with an error that named nothing.
    const call = minerFee as unknown as (e: Env, size?: number) => bigint;
    expect(() => call(env())).toThrow(/serialised size is required/);
    expect(() => call(env(), Number.NaN)).toThrow(/serialised size is required/);
    expect(() => call(env({ AGENT_MINER_FEE_USTX: '12345' }))).toThrow();
  });

  // A throwaway key that controls nothing: 32 bytes of 0x11 plus the compressed flag.
  const DUMMY_KEY = '11'.repeat(32) + '01';
  const ADDRESS = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X';

  const realSize = async (shape: {
    payloadBytes: number;
    mime: string;
    tokenUri: string;
    parents: number;
    dependencies: number;
  }) => {
    // Built the way handleInscribe builds it, so the number is the one the
    // mempool will price.
    const chunkSize = 16_384;
    const chunks: Uint8Array[] = [];
    for (let left = shape.payloadBytes; left > 0; left -= chunkSize) {
      chunks.push(new Uint8Array(Math.min(left, chunkSize)).fill(7));
    }
    const tx = await makeContractCall({
      contractAddress: ADDRESS,
      contractName: 'xtrata-v3-2-3',
      functionName: 'mint-single-tx-with-relationships',
      functionArgs: [
        bufferCV(new Uint8Array(32)),
        stringAsciiCV(shape.mime),
        uintCV(shape.payloadBytes),
        listCV(chunks.map((chunk) => bufferCV(chunk))),
        stringAsciiCV(shape.tokenUri),
        listCV(Array.from({ length: shape.dependencies }, (_, i) => uintCV(6000 + i))),
        listCV(Array.from({ length: shape.parents }, (_, i) => uintCV(7000 + i)))
      ],
      senderKey: DUMMY_KEY,
      network: network(env()),
      anchorMode: AnchorMode.Any,
      postConditionMode: PostConditionMode.Deny,
      postConditions: [
        makeStandardSTXPostCondition(ADDRESS, FungibleConditionCode.LessEqual, 22_000n)
      ],
      fee: MINER_FEE_FLOOR,
      nonce: 9n
    });
    return { size: txByteLength(tx), chunks: chunks.length };
  };

  it('never quotes for fewer bytes than the real transaction has', async () => {
    const shapes = [
      { payloadBytes: 25, mime: 'text/plain', tokenUri: '', parents: 0, dependencies: 0 },
      { payloadBytes: 2_218, mime: 'text/plain', tokenUri: '', parents: 1, dependencies: 0 },
      { payloadBytes: 8_517, mime: 'application/x-xtrata-deflate', tokenUri: 'https://xtrata.xyz/m/default.json', parents: 1, dependencies: 2 },
      { payloadBytes: 16_384, mime: 'text/plain', tokenUri: '', parents: 5, dependencies: 5 },
      { payloadBytes: 40_000, mime: 'text/plain', tokenUri: '', parents: 50, dependencies: 50 }
    ];
    for (const shape of shapes) {
      const real = await realSize(shape);
      const bound = estimateTxBytes({
        payloadBytes: shape.payloadBytes,
        chunks: real.chunks,
        mimeLength: shape.mime.length,
        tokenUriLength: shape.tokenUri.length,
        relationships: shape.parents + shape.dependencies
      });
      // Never under, or the quoted fee could be short of what is paid. Not far
      // over either, or the ledger drifts from the truth.
      expect(bound).toBeGreaterThanOrEqual(real.size);
      expect(bound - real.size).toBeLessThan(400);
      expect(minerFee(env(), bound)).toBeGreaterThanOrEqual(minerFee(env(), real.size));
    }
  });
});
