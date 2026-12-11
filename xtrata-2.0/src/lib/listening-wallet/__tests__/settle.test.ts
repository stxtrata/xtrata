import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { deserializeTransaction, makeContractCall, makeUnsignedContractCall, PostConditionMode } from '@stacks/transactions';
import { StacksTestnet } from '@stacks/network';
import { costPerPlay, DEFAULT_PLAY_FEE, playsCovered, RESERVE } from '../policy';
import { copyAmountForPlays } from '../batches';
import {
  amountForPlaysAt, BATCH_MAX, feeFloor, HEAD_BYTES, holderShare, packedBytes, packSettlement, playsCoveredAt, RATE_MAX, RATE_MIN, SETTLE_CONTRACT,
  SETTLE_CONTRACT_NAME, settleCallOptions, settlementBytes, settlementCost, settlementFee, settlementMax, SOURCE, unpackSettlement, validateSettlement,
  type Settlement
} from '../settle';

const KEY = '03' + '11'.repeat(32), ME = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
const CONTRACT = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.' + SETTLE_CONTRACT_NAME; // the name it would have; not deployed
const receipt = 'ab'.repeat(16);
const plays = (n: number) => Array.from({ length: n }, (_, i) => ({ core: 3, song: 4 + (i % 5) }));
const of = (n: number, maxRate = 300n, source: Settlement['source'] = SOURCE.listener): Settlement => ({ plays: plays(n), receipt, maxRate, source });
const five = of(5);
const hex = (b: Uint8Array) => Buffer.from(b).toString('hex');

