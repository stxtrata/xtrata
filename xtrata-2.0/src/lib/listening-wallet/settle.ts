/**
 * Paid plays, version 2: the shapes and sums for settling several plays in one transaction
 * (contracts/drafts/xtrata-radio-plays-v2.0.clar, docs/music/PLAYS-V2-DRAFT.md).
 *
 * DRAFT. Nothing imports this yet: the wallet box and the radio page still pay one play at a time through version 1
 * (tx.ts). It is here so the next step (the box signing a settlement, the page keeping a list of owed plays) builds on
 * something already tested against the contract's own format.
 *
 * A settlement is ONE contract call, `settle-packed`, whose single argument is
 *   max rate (2 bytes, big-endian) + source (1 byte) + receipt (16 bytes)
 *   + for each play: core (1 byte) + song id (4 bytes, big-endian).
 * One play is 24 bytes and twenty-five, the most the contract takes, are 144. The network refuses a transaction whose
 * fee is under one microSTX a byte. Up to thirteen plays the whole transaction is 300 bytes or less, so it goes out
 * for the 0.0003 STX fee one play pays today; from fourteen up its own size is the least it can pay (360 for 25).
 */
import { AnchorMode, Cl, FungibleConditionCode, makeStandardSTXPostCondition, PostConditionMode } from '@stacks/transactions';
import { StacksMainnet, type StacksNetwork } from '@stacks/network';
import { DEFAULT_PLAY_FEE, RESERVE } from './policy';

/** Where version 2 lives on mainnet. Not deployed: nothing may sign a settlement until this names a contract. */
export const SETTLE_CONTRACT: string | null = null;
/** The name version 2 is planned to have. Used only to work out a transaction's size while no contract is named. */
export const SETTLE_NAME = 'xtrata-radio-plays-v2-0';
/** The contract's own fixed limits (RATE-MIN, RATE-MAX, BATCH-MAX): the owner's settings can never leave them. */
export const RATE_MIN = 50n;
export const RATE_MAX = 10_000n;
export const BATCH_MAX = 25;
/** The network's floor: a transaction must pay at least one microSTX for each of its bytes. */
export const FEE_PER_BYTE = 1n;
/** Who is paying, as the payer declares it. A label carried in every event, not proof; other values are reserved. */
export const SOURCE = { listener: 0, house: 1, sponsored: 2 } as const;

export interface OwedPlay { core: number; song: number }
export interface Settlement {
  plays: OwedPlay[];
  /** 16-byte receipt as 32 lowercase hex characters; one per settlement, never reused. */
  receipt: string;
  /**
   * The most microSTX per play the payer signs for. The contract pays its current rate when that is at or below this
   * (so a rate cut never fails a settlement) and nothing at all when it is above.
   */
  maxRate: bigint;
  /** One byte, see SOURCE. */
  source: number;
}
export interface SettleRequest extends Settlement { fee: bigint; nonce: bigint }
/**
 * The contract's two settings as the page reads them from `get-config`. `batch` is how many plays a player builds up
 * before it settles. The contract publishes it and does not enforce it: any settlement of 1 to BATCH_MAX plays is good.
 */
export interface PlaySettings { rate: bigint; batch: number }

export function validateSettlement<T extends Settlement>(s: T, settings?: PlaySettings): T {
  if (!s || !Array.isArray(s.plays) || s.plays.length < 1 || s.plays.length > BATCH_MAX) throw new Error(`A settlement holds 1 to ${BATCH_MAX} plays.`);
  for (const p of s.plays) {
    if (![1, 2, 3].includes(p?.core)) throw new Error('Unsupported core contract.');
    if (!Number.isSafeInteger(p.song) || p.song < 0 || p.song > 0xffffffff) throw new Error('Invalid song id.');
  }
  if (typeof s.receipt !== 'string' || !/^[0-9a-f]{32}$/.test(s.receipt)) throw new Error('Invalid settlement receipt.');
  if (typeof s.maxRate !== 'bigint' || s.maxRate < RATE_MIN || s.maxRate > RATE_MAX) throw new Error(`The most to pay must be ${RATE_MIN} to ${RATE_MAX} microSTX a play.`);
  if (!Number.isInteger(s.source) || s.source < 0 || s.source > 255) throw new Error('Invalid settlement source.');
  // The current rate may be anything at or below what was signed for. Above it the contract pays nothing (u107).
  if (settings && settings.rate > s.maxRate) throw new Error('The rate has gone up. Check the new rate before paying.');
  return s;
}

const bytes = (hex: string) => Uint8Array.from(hex.match(/../g)!, (b) => parseInt(b, 16));
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
/** Bytes before the first play: max rate (2) + source (1) + receipt (16). */
const HEADER = 19;

/** The contract call's one argument. */
export function packSettlement(s: Settlement): Uint8Array {
  validateSettlement(s);
  const out = new Uint8Array(HEADER + 5 * s.plays.length);
  const view = new DataView(out.buffer);
  view.setUint16(0, Number(s.maxRate));
  out[2] = s.source;
  out.set(bytes(s.receipt), 3);
  s.plays.forEach((p, i) => { out[HEADER + 5 * i] = p.core; view.setUint32(HEADER + 1 + 5 * i, p.song); });
  return out;
}

