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
  callReadOnlyFunction,
  cvToValue,
  uintCV,
  type ClarityValue
} from '@stacks/transactions';
import { StacksMainnet } from '@stacks/network';
import type { Env } from '../lib/db';
import { AGENT_CORE_CONTRACT } from '../lib/agent-wallet';

export type Checked<T> = { ok: true; value: T } | { ok: false; error: string };

const [CORE_ADDRESS, CORE_NAME] = AGENT_CORE_CONTRACT.split('.');

export const apiBase = (env: Env) =>
  String(env.AGENT_STACKS_API ?? 'https://api.mainnet.hiro.so').replace(/\/+$/, '');

const authHeaders = (env: Env): Record<string, string> => {
  const key = String(env.HIRO_API_KEY ?? '').trim();
  return key ? { 'x-api-key': key } : {};
};

export const network = (env: Env) =>
  new StacksMainnet({ url: apiBase(env) });

const readOnly = async (
  env: Env,
  functionName: string,
  functionArgs: ClarityValue[],
  senderAddress: string
): Promise<Checked<unknown>> => {
  try {
    const value = await callReadOnlyFunction({
      contractAddress: CORE_ADDRESS,
      contractName: CORE_NAME,
      functionName,
      functionArgs,
      senderAddress,
      network: network(env)
    });
    return { ok: true, value: cvToValue(value, true) };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : `${functionName} read failed`
    };
  }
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
  const result = await readOnly(
    env,
    'quote-single-tx-fee',
    [uintCV(totalSize), uintCV(totalChunks)],
    senderAddress
  );
  if (!result.ok) return result;
  const raw = result.value as unknown;
  const unwrapped =
    raw && typeof raw === 'object' && 'value' in (raw as Record<string, unknown>)
      ? (raw as Record<string, unknown>).value
      : raw;
  try {
    const fee = BigInt(String(unwrapped ?? '').replace(/n$/, ''));
    if (fee < 0n) return { ok: false, error: 'fee quote was negative' };
    return { ok: true, value: fee };
  } catch {
    return { ok: false, error: `could not parse fee quote: ${String(unwrapped)}` };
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
  const result = await readOnly(
    env,
    'inscription-exists',
    [uintCV(id)],
    senderAddress
  );
  if (!result.ok) return result;
  return { ok: true, value: result.value === true || result.value === 'true' };
};

export const isPaused = async (
  env: Env,
  senderAddress: string
): Promise<Checked<boolean>> => {
  const result = await readOnly(env, 'is-paused', [], senderAddress);
  if (!result.ok) return result;
  return { ok: true, value: result.value === true || result.value === 'true' };
};

export const fetchAccount = async (
  env: Env,
  address: string
): Promise<Checked<{ nonce: bigint; balanceMicroStx: bigint }>> => {
  try {
    const response = await fetch(
      `${apiBase(env)}/v2/accounts/${address}?proof=0`,
      { headers: authHeaders(env) }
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

/** Resolve the minted token id from a settled transaction, for the memory index. */
export const fetchMintedTokenId = async (
  env: Env,
  txid: string
): Promise<Checked<{ status: string; tokenId: string | null }>> => {
  try {
    const response = await fetch(
      `${apiBase(env)}/extended/v1/tx/${txid}`,
      { headers: authHeaders(env) }
    );
    if (!response.ok) {
      return { ok: false, error: `tx lookup returned ${response.status}` };
    }
    const body = (await response.json()) as Record<string, unknown>;
    const status = String(body.tx_status ?? 'unknown');
    const repr = String(
      ((body.tx_result ?? {}) as Record<string, unknown>).repr ?? ''
    );
    // mint-single-tx-with-relationships answers (ok {token-id: uN, ...}).
    const match = /token-id:\s*u(\d+)/.exec(repr) ?? /\(ok\s+u(\d+)\)/.exec(repr);
    return { ok: true, value: { status, tokenId: match?.[1] ?? null } };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'tx lookup failed'
    };
  }
};
