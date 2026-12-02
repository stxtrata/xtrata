/**
 * Chain access for the agent wallet. Kept apart from the request handlers so the
 * handlers stay readable and these can be stubbed in tests.
 *
 * Every read here returns {value, ok} rather than a bare value. A read that
 * FAILED and a read that returned "nothing" are different answers, and this repo
 * has already shipped bugs from collapsing them (see CLAUDE.md, "A recurring bug
 * class worth knowing"). For a wallet the consequence is worse than a bad render:
 * a throttled fee quote read as "fee is zero" would spend real STX against a
 * post-condition cap of nothing, and a throttled existence check read as
 * "dependency missing" would refuse work that was perfectly valid.
 */
import {
  bufferCV,
  callReadOnlyFunction,
  cvToJSON,
  cvToValue,
  hexToCV,
  uintCV,
  type ClarityValue
} from '@stacks/transactions';
import {
  parseGetIdByHash,
  parseIsPaused,
  parseQuoteSingleTxFee
} from '../../src/lib/protocol/parsers';
import { StacksMainnet } from '@stacks/network';
import type { Env } from '../lib/db';
import {
  applyHiroApiKey,
  getHiroApiKeys,
  shouldRetryWithNextHiroKey
} from '../lib/hiro-keys';
import { AGENT_CORE_CONTRACT } from '../lib/agent-wallet';

export type Checked<T> = { ok: true; value: T } | { ok: false; error: string };

const [CORE_ADDRESS, CORE_NAME] = AGENT_CORE_CONTRACT.split('.');

export const apiBase = (env: Env) =>
  String(env.AGENT_STACKS_API ?? 'https://api.mainnet.hiro.so').replace(/\/+$/, '');

/**
 * Hiro requests, authenticated and key-rotating.
 *
 * HIRO_API_KEY in this deployment is a LIST, split on commas or whitespace by
 * getHiroApiKeys, not a single key. Passing it straight into one x-api-key
 * header produced "Invalid header value." and every account lookup failed, which
 * also took out the nonce read that signing depends on. Use the shared module:
 * it knows the env shape, sets both header spellings Hiro accepts, and tells us
 * which statuses mean "this key is spent, try the next one" rather than "the
 * request was wrong".
 *
 * With no keys configured this still makes one unauthenticated request, which is
 * how a local or preview environment without the secret keeps working.
 */
const keyedFetch = (env: Env) => {
  const keys = getHiroApiKeys(env as Record<string, unknown>);
  const candidates: Array<string | null> = keys.length > 0 ? keys : [null];
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    let last: Response | null = null;
    for (let index = 0; index < candidates.length; index += 1) {
      const headers = new Headers(init?.headers ?? {});
      applyHiroApiKey(headers, candidates[index]);
      const response = await fetch(input as RequestInfo, { ...init, headers });
      last = response;
      // Rotate only while another key is left. The last response is returned as
      // it stands, so the caller sees the real status rather than a synthetic one.
      if (index < candidates.length - 1 && shouldRetryWithNextHiroKey(response.status)) {
        continue;
      }
      return response;
    }
    return last as Response;
  };
};

/**
 * The network the read-only calls go through. fetchFn carries the same key
 * rotation, so quote-single-tx-fee and inscription-exists are authenticated too;
 * unauthenticated they are the first thing Hiro throttles, and a throttled fee
 * quote stops a mint that was perfectly valid.
 */
export const network = (env: Env) =>
  new StacksMainnet({ url: apiBase(env), fetchFn: keyedFetch(env) });

/**
 * Returns the ClarityValue itself rather than a JSON projection of it, because
 * the repo's own parsers in src/lib/protocol/parsers.ts take ClarityValues and
 * they are the only correct readers of these shapes.
 *
 * Hand-decoding cost an afternoon once already: quote-single-tx-fee answers
 * (ok { ... total-fee ... }), a TUPLE inside the ok, not the bare uint this file
 * first assumed. Unwrapping one level and stringifying produced the useless
 * "[object Object]". Use the parsers; they name the field and throw loudly when
 * the shape is not what they expect.
 */
