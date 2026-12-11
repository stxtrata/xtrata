/**
 * Paid plays, version 2: the shapes and sums for settling several plays in one transaction
 * (contracts/drafts/xtrata-radio-plays-v2.0.clar, docs/music/PLAYS-V2-DRAFT.md).
 *
 * DRAFT. Nothing imports this yet: the wallet box and the radio page still pay one play at a time through version 1
 * (tx.ts). It is here so the next steps (the box signing a settlement, the page keeping a list of owed plays, the house
 * wallet settling its own) build on something already tested against the contract's own format.
 *
 * A settlement is ONE contract call, `settle-packed`, whose single argument is
 *   max rate (2 bytes, big-endian) + source (1 byte) + receipt (16 bytes)
 *   + for each play: core (1 byte) + song id (4 bytes, big-endian).
 * So 24 bytes for one play and 144 for the contract's limit of 25.
 *
 * The network refuses a transaction whose fee is under one microSTX a byte. Up to 13 plays the whole transaction is
 * 300 bytes or less, so it goes out for the 0.0003 STX fee one play pays today; 25 plays are 360 bytes and need 360.
 */
import { AnchorMode, Cl, FungibleConditionCode, makeStandardSTXPostCondition, PostConditionMode } from '@stacks/transactions';
import { StacksMainnet, type StacksNetwork } from '@stacks/network';
import { DEFAULT_PLAY_FEE, RESERVE } from './policy';

/** Where version 2 lives on mainnet. Not deployed: nothing may sign a settlement until this names a contract. */
export const SETTLE_CONTRACT: string | null = null;
/** The name it is planned to have. Only the sums below use it, for the size (and so the fee floor) of a settlement. */
export const SETTLE_CONTRACT_NAME = 'xtrata-radio-plays-v2-0';
/** The contract's own fixed limits (RATE-MIN, RATE-MAX, BATCH-MAX): the owner's settings can never leave them. */
export const RATE_MIN = 50n;
export const RATE_MAX = 10_000n;
export const BATCH_MAX = 25;
/** Packed data before the first play: max rate (2) + source (1) + receipt (16). The contract's HEAD. */
export const HEAD_BYTES = 19;
export const PLAY_BYTES = 5;
/** The network's floor: a transaction must pay at least one microSTX for each of its bytes. */
export const FEE_PER_BYTE = 1n;

/**
 * Who is paying, as the payer declares it: one byte in the packed data, carried in every event the contract prints.
 * It is a label and NOT proof (anyone can send any value): whatever must leave house plays out goes by the house
 * wallet's address. Values above 2 are reserved and are not built here.
 */
export const SOURCE = { listener: 0, house: 1, artist: 2 } as const;
export type Source = (typeof SOURCE)[keyof typeof SOURCE];
const SOURCES: readonly number[] = Object.values(SOURCE);

export interface OwedPlay { core: number; song: number }
export interface Settlement {
  plays: OwedPlay[];
  /** 16-byte receipt as 32 lowercase hex characters; one per settlement, never reused. */
  receipt: string;
  /**
   * The most the payer agrees to pay for a play, in microSTX. The contract pays its CURRENT rate when that is at or
   * below this, so a rate cut still settles (for less) and a rise above it pays nothing until the payer agrees again.
   */
  maxRate: bigint;
  source: Source;
}
export interface SettleRequest extends Settlement { fee: bigint; nonce: bigint }
/**
 * The contract's two settings as the page reads them from `get-config`. `batch` is how many plays a player builds up
 * before it settles. The contract publishes it and does not enforce it: a settlement may hold fewer or more, up to 25.
 */
export interface PlaySettings { rate: bigint; batch: number }

export function validateSettlement<T extends Settlement>(s: T, settings?: PlaySettings): T {
  if (!s || !Array.isArray(s.plays) || s.plays.length < 1 || s.plays.length > BATCH_MAX) throw new Error(`A settlement holds 1 to ${BATCH_MAX} plays.`);
  for (const p of s.plays) {
    if (![1, 2, 3].includes(p?.core)) throw new Error('Unsupported core contract.');
    if (!Number.isSafeInteger(p.song) || p.song < 0 || p.song > 0xffffffff) throw new Error('Invalid song id.');
  }
  if (typeof s.receipt !== 'string' || !/^[0-9a-f]{32}$/.test(s.receipt)) throw new Error('Invalid settlement receipt.');
  if (typeof s.maxRate !== 'bigint' || s.maxRate < RATE_MIN || s.maxRate > RATE_MAX) throw new Error(`The most to pay for a play must be ${RATE_MIN} to ${RATE_MAX} microSTX.`);
  if (!SOURCES.includes(s.source)) throw new Error('Unknown settlement source.');
  if (settings && settings.rate > s.maxRate) throw new Error('The rate has gone up past what was agreed. Check the new rate before paying.');
  return s;
}

const bytes = (hex: string) => Uint8Array.from(hex.match(/../g)!, (b) => parseInt(b, 16));
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');

/** Bytes of the packed data for this many plays. */
export const packedBytes = (plays: number) => HEAD_BYTES + PLAY_BYTES * plays;

/** The contract call's one argument. */
export function packSettlement(s: Settlement): Uint8Array {
  validateSettlement(s);
  const out = new Uint8Array(packedBytes(s.plays.length));
  const view = new DataView(out.buffer);
  view.setUint16(0, Number(s.maxRate));
  out[2] = s.source;
  out.set(bytes(s.receipt), 3);
  s.plays.forEach((p, i) => { const at = HEAD_BYTES + PLAY_BYTES * i; out[at] = p.core; view.setUint32(at + 1, p.song); });
  return out;
}

