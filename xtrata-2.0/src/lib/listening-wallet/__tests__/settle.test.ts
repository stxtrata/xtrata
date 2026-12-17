import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { deserializeTransaction, makeUnsignedContractCall, PostConditionMode } from '@stacks/transactions';
import { costPerPlay, DEFAULT_PLAY_FEE, MAX_PLAY_FEE, playsCovered, RESERVE } from '../policy';
import { copyAmountForPlays } from '../batches';
import {
  affordsSettlement, amountForPlaysAt, BATCH_MAX, feeAfterRefusal, feeAfterWaiting, feeFloor, holderShare, packSettlement, playsCoveredAt, RATE_MAX, RATE_MIN,
  SETTLE_CONTRACT, SETTLE_FEE_MAX, SETTLE_NAME, SETTLE_RAISE_AFTER_MS, settleCallOptions, settlementBytes, settlementCost, settlementFee, settlementFeeLadder,
  settlementMax, SOURCE, unpackSettlement, validateSettlement, type Settlement
} from '../settle';

const KEY = '03' + '11'.repeat(32), ME = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
const CONTRACT = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v2-0'; // the name it would have; not deployed
const receipt = 'ab'.repeat(16);
const plays = (n: number) => Array.from({ length: n }, (_, i) => ({ core: 3, song: 4 + (i % 5) }));
const of = (n: number, maxRate = 300n, source: number = SOURCE.listener): Settlement => ({ plays: plays(n), receipt, maxRate, source });
const five = of(5);
const hex = (b: Uint8Array) => Buffer.from(b).toString('hex');

