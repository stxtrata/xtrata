/**
 * BNS name -> owner address, for server code (Pages Functions).
 *
 * Today's .btc names live in BNS-V2. Hiro's old BNS v1 names API
 * (/v1/names/{name}) no longer exists, so nothing here touches it.
 *
 *   1. The BNS-V2 contract (`can-resolve-name`), read through Hiro with every
 *      configured key. This is the source of truth.
 *   2. The bnsv2 API (api.bnsv2.com/names/{name}), only when the contract read
 *      itself failed.
 *
 * Three answers, never two (CLAUDE.md, the recurring bug class): an owner, no
 * such name (a source answered and the name does not resolve), or "could not
 * check" (`checked: false`). A failed read is never reported as "no such name".
 */
import { bufferCVFromString, cvToHex, cvToJSON, hexToCV, validateStacksAddress } from '@stacks/transactions';
import { fetchHiroWithKeys, type HiroFetcher } from './hiro-keys';

export const BNS_V2_CONTRACT_MAINNET = 'SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2';
const HIRO_MAINNET_BASE = 'https://api.hiro.so';
const BNSV2_API_DEFAULTS = { mainnet: 'https://api.bnsv2.com', testnet: 'https://api.bnsv2.com/testnet' } as const;

/** A resolved owner is remembered for 10 minutes; "no such name" for one, so a fresh registration shows up quickly. */
export const BNS_OWNER_CACHE_MS = 10 * 60_000;
export const BNS_NONE_CACHE_MS = 60_000;
const REQUEST_TIMEOUT_MS = 4_000;

/** BNS-V2 allows lower-case letters, digits, '-' and '_' (48-byte name, 20-byte namespace). */
const NAME_RE = /^[a-z0-9_-]{1,48}\.[a-z0-9_-]{1,20}$/;

export type BnsNetwork = 'mainnet' | 'testnet';
export type BnsOwnerLookup = {
  name: string;
  address: string | null;
  /** false means every source failed: say "could not check", never "no such name". */
  checked: boolean;
  source: 'contract' | 'bnsv2-api' | null;
};

type Env = Record<string, unknown>;
type Options = {
  network?: BnsNetwork;
  fetcher?: HiroFetcher;
  now?: number;
  fresh?: boolean;
  sleep?: (ms: number) => Promise<void>;
};

/**
 * "Jim", "jim.btc", " JIM.BTC " -> "jim.btc". A bare name gets ".btc".
 * Returns null when it cannot be a BNS-V2 name.
 */
export const normalizeBnsName = (raw: unknown): string | null => {
  const value = String(raw ?? '').trim().toLowerCase();
  if (!value) return null;
  const withNamespace = value.includes('.') ? value : `${value}.btc`;
  return NAME_RE.test(withNamespace) ? withNamespace : null;
};

/** A standard Stacks principal on either network (any case), upper-cased; otherwise null. */
export const parseStacksAddress = (raw: unknown): string | null => {
  const value = String(raw ?? '').trim().toUpperCase();
  if (!/^S[PMTN][0-9A-Z]{20,48}$/.test(value)) return null;
  try {
    return validateStacksAddress(value) ? value : null;
  } catch {
    return null;
  }
};

const isPrincipal = (value: unknown): value is string => {
  if (typeof value !== 'string' || !value) return false;
  const [address, contractName] = value.split('.');
  if (!parseStacksAddress(address)) return false;
  return contractName === undefined || /^[a-zA-Z][a-zA-Z0-9-_]{0,127}$/.test(contractName);
};

/**
 * Reads `can-resolve-name`'s answer: (ok {owner, renewal}) is an owner; any
 * (err ...) from the contract (no such name, unknown namespace...) is "no such
 * name"; anything unreadable is a failed read.
 */
export const parseCanResolveName = (resultHex: string): { ok: true; address: string | null } | { ok: false } => {
  let json: any;
  try {
    json = cvToJSON(hexToCV(resultHex));
  } catch {
    return { ok: false };
  }
  if (!json || typeof json !== 'object' || typeof json.success !== 'boolean') return { ok: false };
  if (json.success === false) return { ok: true, address: null };
  const owner = json.value?.value?.owner?.value;
  return isPrincipal(owner) ? { ok: true, address: owner } : { ok: false };
};