const readOnlyRaw = async (
  env: Env,
  functionName: string,
  functionArgs: ClarityValue[],
  senderAddress: string
): Promise<Checked<ClarityValue>> => {
  try {
    const value = await callReadOnlyFunction({
      contractAddress: CORE_ADDRESS,
      contractName: CORE_NAME,
      functionName,
      functionArgs,
      senderAddress,
      network: network(env)
    });
    return { ok: true, value };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : `${functionName} read failed`
    };
  }
};

/**
 * Walk .value down to a primitive. Only for calls the repo has no parser for,
 * where the exact nesting is not documented anywhere; a parser is better wherever
 * one exists.
 */
const unwrapScalar = (input: unknown): unknown => {
  let current = input;
  for (let depth = 0; depth < 6; depth += 1) {
    if (current === null || typeof current !== 'object') return current;
    const record = current as Record<string, unknown>;
    if (!('value' in record)) return current;
    current = record.value;
  }
  return current;
};

/**
 * The protocol fee the contract will charge for this mint. Read live, never
 * assumed: every fee unit on the core is admin-mutable, so a hardcoded number
 * here would silently become either an overpayment or a post-condition that
 * aborts the mint.
 */
export const quoteSingleTxFee = async (
  env: Env,
  totalSize: number,
  totalChunks: number,
  senderAddress: string
): Promise<Checked<bigint>> => {
  const result = await readOnlyRaw(
    env,
    'quote-single-tx-fee',
    [uintCV(totalSize), uintCV(totalChunks)],
    senderAddress
  );
  if (!result.ok) return result;
  try {
    // total-fee is the amount actually charged for the single-tx route.
    const fee = BigInt(parseQuoteSingleTxFee(result.value) as unknown as bigint);
    if (fee < 0n) return { ok: false, error: 'fee quote was negative' };
    return { ok: true, value: fee };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'could not parse the fee quote'
    };
  }
};

/**
 * Checked existence. Validating ids BEFORE signing turns a wasted protocol fee
 * and an opaque u111 ERR-DEPENDENCY-MISSING into a 400 that tells the agent
 * exactly which id was wrong.
 */
export const inscriptionExists = async (
  env: Env,
  id: bigint,
  senderAddress: string
): Promise<Checked<boolean>> => {
  const result = await readOnlyRaw(
    env,
    'inscription-exists',
    [uintCV(id)],
    senderAddress
  );
  if (!result.ok) return result;
  const scalar = unwrapScalar(cvToValue(result.value, true));
  if (typeof scalar !== 'boolean' && scalar !== 'true' && scalar !== 'false') {
    // Never read an unrecognised shape as "missing": that would refuse a valid
    // parent or dependency and send the caller hunting for a wrong id.
    return { ok: false, error: `unexpected inscription-exists shape: ${typeof scalar}` };
  }
  return { ok: true, value: scalar === true || scalar === 'true' };
};

/**
 * The token that already holds these exact bytes, if there is one.
 *
 * Duplicates are NOT blocked by the contract: identical content can be minted
 * twice, and both copies are then carried by every Stacks node for ever while
 * the sender pays twice. HashToId records the first token for each final hash,
 * which makes this check cheap and worth making before every mint.
 *
 * Returns null for "no duplicate" and an id for "already there". A FAILED read
 * is neither: it comes back as ok:false so the caller can decide, and the
 * caller proceeds with the mint rather than refusing, because a flaky read
 * should not block legitimate work. Paying twice occasionally is a smaller
 * harm than being unable to write.
 */
export const getIdByHash = async (
  env: Env,
  hash: Uint8Array,
  senderAddress: string
): Promise<Checked<string | null>> => {
  const result = await readOnlyRaw(
    env,
    'get-id-by-hash',
    [bufferCV(hash)],
    senderAddress
  );
  if (!result.ok) return result;
  try {
    const id = parseGetIdByHash(result.value);
    return { ok: true, value: id === null || id === undefined ? null : String(id) };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'could not parse get-id-by-hash'
    };
  }
};