describe('a settlement, packed', () => {
  it('is the signed maximum, the source, the receipt, then five bytes a play: exactly what the contract reads', () => {
    expect(hex(packSettlement(five))).toBe('012c' + '00' + receipt + '0300000004' + '0300000005' + '0300000006' + '0300000007' + '0300000008');
    expect(hex(packSettlement(of(1, 300n, SOURCE.house)))).toBe('012c' + '01' + receipt + '0300000004');
    expect(packSettlement(of(1, 50n))).toHaveLength(24);
    expect(packSettlement(of(6))).toHaveLength(49);
    expect(packSettlement(of(25, 10_000n))).toHaveLength(144);
    expect(hex(packSettlement({ plays: [{ core: 1, song: 0xffffffff }], receipt, maxRate: 10_000n, source: 255 }))).toBe('2710' + 'ff' + receipt + '01ffffffff');
  });
  it('unpacks to what was packed, and refuses what the contract would call malformed', () => {
    for (const s of [five, of(25, 10_000n, SOURCE.sponsored), of(1, 300n, SOURCE.house), { plays: [{ core: 2, song: 0 }], receipt: '00'.repeat(16), maxRate: 50n, source: 0 }]) expect(unpackSettlement(packSettlement(s))).toEqual(s);
    const good = packSettlement(five);
    for (const bad of [good.subarray(0, 19), good.subarray(0, 28), good.subarray(0, 23), new Uint8Array(0), new Uint8Array(19 + 5 * 26)]) expect(() => unpackSettlement(bad)).toThrow(/Malformed/);
    const core9 = Uint8Array.from(good); core9[19] = 9;
    expect(() => unpackSettlement(core9)).toThrow(/core/);
  });
  it('matches the contract source it is written for', () => {
    const src = readFileSync('contracts/drafts/xtrata-radio-plays-v2.0.clar', 'utf8');
    expect(src).toContain(`(define-constant RATE-MIN u${RATE_MIN})`);
    expect(src).toContain(`(define-constant RATE-MAX u${RATE_MAX})`);
    expect(src).toContain(`(define-constant BATCH-MAX u${BATCH_MAX})`);
    expect(src).toContain(`(define-public (settle-packed (data (buff ${19 + 5 * BATCH_MAX})))`);
    expect(src).toContain('(asserts! (<= (var-get rate) max-rate) (err u107))'); // the current rate, at or below the signed maximum
    expect(src).toContain('(asserts! (and (>= plays u1) (<= plays BATCH-MAX)) (err u108))'); // the fixed limit is the only size rule: `batch` is not enforced
    expect(SETTLE_CONTRACT).toBeNull(); // nothing signs a settlement until a reviewed contract is deployed and named here
    expect(CONTRACT.endsWith('.' + SETTLE_NAME)).toBe(true);
  });
  it('refuses anything outside the contract\'s limits', () => {
    expect(() => validateSettlement({ ...five, plays: [] })).toThrow(/1 to 25 plays/);
    expect(() => validateSettlement({ ...five, plays: plays(26) })).toThrow(/1 to 25 plays/);
    expect(validateSettlement(of(25))).toHaveProperty('plays.length', 25);
    expect(() => validateSettlement({ ...five, maxRate: 49n })).toThrow(/50 to 10000/);
    expect(() => validateSettlement({ ...five, maxRate: 10_001n })).toThrow(/50 to 10000/);
    expect(() => validateSettlement({ ...five, maxRate: 300 as any })).toThrow(/50 to 10000/);
    expect(() => validateSettlement({ ...five, receipt: 'AB'.repeat(16) })).toThrow(/receipt/);
    expect(() => validateSettlement({ ...five, plays: [{ core: 3, song: 2 ** 32 }] })).toThrow(/song/);
    expect(() => validateSettlement({ ...five, plays: [{ core: 4, song: 1 }] })).toThrow(/core/);
    for (const source of [-1, 256, 1.5, undefined as any]) expect(() => validateSettlement({ ...five, source })).toThrow(/source/);
  });
  it('accepts a current rate at or below the signed maximum, and refuses one above it', () => {
    expect(validateSettlement(five, { rate: 300n, batch: 6 })).toBe(five);          // the rate that was signed for
    expect(validateSettlement(five, { rate: 200n, batch: 6 })).toBe(five);          // a cut since: the contract pays 200, so this still settles
    expect(() => validateSettlement(five, { rate: 301n, batch: 6 })).toThrow(/rate has gone up/);
    expect(() => validateSettlement(five, { rate: 500n, batch: 6 })).toThrow(/rate has gone up/);
  });
  it('does not hold a settlement to the batch setting, which the contract only publishes', () => {
    expect(validateSettlement(of(10), { rate: 300n, batch: 5 })).toHaveProperty('plays.length', 10); // built up before the setting was lowered
    expect(validateSettlement(of(25), { rate: 300n, batch: 6 })).toHaveProperty('plays.length', 25); // the house settles 25 whatever batch says
    expect(validateSettlement(of(1), { rate: 300n, batch: 6 })).toHaveProperty('plays.length', 1);
  });
});