const cache = new Map<string, { address: string | null; at: number }>();
/** For tests. */
export const clearBnsNameCache = () => cache.clear();

type Read = { ok: true; address: string | null } | { ok: false };

const readFromContract = async (env: Env, name: string, options: Options): Promise<Read> => {
  const dot = name.lastIndexOf('.');
  const label = name.slice(0, dot);
  const namespace = name.slice(dot + 1);
  const [contractAddress, contractName] = BNS_V2_CONTRACT_MAINNET.split('.');
  const base = String(env.HIRO_API_BASE_MAINNET ?? '').trim().replace(/\/$/, '') || HIRO_MAINNET_BASE;
  try {
    const response = await fetchHiroWithKeys(
      env,
      `${base}/v2/contracts/call-read/${contractAddress}/${contractName}/can-resolve-name`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          sender: contractAddress,
          arguments: [cvToHex(bufferCVFromString(namespace)), cvToHex(bufferCVFromString(label))]
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
      },
      { fetcher: options.fetcher, sleep: options.sleep }
    );
    if (!response.ok) return { ok: false };
    const body = (await response.json()) as { okay?: boolean; result?: unknown };
    if (!body || body.okay !== true || typeof body.result !== 'string') return { ok: false };
    return parseCanResolveName(body.result);
  } catch {
    return { ok: false };
  }
};

const readFromBnsV2Api = async (env: Env, name: string, network: BnsNetwork, options: Options): Promise<Read> => {
  const configured = network === 'mainnet' ? env.BNSV2_API_BASE_MAINNET : env.BNSV2_API_BASE_TESTNET;
  const base = String(configured ?? '').trim().replace(/\/$/, '') || BNSV2_API_DEFAULTS[network];
  const fetcher: HiroFetcher = options.fetcher ?? ((input, init) => fetch(input, init));
  try {
    const response = await fetcher(`${base}/names/${encodeURIComponent(name)}`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
    if (response.status === 404) return { ok: true, address: null };
    if (!response.ok) return { ok: false };
    const body = (await response.json()) as Record<string, any>;
    const data = (body?.data ?? body) as Record<string, any>;
    const status = typeof body?.status === 'string' ? body.status.trim().toLowerCase() : '';
    if (data?.is_valid === false || data?.revoked === true || (status && status !== 'active')) {
      return { ok: true, address: null };
    }
    const owner = [data?.owner, data?.address, data?.owner_address, body?.address]
      .map((value) => (typeof value === 'string' ? value.trim() : value))
      .find(isPrincipal);
    return owner ? { ok: true, address: owner.split('.')[1] ? owner : owner.toUpperCase() } : { ok: false };
  } catch {
    return { ok: false };
  }
};

/**
 * The owner of a BNS name. Mainnet reads the BNS-V2 contract and falls back to
 * the bnsv2 API only when that read fails; testnet (no trusted BNS-V2
 * deployment) asks the bnsv2 testnet API.
 */
export const resolveBnsName = async (env: Env, rawName: unknown, options: Options = {}): Promise<BnsOwnerLookup> => {
  const network = options.network ?? 'mainnet';
  const name = normalizeBnsName(rawName);
  if (!name) return { name: String(rawName ?? '').trim().toLowerCase(), address: null, checked: true, source: null };
  const now = options.now ?? Date.now();
  const key = `${network}:${name}`;
  const hit = cache.get(key);
  if (hit && !options.fresh && now - hit.at < (hit.address ? BNS_OWNER_CACHE_MS : BNS_NONE_CACHE_MS)) {
    return { name, address: hit.address, checked: true, source: null };
  }

  if (network === 'mainnet') {
    const fromContract = await readFromContract(env, name, options);
    if (fromContract.ok) {
      cache.set(key, { address: fromContract.address, at: now });
      return { name, address: fromContract.address, checked: true, source: 'contract' };
    }
  }
  const fromApi = await readFromBnsV2Api(env, name, network, options);
  if (fromApi.ok) {
    cache.set(key, { address: fromApi.address, at: now });
    return { name, address: fromApi.address, checked: true, source: 'bnsv2-api' };
  }
  return { name, address: null, checked: false, source: null };
};