/** The reverse, for checking what a transaction would settle before it is signed. Throws on anything the contract would refuse as malformed. */
export function unpackSettlement(data: Uint8Array): Settlement {
  if (data.length < HEADER + 5 || (data.length - HEADER) % 5 !== 0 || data.length > HEADER + 5 * BATCH_MAX) throw new Error('Malformed settlement.');
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const plays: OwedPlay[] = [];
  for (let at = HEADER; at < data.length; at += 5) plays.push({ core: data[at], song: view.getUint32(at + 1) });
  return validateSettlement({ plays, receipt: hex(data.subarray(3, HEADER)), maxRate: BigInt(view.getUint16(0)), source: data[2] });
}

/** The most a settlement can move: every play paid at the signed maximum. A lower current rate, or a play the contract skips, moves less. */
export const settlementMax = (s: Settlement) => BigInt(s.plays.length) * s.maxRate;

// ---- size and fee ----

/**
 * Bytes of the one transaction a settlement is (one signature, one STX post-condition): 212 that never change, the
 * contract's name, and 5 a play. For `xtrata-radio-plays-v2-0` that is 240 for one play, 265 for six, 285 for ten and
 * 360 for twenty-five. The tests build the real transaction at every size and hold this to the byte.
 */
export function settlementBytes(plays: number, contract: string = SETTLE_CONTRACT ?? `.${SETTLE_NAME}`): number {
  return 212 + (contract.split('.')[1] ?? '').length + 5 * plays;
}

/** The smallest fee the network will relay for a transaction of this many bytes. */
export const feeFloor = (txBytes: number) => BigInt(txBytes) * FEE_PER_BYTE;

/** The fee a settlement of this many plays goes out at: the usual fee, or its own size where that is larger. */
export function settlementFee(plays: number, fee = DEFAULT_PLAY_FEE, contract?: string): bigint {
  const floor = feeFloor(settlementBytes(plays, contract));
  return fee > floor ? fee : floor;
}

/**
 * The one transaction shape for a settlement. Deny mode with a ceiling, not an exact amount: the contract pays its
 * current rate, which may be under the signed maximum, and skips a play it cannot pay, so the payer may be charged less
 * than plays x maximum, never more. The fee must cover the transaction's own size or the network will not take it.
 */
export function settleCallOptions(contract: string, address: string, publicKey: string, r: SettleRequest, network: StacksNetwork = new StacksMainnet()) {
  validateSettlement(r);
  if (typeof r.nonce !== 'bigint' || r.nonce < 0n) throw new Error('Invalid nonce.');
  if (typeof r.fee !== 'bigint' || r.fee < 0n) throw new Error('Invalid fee.');
  const [contractAddress, contractName] = contract.split('.');
  if (!contractAddress || !contractName) throw new Error('No settlement contract.');
  if (r.fee < feeFloor(settlementBytes(r.plays.length, contract))) throw new Error('The fee is under the least the network takes for a settlement this size.');
  return {
    contractAddress, contractName, functionName: 'settle-packed',
    functionArgs: [Cl.buffer(packSettlement(r))],
    publicKey, fee: r.fee, nonce: r.nonce, network, anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Deny,
    postConditions: [makeStandardSTXPostCondition(address, FungibleConditionCode.LessEqual, settlementMax(r))]
  };
}

// ---- sums: what plays cost once they are settled together ----

/** Everything one settlement of `plays` plays costs the listener: the holders' payments and one network fee. */
export const settlementCost = (plays: number, settings: PlaySettings, fee = DEFAULT_PLAY_FEE) => BigInt(plays) * settings.rate + settlementFee(plays, fee);

/**
 * Whole plays a balance covers after keeping the return reserve, when plays are settled `batch` at a time (the last
 * settlement may be smaller, and still pays a whole network fee).
 */
export function playsCoveredAt(balance: bigint, settings: PlaySettings, fee = DEFAULT_PLAY_FEE): number {
  if (balance <= RESERVE || settings.batch < 1) return 0;
  const spend = balance - RESERVE, full = settlementCost(settings.batch, settings, fee);
  const whole = spend / full, rest = spend - whole * full;
  let extra = settings.batch - 1;
  while (extra > 0 && settlementCost(extra, settings, fee) > rest) extra--;
  return Number(whole) * settings.batch + extra;
}

/** What a player must hold to play `plays` songs at these settings (the reverse of playsCoveredAt), reserve included. */
export function amountForPlaysAt(plays: number, settings: PlaySettings, fee = DEFAULT_PLAY_FEE): bigint {
  const whole = Math.floor(plays / settings.batch), rest = plays % settings.batch;
  return RESERVE + BigInt(whole) * settlementCost(settings.batch, settings, fee) + (rest ? settlementCost(rest, settings, fee) : 0n);
}

/** Of what a listener spends on full settlements, the share that reaches the holders (0 to 1). */
export const holderShare = (settings: PlaySettings, fee = DEFAULT_PLAY_FEE) =>
  Number(BigInt(settings.batch) * settings.rate * 10_000n / settlementCost(settings.batch, settings, fee)) / 10_000;