describe('the one transaction a settlement may be', () => {
  const build = async (s: Settlement, fee = settlementFee(s.plays.length, DEFAULT_PLAY_FEE, CONTRACT)) => makeUnsignedContractCall(settleCallOptions(CONTRACT, ME, KEY, { ...s, fee, nonce: 7n }) as any);
  it('calls settle-packed with a ceiling on what can leave: never more than every play paid at the signed maximum', async () => {
    const tx = await build(five) as any;
    expect(tx.payload.functionName.content).toBe('settle-packed');
    expect(tx.payload.contractName.content).toBe('xtrata-radio-plays-v2-0');
    expect(tx.postConditionMode).toBe(PostConditionMode.Deny);
    expect(tx.postConditions.values).toHaveLength(1);
    expect(tx.postConditions.values[0].amount).toBe(1500n);
    expect(tx.auth.spendingCondition.fee).toBe(300n);
    expect(settlementMax(five)).toBe(1500n);
    expect(settlementMax(of(25, 10_000n))).toBe(250_000n);
    expect(deserializeTransaction(tx.serialize()).txid()).toBe(tx.txid());
  });
  it('is exactly the size the sums expect, at every size the contract takes', async () => {
    for (let n = 1; n <= BATCH_MAX; n++) expect((await build(of(n))).serialize().length, `${n} plays`).toBe(settlementBytes(n, CONTRACT));
    // The "Bytes" column of the table in PLAYS-V2-HOUSE-PLAYS-BRIEF.md, rows 1 to 10, then 25 and 50.
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => settlementBytes(n, CONTRACT))).toEqual([240, 245, 250, 255, 260, 265, 270, 275, 280, 285]);
    expect(settlementBytes(25, CONTRACT)).toBe(360);
    expect(settlementBytes(50, CONTRACT)).toBe(485);
    expect(settlementBytes(6)).toBe(265);                                   // with no contract named, the planned name is used
    expect(settlementBytes(5, 'ST2TWXJXAMKPR1ECZCMJHNC932QBF78NVWJMCQRCV.plays-v2-gmex')).toBe(250); // a shorter name is a smaller transaction
    // A larger amount or nonce does not change the size: both are fixed-width.
    expect((await makeUnsignedContractCall(settleCallOptions(CONTRACT, ME, KEY, { ...of(25, 10_000n), fee: 360n, nonce: 123_456_789n }) as any)).serialize().length).toBe(360);
  });
  it('goes out for the 0.0003 STX fee up to thirteen plays, and for its own size from fourteen', async () => {
    for (let n = 1; n <= 13; n++) expect(settlementFee(n, DEFAULT_PLAY_FEE, CONTRACT)).toBe(DEFAULT_PLAY_FEE);
    expect(settlementBytes(13, CONTRACT)).toBe(300);
    expect(settlementFee(14, DEFAULT_PLAY_FEE, CONTRACT)).toBe(305n);
    expect(settlementFee(25, DEFAULT_PLAY_FEE, CONTRACT)).toBe(360n);
    expect(settlementFee(25)).toBe(360n);
    expect(settlementFee(6, 265n)).toBe(265n);                              // the least the network takes for six plays
    expect(settlementFee(6, 200n)).toBe(265n);                              // and never under it, whatever is asked for
    expect(feeFloor(360)).toBe(360n);
    expect((await build(of(25)) as any).auth.spendingCondition.fee).toBe(360n);
  });
  it('refuses a fee under the transaction\'s own size', () => {
    const at = (n: number, fee: bigint) => () => settleCallOptions(CONTRACT, ME, KEY, { ...of(n), fee, nonce: 0n });
    expect(at(25, 300n)).toThrow(/least the network takes/);                // 25 plays are 360 bytes: the 300 default is not enough
    expect(at(25, 359n)).toThrow(/least the network takes/);
    expect(at(25, 360n)).not.toThrow();
    expect(at(14, 300n)).toThrow(/least the network takes/);
    expect(at(13, 300n)).not.toThrow();
    expect(at(6, 264n)).toThrow(/least the network takes/);
    expect(at(6, 265n)).not.toThrow();
  });
  it('needs a contract, a real nonce and a fee', () => {
    expect(() => settleCallOptions('', ME, KEY, { ...five, fee: 300n, nonce: 0n })).toThrow(/No settlement contract/);
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...five, fee: 300n, nonce: -1n })).toThrow(/nonce/);
    expect(() => settleCallOptions(CONTRACT, ME, KEY, { ...five, fee: -1n, nonce: 0n })).toThrow(/fee/);
  });
});