describe('a settlement, packed', () => {
  it('is max rate, source, receipt, then five bytes a play: exactly what the contract reads', () => {
    expect(hex(packSettlement(five))).toBe('012c' + '00' + receipt + '0300000004' + '0300000005' + '0300000006' + '0300000007' + '0300000008');
    expect(packSettlement(of(1, 50n))).toHaveLength(24);
    expect(packSettlement(of(10, 500n))).toHaveLength(69);
    expect(packSettlement(of(25, 500n))).toHaveLength(144);
    expect(packedBytes(1)).toBe(24);
    expect(packedBytes(BATCH_MAX)).toBe(144);
    expect(hex(packSettlement({ plays: [{ core: 1, song: 0xffffffff }], receipt, maxRate: 10_000n, source: SOURCE.artist }))).toBe('2710' + '02' + receipt + '01ffffffff');
    expect(packSettlement(of(1, 300n, SOURCE.house))[2]).toBe(1); // the house says so in the third byte
  });
  it('unpacks to what was packed, and refuses what the contract would call malformed', () => {
    for (const s of [five, of(10, 500n), of(25, 10_000n, SOURCE.house), { plays: [{ core: 2, song: 0 }], receipt: '00'.repeat(16), maxRate: 50n, source: SOURCE.artist }]) expect(unpackSettlement(packSettlement(s))).toEqual(s);
    const good = packSettlement(five);
    for (const bad of [good.subarray(0, 19), good.subarray(0, 28), good.subarray(0, 18), new Uint8Array(0), new Uint8Array(19 + 5 * 26)]) expect(() => unpackSettlement(bad)).toThrow(/Malformed/);
    const core9 = Uint8Array.from(good); core9[19] = 9;
    expect(() => unpackSettlement(core9)).toThrow(/core/);
    const reserved = Uint8Array.from(good); reserved[2] = 3;
    expect(() => unpackSettlement(reserved)).toThrow(/source/);
  });
  it('matches the contract source it is written for', () => {
    const src = readFileSync('contracts/drafts/xtrata-radio-plays-v2.0.clar', 'utf8');
    expect(src).toContain(`(define-constant RATE-MIN u${RATE_MIN})`);
    expect(src).toContain(`(define-constant RATE-MAX u${RATE_MAX})`);
    expect(src).toContain(`(define-constant BATCH-MAX u${BATCH_MAX})`);
    expect(src).toContain(`(define-constant HEAD u${HEAD_BYTES})`);
    expect(src).toContain(`(define-public (settle-packed (data (buff ${packedBytes(BATCH_MAX)})))`);
    expect(src).toContain('(slice? data u3 HEAD)');                 // the receipt: bytes 3 to 18
    expect(src).toContain('(num data u0 u2) (num data u2 u3) plays'); // the max rate, then the source
    expect(src).toContain('(asserts! (<= (var-get rate) max-rate) (err u107))'); // the current rate, at or below the signed maximum
    expect(SETTLE_CONTRACT).toBeNull(); // nothing signs a settlement until a reviewed contract is deployed and named here
  });
  it('refuses anything outside the contract\'s limits', () => {
    expect(() => validateSettlement({ ...five, plays: [] })).toThrow(/1 to 25 plays/);
    expect(() => validateSettlement({ ...five, plays: plays(26) })).toThrow(/1 to 25 plays/);
    expect(validateSettlement(of(25))).toBeTruthy();
    expect(() => validateSettlement({ ...five, maxRate: 49n })).toThrow(/50 to 10000/);
    expect(() => validateSettlement({ ...five, maxRate: 10_001n })).toThrow(/50 to 10000/);
    expect(validateSettlement({ ...five, maxRate: 10_000n })).toBeTruthy();
    expect(() => validateSettlement({ ...five, receipt: 'AB'.repeat(16) })).toThrow(/receipt/);
    expect(() => validateSettlement({ ...five, plays: [{ core: 3, song: 2 ** 32 }] })).toThrow(/song/);
    expect(() => validateSettlement({ ...five, plays: [{ core: 4, song: 1 }] })).toThrow(/core/);
    expect(() => validateSettlement({ ...five, source: 3 as any })).toThrow(/source/);
    expect(() => validateSettlement({ ...five, source: undefined as any })).toThrow(/source/);
  });
  it('settles when the current rate is at or below the signed maximum, and not above it', () => {
    expect(validateSettlement(five, { rate: 300n, batch: 6 })).toBe(five);          // exactly what was signed
    expect(validateSettlement(five, { rate: 200n, batch: 6 })).toBe(five);          // a rate cut never stops a settlement
    expect(() => validateSettlement(five, { rate: 301n, batch: 6 })).toThrow(/gone up/);
    expect(() => validateSettlement(five, { rate: 500n, batch: 6 })).toThrow(/gone up/);
    // The batch setting is how many plays a player builds up, not a limit: fewer or more than it still settle.
    expect(validateSettlement(five, { rate: 300n, batch: 4 })).toBe(five);
    expect(validateSettlement(of(25), { rate: 300n, batch: 1 })).toBeTruthy();
  });
});