/** The reverse, for checking what a transaction would settle before it is signed. Throws on anything the contract would refuse as malformed. */
export function unpackSettlement(data: Uint8Array): Settlement {
  if (data.length < packedBytes(1) || (data.length - HEAD_BYTES) % PLAY_BYTES !== 0 || data.length > packedBytes(BATCH_MAX)) throw new Error('Malformed settlement.');
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const plays: OwedPlay[] = [];
  for (let at = HEAD_BYTES; at < data.length; at += PLAY_BYTES) plays.push({ core: data[at], song: view.getUint32(at + 1) });
  return validateSettlement({ plays, receipt: hex(data.subarray(3, HEAD_BYTES)), maxRate: BigInt(view.getUint16(0)), source: data[2] as Source });
}

/**
 * The most a settlement can move: every play paid at the signed maximum. It moves less when the current rate is
 * lower, or when the contract skips a play (the song went into a contract with no payout address, say).
 */
export const settlementMax = (s: Settlement) => BigInt(s.plays.length) * s.maxRate;

// ---- size and network fee ----

/** The smallest fee the network will relay for a transaction of this many bytes. */
export const feeFloor = (txBytes: number) => BigInt(txBytes) * FEE_PER_BYTE;

/**
 * A settlement transaction before the contract's name and the packed data: one signer, Deny mode, one STX
 * post-condition, and the call to `settle-packed`. Checked against real transactions in the tests.
 */
const TX_FIXED_BYTES = 193;
/** The whole transaction's size for this many plays. 240 for one play, 265 for six, 360 for 25 at the planned name. */
export const settlementBytes = (plays: number, contractName = SETTLE_CONTRACT_NAME) => TX_FIXED_BYTES + contractName.length + packedBytes(plays);
/** The fee a settlement of this many plays goes out at: the player's usual fee, or the transaction's size where that is larger. */
export function settlementFee(plays: number, fee = DEFAULT_PLAY_FEE, contractName = SETTLE_CONTRACT_NAME): bigint {
  const floor = feeFloor(settlementBytes(plays, contractName));
  return fee > floor ? fee : floor;
}

/**
 * The one transaction shape for a settlement. Deny mode with a ceiling, not an exact amount: the contract pays the
 * current rate (never above the signed maximum) and skips a play it cannot pay, so the payer may be charged less than
 * the ceiling, never more. The fee must cover the transaction's size, or the network will not relay it.
 */
export function settleCallOptions(contract: string, address: string, publicKey: string, r: SettleRequest, network: StacksNetwork = new StacksMainnet()) {
  validateSettlement(r);
  if (typeof r.nonce !== 'bigint' || r.nonce < 0n) throw new Error('Invalid nonce.');
  if (typeof r.fee !== 'bigint' || r.fee < 0n) throw new Error('Invalid fee.');
  const [contractAddress, contractName] = contract.split('.');
  if (!contractAddress || !contractName) throw new Error('No settlement contract.');
  const size = settlementBytes(r.plays.length, contractName);
  if (r.fee < feeFloor(size)) throw new Error(`The fee is below the network's floor for a settlement this size (${size} bytes).`);
  return {
    contractAddress, contractName, functionName: 'settle-packed',
    functionArgs: [Cl.buffer(packSettlement(r))],
    publicKey, fee: r.fee, nonce: r.nonce, network, anchorMode: AnchorMode.Any,
    postConditionMode: PostConditionMode.Deny,
    postConditions: [makeStandardSTXPostCondition(address, FungibleConditionCode.LessEqual, settlementMax(r))]
  };
}

// ---- sums: what plays cost once they are settled together ----
// Each takes the network fee of one settlement. Left out, it is the fee a full settlement (`batch` plays) needs.

/** Everything one settlement of `plays` plays costs the payer: the payees' money and one network fee. */
export const settlementCost = (plays: number, settings: PlaySettings, fee = settlementFee(plays)) => BigInt(plays) * settings.rate + fee;

/**
 * Whole plays a balance covers after keeping the return reserve, when plays are settled `batch` at a time. The last
 * settlement may be smaller and still pays a network fee: it is counted at a full settlement's fee, which is never
 * less than it needs.
 */
export function playsCoveredAt(balance: bigint, settings: PlaySettings, fee = settlementFee(settings.batch)): number {
  if (balance <= RESERVE || settings.batch < 1) return 0;
  const spend = balance - RESERVE, full = settlementCost(settings.batch, settings, fee);
  const whole = spend / full, rest = spend - whole * full;
  const extra = rest > fee ? (rest - fee) / settings.rate : 0n;
  return Number(whole) * settings.batch + Number(extra);
}

/** What a player must hold to play `plays` songs at these settings (the reverse of playsCoveredAt), reserve included. */
export function amountForPlaysAt(plays: number, settings: PlaySettings, fee = settlementFee(settings.batch)): bigint {
  const settlements = Math.ceil(plays / settings.batch);
  return RESERVE + BigInt(plays) * settings.rate + BigInt(settlements) * fee;
}

/** Of what a payer spends on full settlements, the share that reaches the payees (0 to 1). */
export const holderShare = (settings: PlaySettings, fee = settlementFee(settings.batch)) =>
  Number(BigInt(settings.batch) * settings.rate * 10_000n / settlementCost(settings.batch, settings, fee)) / 10_000;