describe('what plays cost when they are settled together', () => {
  const V1 = { rate: 50n, batch: 1 }, LIVE = { rate: 300n, batch: 6 }; // LIVE is the decided first live setting
  it('at the starting settings it is exactly version 1', () => {
    expect(settlementCost(1, V1)).toBe(costPerPlay(DEFAULT_PLAY_FEE));
    for (const b of [0n, RESERVE, 3_349n, 3_350n, 20_500n, 353_000n, 1_000_000n]) expect(playsCoveredAt(b, V1)).toBe(playsCovered(b));
    expect(amountForPlaysAt(50, V1)).toBe(copyAmountForPlays(50, false));
    expect(holderShare(V1)).toBeCloseTo(0.1428, 3);
  });
  it('six plays at 300, five at 290 or ten at 320 cost a listener what a play costs now, and most of it reaches the artist', () => {
    for (const s of [LIVE, { rate: 290n, batch: 5 }, { rate: 320n, batch: 10 }]) expect(settlementCost(s.batch, s)).toBe(BigInt(s.batch) * 350n);
    expect(holderShare(LIVE)).toBeCloseTo(0.8571, 3);
    expect(holderShare({ rate: 290n, batch: 5 })).toBeCloseTo(0.8286, 3);
    expect(holderShare({ rate: 320n, batch: 10 })).toBeCloseTo(0.9143, 3);
    // A player funded today keeps every play when its plays divide into whole settlements...
    for (const s of [{ rate: 290n, batch: 5 }, { rate: 320n, batch: 10 }]) for (const p of [50, 100, 250, 500, 1000]) expect(playsCoveredAt(copyAmountForPlays(p, false), s)).toBe(p);
    for (const p of [48, 54, 300, 996]) expect(playsCoveredAt(copyAmountForPlays(p, false), LIVE)).toBe(p);
    // ...and is one play short when they do not: the last, smaller settlement still pays a whole network fee.
    for (const p of [50, 100, 250, 500, 1000]) expect(playsCoveredAt(copyAmountForPlays(p, false), LIVE)).toBe(p - 1);
  });
  it('dearer settings shrink what a funded player holds, and the sums say by how much', () => {
    const classic = copyAmountForPlays(50, false);
    expect(playsCoveredAt(classic, { rate: 300n, batch: 5 })).toBe(48);
    expect(playsCoveredAt(classic, { rate: 500n, batch: 10 })).toBe(32);
    expect(playsCoveredAt(copyAmountForPlays(1000, false), { rate: 500n, batch: 10 })).toBe(660);
    expect(playsCoveredAt(copyAmountForPlays(1000, false), { rate: 10_000n, batch: 25 })).toBe(34);
  });
  it('counts a last, smaller settlement with its own network fee, and never promises a play it cannot pay for', () => {
    expect(playsCoveredAt(RESERVE + 2100n, LIVE)).toBe(6);
    expect(playsCoveredAt(RESERVE + 2100n + 300n, LIVE)).toBe(6);        // a fee and nothing to pay a holder with
    expect(playsCoveredAt(RESERVE + 2100n + 599n, LIVE)).toBe(6);
    expect(playsCoveredAt(RESERVE + 2100n + 600n, LIVE)).toBe(7);
    expect(playsCoveredAt(RESERVE + 599n, LIVE)).toBe(0);
    for (const s of [LIVE, { rate: 300n, batch: 5 }, { rate: 335n, batch: 25 }]) for (let p = 1; p <= 60; p++) {
      expect(playsCoveredAt(amountForPlaysAt(p, s), s)).toBe(p);
      expect(playsCoveredAt(amountForPlaysAt(p, s) - 1n, s)).toBe(p - 1);
    }
  });
  it('charges a settlement of fourteen plays or more its own size, not the 300 default', () => {
    const HOUSE = { rate: 300n, batch: 25 };                             // the house settles 25 at a time
    expect(settlementCost(25, HOUSE)).toBe(25n * 300n + 360n);
    expect(settlementCost(13, HOUSE)).toBe(13n * 300n + 300n);
    expect(settlementCost(14, HOUSE)).toBe(14n * 300n + 305n);
    expect(amountForPlaysAt(25, HOUSE)).toBe(RESERVE + 7_860n);
    expect(amountForPlaysAt(50, HOUSE)).toBe(RESERVE + 2n * 7_860n);
    expect(amountForPlaysAt(39, HOUSE)).toBe(RESERVE + 7_860n + 14n * 300n + 305n);
    expect(holderShare(HOUSE)).toBeCloseTo(0.9541, 3);
    // 25 plays at 335 and the 360 fee come to 349.4 a play: the 25 row of the brief's table.
    expect(settlementCost(25, { rate: 335n, batch: 25 })).toBe(8_735n);
  });
});