describe('the one transaction a settlement may be', () => {
  const build = async (s: Settlement, fee = settlementFee(s.plays.length), contract = CONTRACT) =>
    makeUnsignedContractCall(settleCallOptions(contract, ME, KEY, { ...s, fee, nonce: 7n }) as any);
  it('calls settle-packed with a ceiling on what can leave: never more than every play at the signed maximum', async () => {
    const tx = await build(five) as any;
    expect(tx.payload.functionName.content).toBe('settle-packed');
    expect(tx.payload.contractName.content).toBe('xtrata-radio-plays-v2-0');
    expect(tx.postConditionMode).toBe(PostConditionMode.Deny);
    expect(tx.postConditions.values).toHaveLength(1);
    expect(tx.postConditions.values[0].amount).toBe(1500n);
    expect(tx.auth.spendingCondition.fee).toBe(300n);
    expect(settlementMax(five)).toBe(1500n);
    expect(settlementMax(of(25, 10_000n))).toBe(250_000n);
    expect(hex(tx.payload.functionArgs[0].buffer)).toBe(hex(packSettlement(five)));
    expect(deserializeTransaction(tx.serialize()).txid()).toBe(tx.txid());
  });
  it('is the size the brief\'s table gives for every row, and the sum for it agrees with the real transaction', async () => {
    const table: Record<number, number> = { 1: 240, 2: 245, 3: 250, 4: 255, 5: 260, 6: 265, 7: 270, 8: 275, 9: 280, 10: 285, 25: 360 };
    for (const [n, size] of Object.entries(table)) {
      expect((await build(of(Number(n)))).serialize().length, `${n} plays`).toBe(size);
      expect(settlementBytes(Number(n))).toBe(size);
    }
    expect(settlementBytes(50)).toBe(485);                            // the brief's comparison row; the contract refuses 50
    // A signed transaction is the same size as the unsigned one it was measured as.
    const { publicKey: _unsigned, ...shape } = settleCallOptions(CONTRACT, ME, KEY, { ...of(6), fee: 300n, nonce: 0n });
    const signed = await makeContractCall({ ...shape, senderKey: '22'.repeat(32) + '01' } as any); // a key made up for this test
    expect(signed.serialize().length).toBe(265);
    // The sum follows the contract's name, so a testnet copy under another name is measured rightly too.
    const other = 'ST2TWXJXAMKPR1ECZCMJHNC932QBF78NVWJMCQRCV.plays-v2-gmex';
    for (const n of [1, 6, 25]) {
      const tx = await makeUnsignedContractCall(settleCallOptions(other, 'ST2TWXJXAMKPR1ECZCMJHNC932QBF78NVWJMCQRCV', KEY, { ...of(n), fee: 400n, nonce: 0n }, new StacksTestnet()) as any);
      expect(tx.serialize().length).toBe(settlementBytes(n, 'plays-v2-gmex'));
    }
  });
  it('pays a fee of at least its own size: 300 up to 13 plays, 360 for the full 25', async () => {
    for (const n of [1, 6, 10, 13]) expect(settlementFee(n)).toBe(DEFAULT_PLAY_FEE);
    expect(settlementBytes(13)).toBe(300);
    expect(settlementFee(14)).toBe(305n);
    expect(settlementFee(25)).toBe(360n);
    expect(settlementFee(25)).toBe(feeFloor((await build(of(25))).serialize().length));
    expect(settlementFee(6, 500n)).toBe(500n);                        // a player that chooses to pay more still may
    expect(settlementFee(25, 257n)).toBe(360n);                       // and one that offers less than the floor is brought up to it
    // The network would refuse a fee under one microSTX a byte, so the shape is never built with one.
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...of(25), fee: 300n, nonce: 0n })).toThrow(/floor.*360 bytes/);
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...of(25), fee: 359n, nonce: 0n })).toThrow(/floor/);
    expect(((await build(of(25), 360n)) as any).auth.spendingCondition.fee).toBe(360n);
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...of(6), fee: 264n, nonce: 0n })).toThrow(/floor/);
    expect(settleCallOptions(CONTRACT, ME, KEY, { ...of(6), fee: 265n, nonce: 0n }).fee).toBe(265n);
  });
  it('needs a contract, a real nonce and a fee', () => {
    expect(() => settleCallOptions('', ME, KEY, { ...five, fee: 300n, nonce: 0n })).toThrow(/No settlement contract/);
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...five, fee: 300n, nonce: -1n })).toThrow(/nonce/);
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...five, fee: -1n, nonce: 0n })).toThrow(/fee/);
  });
});