/**
 * Who owns an inscription, or null when no such token exists.
 *
 * Checked rather than bare, because the caller must be able to tell a read that
 * FAILED from a token that genuinely has no owner. Collapsing those would refuse
 * a perfectly valid parent the first time Hiro throttles us.
 */
export const ownerOf = async (
  env: Env,
  id: bigint | string,
  senderAddress: string
): Promise<Checked<string | null>> => {
  const result = await readOnlyRaw(
    env,
    'get-owner',
    [uintCV(BigInt(id))],
    senderAddress
  );
  if (!result.ok) return result;
  try {
    const owner = unwrapScalar(cvToJSON(result.value));
    return {
      ok: true,
      value: owner === null || owner === undefined ? null : String(owner)
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'could not parse get-owner'
    };
  }
};

export const isPaused = async (
  env: Env,
  senderAddress: string
): Promise<Checked<boolean>> => {
  const result = await readOnlyRaw(env, 'is-paused', [], senderAddress);
  if (!result.ok) return result;
  try {
    return { ok: true, value: Boolean(parseIsPaused(result.value)) };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'could not parse is-paused'
    };
  }
};

export const fetchAccount = async (
  env: Env,
  address: string
): Promise<Checked<{ nonce: bigint; balanceMicroStx: bigint }>> => {
  try {
    const response = await keyedFetch(env)(
      `${apiBase(env)}/v2/accounts/${address}?proof=0`
    );
    if (!response.ok) {
      return { ok: false, error: `account lookup returned ${response.status}` };
    }
    const body = (await response.json()) as { nonce?: unknown; balance?: unknown };
    const nonce = BigInt(Math.max(0, Number(body.nonce ?? 0)));
    const rawBalance = String(body.balance ?? '0');
    const balanceMicroStx = rawBalance.startsWith('0x')
      ? BigInt(rawBalance)
      : BigInt(rawBalance || '0');
    return { ok: true, value: { nonce, balanceMicroStx } };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'account lookup failed'
    };
  }
};

/**
 * Pull the minted id out of a settled transaction result.
 *
 * mint-single-tx-with-relationships answers (ok { token-id: uint, existed: bool }).
 * Decode the result's hex into a ClarityValue and read the field by name: the
 * first version of this matched /token-id:\s*u(\d+)/ against the repr string and
 * always returned null, because Clarity renders a tuple as "(token-id u2793)"
 * with a space, not with a colon. A mint that had genuinely succeeded therefore
 * showed no token id, which reads as "it did not work".
 *
 * The regex survives only as a fallback for a result that carries repr but no
 * hex, and it now accepts either separator.
 */
export const extractTokenId = (result: Record<string, unknown>): string | null => {
  const hex = typeof result.hex === 'string' ? result.hex : '';
  if (hex) {
    try {
      const json = cvToJSON(hexToCV(hex)) as {
        success?: boolean;
        value?: { value?: Record<string, { value?: unknown }> };
      };
      const field = json?.value?.value?.['token-id'];
      const raw = field && typeof field === 'object' ? field.value : undefined;
      if (raw !== undefined && raw !== null && /^\d+$/.test(String(raw))) {
        return String(raw);
      }
    } catch {
      /* fall through to the repr fallback below */
    }
  }
  const repr = typeof result.repr === 'string' ? result.repr : '';
  const match = /token-id[:\s]+u(\d+)/.exec(repr) ?? /\(ok\s+u(\d+)\)/.exec(repr);
  return match?.[1] ?? null;
};

/** Resolve the minted token id from a settled transaction, for the memory index. */
export const fetchMintedTokenId = async (
  env: Env,
  txid: string
): Promise<Checked<{ status: string; tokenId: string | null }>> => {
  try {
    const response = await keyedFetch(env)(
      `${apiBase(env)}/extended/v1/tx/${txid}`
    );
    if (!response.ok) {
      return { ok: false, error: `tx lookup returned ${response.status}` };
    }
    const body = (await response.json()) as Record<string, unknown>;
    const status = String(body.tx_status ?? 'unknown');
    const result = (body.tx_result ?? {}) as Record<string, unknown>;
    return {
      ok: true,
      value: { status, tokenId: extractTokenId(result) }
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'tx lookup failed'
    };
  }
};