describe('when the fee is not enough', () => {
  const MIN = 60_000, WAIT = SETTLE_RAISE_AFTER_MS;
  it('starts where a settlement goes out today, doubles, and stops at the most the wallet box signs for a play', () => {
    expect(SETTLE_FEE_MAX).toBe(MAX_PLAY_FEE);
    expect(SETTLE_FEE_MAX).toBe(1_000n);
    expect(WAIT).toBe(10 * MIN);
    expect(settlementFeeLadder(1, DEFAULT_PLAY_FEE, CONTRACT)).toEqual([300n, 600n, 1_000n]);
    expect(settlementFeeLadder(6, DEFAULT_PLAY_FEE, CONTRACT)).toEqual([300n, 600n, 1_000n]);
    expect(settlementFeeLadder(13, DEFAULT_PLAY_FEE, CONTRACT)).toEqual([300n, 600n, 1_000n]);
    expect(settlementFeeLadder(14, DEFAULT_PLAY_FEE, CONTRACT)).toEqual([305n, 610n, 1_000n]);
    expect(settlementFeeLadder(25, DEFAULT_PLAY_FEE, CONTRACT)).toEqual([360n, 720n, 1_000n]);
    expect(settlementFeeLadder(6)).toEqual([300n, 600n, 1_000n]);          // with no contract named, the planned name is used
    expect(settlementFeeLadder(6, 265n)).toEqual([265n, 530n, 1_000n]);   // started at the least the network takes for six plays
    // At every size: each step is more than the last (replacing needs strictly more), none is under the size or over the ceiling.
    for (let n = 1; n <= BATCH_MAX; n++) {
      const rungs = settlementFeeLadder(n, DEFAULT_PLAY_FEE, CONTRACT);
      expect(rungs.length).toBeGreaterThan(1);
      rungs.forEach((fee, i) => {
        expect(fee).toBeGreaterThanOrEqual(feeFloor(settlementBytes(n, CONTRACT)));
        expect(fee).toBeLessThanOrEqual(SETTLE_FEE_MAX);
        if (i) expect(fee).toBeGreaterThan(rungs[i - 1]);
      });
      expect(rungs.at(-1)).toBe(SETTLE_FEE_MAX);
    }
  });
  it('after a refusal, offers what the node asked for at once, or double when it did not say', () => {
    expect(feeAfterRefusal(25, 300n, 360n, CONTRACT)).toBe(360n);         // 25 plays sent at 300: the node asks for the size
    expect(feeAfterRefusal(6, 264n, 265n, CONTRACT)).toBe(265n);
    expect(feeAfterRefusal(6, 300n, 450n, CONTRACT)).toBe(450n);          // whatever it asks for, as it stands
    expect(feeAfterRefusal(6, 300n, 1_000n, CONTRACT)).toBe(1_000n);      // up to the ceiling itself
    expect(feeAfterRefusal(6, 300n, undefined, CONTRACT)).toBe(600n);     // no figure given: double
    expect(feeAfterRefusal(6, 600n, undefined, CONTRACT)).toBe(1_000n);   // double would pass the ceiling: the ceiling, once
    expect(feeAfterRefusal(6, 300n, 300n, CONTRACT)).toBe(600n);          // a figure at or under what was refused says nothing: double
    expect(feeAfterRefusal(6, 300n, 100n, CONTRACT)).toBe(600n);
    expect(feeAfterRefusal(25, 100n, undefined, CONTRACT)).toBe(360n);    // never under the transaction's own size
    expect(feeAfterRefusal(25, 0n, undefined, CONTRACT)).toBe(360n);
    expect(feeAfterRefusal(25, 300n, 320n, CONTRACT)).toBe(360n);
    expect(feeAfterRefusal(25, 300n)).toBe(600n);
  });
  it('after a refusal at the ceiling, or a node that wants more than the ceiling, offers nothing more', () => {
    expect(feeAfterRefusal(6, 1_000n, undefined, CONTRACT)).toBeNull();
    expect(feeAfterRefusal(6, 300n, 1_001n, CONTRACT)).toBeNull();
    expect(feeAfterRefusal(6, 1_000n, 5_000n, CONTRACT)).toBeNull();
    expect(feeAfterRefusal(25, 720n, 50_000n, CONTRACT)).toBeNull();
  });
  it('leaves a sent settlement alone for ten minutes, then replaces it at double, and at the ceiling just waits', () => {
    expect(feeAfterWaiting(300n, 0)).toBeNull();
    expect(feeAfterWaiting(300n, 9 * MIN + 59_999)).toBeNull();          // not yet
    expect(feeAfterWaiting(300n, 10 * MIN)).toBe(600n);
    expect(feeAfterWaiting(300n, 45 * MIN)).toBe(600n);                   // one step at a time, however long it has been
    expect(feeAfterWaiting(600n, 10 * MIN)).toBe(1_000n);
    expect(feeAfterWaiting(360n, 10 * MIN)).toBe(720n);
    expect(feeAfterWaiting(720n, 10 * MIN)).toBe(1_000n);
    expect(feeAfterWaiting(999n, 10 * MIN)).toBe(1_000n);
    expect(feeAfterWaiting(1_000n, 10 * MIN)).toBeNull();                 // at the ceiling it waits: the plays stay owed
    expect(feeAfterWaiting(1_000n, 24 * 60 * MIN)).toBeNull();
    expect(feeAfterWaiting(0n, 10 * MIN)).toBeNull();                     // never "replaces" with the same fee
  });
  it('a raise is the same settlement again: the same plays, receipt and nonce, and only the fee differs', async () => {
    const at = async (fee: bigint) => await makeUnsignedContractCall(settleCallOptions(CONTRACT, ME, KEY, { ...of(6), fee, nonce: 7n }) as any) as any;
    const [first, second, third] = await Promise.all(settlementFeeLadder(6, DEFAULT_PLAY_FEE, CONTRACT).map(at));
    for (const tx of [second, third]) {
      expect(tx.auth.spendingCondition.nonce).toBe(first.auth.spendingCondition.nonce);   // the same place in the wallet's queue: only one can ever be mined
      expect(tx.payload.functionArgs).toEqual(first.payload.functionArgs);                 // the same plays and the same receipt: it could never be paid twice
      expect(tx.postConditions.values[0].amount).toBe(first.postConditions.values[0].amount); // no more may leave for the plays than before
      expect(tx.serialize().length).toBe(first.serialize().length);                         // a fee is fixed-width: the size, and so the floor, does not move
      expect(tx.txid()).not.toBe(first.txid());
    }
    expect([first, second, third].map((tx) => tx.auth.spendingCondition.fee)).toEqual([300n, 600n, 1_000n]);
  });
  it('no settlement can be built with a fee over the ceiling', () => {
    const at = (n: number, fee: bigint) => () => settleCallOptions(CONTRACT, ME, KEY, { ...of(n), fee, nonce: 0n });
    expect(at(6, 1_000n)).not.toThrow();
    expect(at(6, 1_001n)).toThrow(/over the most a settlement may pay/);
    expect(at(25, 1_000_000n)).toThrow(/over the most a settlement may pay/);  // a whole STX of fee by mistake
  });
  it('a raise only goes out if the wallet can still pay every play, the new fee, and keep its reserve', () => {
    const six = of(6);                                                     // six plays signed for up to 300 each: 1,800
    expect(affordsSettlement(RESERVE + 1_800n + 300n, six, 300n)).toBe(true);
    expect(affordsSettlement(RESERVE + 1_800n + 299n, six, 300n)).toBe(false);
    expect(affordsSettlement(RESERVE + 1_800n + 300n, six, 600n)).toBe(false);  // enough for the first fee, not for the raise: it must wait instead
    expect(affordsSettlement(RESERVE + 1_800n + 600n, six, 600n)).toBe(true);
    expect(affordsSettlement(RESERVE + 1_800n + 1_000n, six, 1_000n)).toBe(true);
    expect(affordsSettlement(1_800n + 1_000n, six, 300n)).toBe(false);     // the reserve is not spent on plays or fees
    // It goes by the signed maximum, not today's rate: that is the most the settlement could take.
    expect(affordsSettlement(RESERVE + 6n * 500n + 300n, of(6, 500n), 300n)).toBe(true);
    expect(affordsSettlement(RESERVE + 6n * 500n + 299n, of(6, 500n), 300n)).toBe(false);
    // A player funded for its plays can always make the first send of each settlement.
    const LIVE = { rate: 300n, batch: 6 };
    expect(affordsSettlement(amountForPlaysAt(6, LIVE), six, settlementFee(6))).toBe(true);
  });
});