describe('what plays cost when they are settled together', () => {
  const V1 = { rate: 50n, batch: 1 }, LIVE = { rate: 300n, batch: 6 };
  it('at the starting settings it is exactly version 1', () => {
    expect(settlementCost(1, V1)).toBe(costPerPlay(DEFAULT_PLAY_FEE));
    for (const b of [0n, RESERVE, 3_349n, 3_350n, 20_500n, 353_000n, 1_000_000n]) expect(playsCoveredAt(b, V1)).toBe(playsCovered(b));
    expect(amountForPlaysAt(50, V1)).toBe(copyAmountForPlays(50, false));
    expect(holderShare(V1)).toBeCloseTo(0.1428, 3);
  });
  it('every row of the brief\'s table: the listener pays 350 a play (or a hair under) and the rest is the holder\'s', () => {
    // plays in one transaction -> what the holder gets for each, when the listener's cost stays at 350 a play
    const table: Record<number, bigint> = { 1: 50n, 2: 200n, 3: 250n, 4: 275n, 5: 290n, 6: 300n, 7: 307n, 8: 312n, 9: 316n, 10: 320n, 25: 335n };
    for (const [n, holder] of Object.entries(table)) {
      const batch = Number(n), fee = settlementFee(batch), budget = 350n * BigInt(batch);
      expect((budget - fee) / BigInt(batch), `${n} plays`).toBe(holder);
      const cost = settlementCost(batch, { rate: holder, batch });
      expect(cost <= budget && cost > budget - BigInt(batch)).toBe(true); // 350 a play, less only what rounding down to whole microSTX leaves
    }
    expect(settlementFee(25)).toBe(360n);                              // the one row where the fee is the transaction's size
    expect(settlementCost(25, { rate: 335n, batch: 25 })).toBe(8_735n);
  });
  it('the first live setting, six plays at 300: a play costs what it costs now and six sevenths of it reaches the holder', () => {
    expect(settlementCost(6, LIVE)).toBe(6n * 350n);
    expect(holderShare(LIVE)).toBeCloseTo(0.8571, 3);
    expect(holderShare({ rate: 335n, batch: 25 })).toBeCloseTo(0.9587, 3);
    // A player funded for a whole number of settlements keeps every play.
    for (const p of [48, 96, 246, 498, 996]) expect(playsCoveredAt(copyAmountForPlays(p, false), LIVE)).toBe(p);
    // One funded for a number that six does not divide loses one play: its last, smaller settlement still pays a whole fee.
    for (const p of [50, 100, 250, 500, 1000]) expect(playsCoveredAt(copyAmountForPlays(p, false), LIVE)).toBe(p - 1);
  });
  it('dearer settings shrink what a funded player holds, and the sums say by how much', () => {
    const classic = copyAmountForPlays(50, false);
    expect(playsCoveredAt(classic, { rate: 300n, batch: 5 })).toBe(48);
    expect(playsCoveredAt(classic, { rate: 500n, batch: 10 })).toBe(32);
    expect(playsCoveredAt(copyAmountForPlays(1000, false), { rate: 500n, batch: 10 })).toBe(660);
    expect(playsCoveredAt(classic, { rate: 10_000n, batch: 25 })).toBe(1); // the top of the contract's range
  });
  it('counts a last, smaller settlement with its own network fee, and never promises a play it cannot pay for', () => {
    const s = { rate: 300n, batch: 5 };
    expect(playsCoveredAt(RESERVE + 1800n, s)).toBe(5);
    expect(playsCoveredAt(RESERVE + 1800n + 300n, s)).toBe(5);         // a fee and nothing to pay a holder with
    expect(playsCoveredAt(RESERVE + 1800n + 599n, s)).toBe(5);
    expect(playsCoveredAt(RESERVE + 1800n + 600n, s)).toBe(6);
    expect(playsCoveredAt(RESERVE + 599n, s)).toBe(0);
    for (const settings of [s, LIVE, { rate: 335n, batch: 25 }]) for (const p of [1, 4, 5, 6, 24, 25, 26, 49, 50, 51]) {
      expect(playsCoveredAt(amountForPlaysAt(p, settings), settings)).toBe(p);
      expect(playsCoveredAt(amountForPlaysAt(p, settings) - 1n, settings)).toBe(p - 1);
    }
  });
  it('twenty-five plays in a settlement pay the larger fee their size needs', () => {
    const s = { rate: 300n, batch: 25 };
    expect(settlementCost(25, s)).toBe(7_500n + 360n);
    expect(amountForPlaysAt(25, s)).toBe(RESERVE + 7_860n);
    expect(playsCoveredAt(RESERVE + 7_860n, s)).toBe(25);
    expect(playsCoveredAt(RESERVE + 7_859n, s)).toBe(24);
    expect(settlementCost(25, s, 300n)).toBe(7_800n);                  // a caller may still pass its own fee
  });
});
