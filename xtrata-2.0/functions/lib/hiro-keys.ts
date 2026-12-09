type RuntimeEnv = Record<string, unknown>;

const HIRO_RETRYABLE_STATUSES = new Set([401, 403, 429]);

const toNonEmpty = (value: unknown) => {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const splitList = (value: string | null | undefined) => {
  const normalized = toNonEmpty(value);
  if (!normalized) {
    return [];
  }
  return normalized
    .split(/[\s,]+/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
};

const appendUnique = (target: string[], values: string[]) => {
  values.forEach((value) => {
    if (!target.includes(value)) {
      target.push(value);
    }
  });
};

const getNumberedHiroKeys = (env: RuntimeEnv) => {
  return Object.entries(env)
    .map(([name, value]) => {
      const match = /^HIRO_API_KEY_(\d+)$/.exec(name);
      if (!match) {
        return null;
      }
      const normalized = toNonEmpty(value);
      if (!normalized) {
        return null;
      }
      return {
        index: Number.parseInt(match[1], 10),
        value: normalized
      };
    })
    .filter((entry): entry is { index: number; value: string } => entry !== null)
    .sort((left, right) => left.index - right.index)
    .map((entry) => entry.value);
};

export const getHiroApiKeys = (env: RuntimeEnv) => {
  const keys: string[] = [];
  appendUnique(keys, getNumberedHiroKeys(env));
  appendUnique(keys, splitList(env.HIRO_API_KEYS));
  appendUnique(keys, splitList(env.HIRO_API_KEY));
  appendUnique(keys, splitList(env.VITE_HIRO_API_KEY));
  return keys;
};

export const applyHiroApiKey = (headers: Headers, apiKey: string | null) => {
  headers.delete('x-hiro-api-key');
  headers.delete('x-api-key');
  if (!apiKey) {
    return;
  }
  headers.set('x-hiro-api-key', apiKey);
  headers.set('x-api-key', apiKey);
};

export const shouldRetryWithNextHiroKey = (status: number) => HIRO_RETRYABLE_STATUSES.has(status);

// Statuses worth retrying with the SAME key after a pause, rather than rotating
// to the next one: the upstream node is briefly unavailable or throttling, not
// rejecting our credentials. Rotating keys does not help; waiting does.
const HIRO_TRANSIENT_STATUSES = new Set([429, 500, 502, 503, 504]);

export const isTransientHiroStatus = (status: number) => HIRO_TRANSIENT_STATUSES.has(status);

export type HiroFetcher = (input: string, init?: RequestInit) => Promise<Response>;

const discard = (response: Response) => {
  try {
    void response.body?.cancel();
  } catch {
    /* already consumed */
  }
};

/**
 * One Hiro request that uses every configured key.
 *
 * - A credential rejection (401/403/429) moves on to the next key.
 * - A transient failure (429/5xx) or a network error on the last key waits and
 *   tries the same key once more: the node is busy, not refusing us.
 * - Any other answer (2xx, 404, 400...) is returned as it is, so the caller can
 *   still tell "not found" apart from "could not check".
 *
 * Resolves with the last response received; throws only when nothing answered.
 */
export async function fetchHiroWithKeys(
  env: RuntimeEnv,
  url: string,
  init: RequestInit = {},
  options: { fetcher?: HiroFetcher; retryDelayMs?: number; sleep?: (ms: number) => Promise<void> } = {}
): Promise<Response> {
  const keys = getHiroApiKeys(env);
  const candidates: Array<string | null> = keys.length ? keys : [null];
  const fetcher: HiroFetcher = options.fetcher ?? ((input, requestInit) => fetch(input, requestInit));
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const retryDelayMs = options.retryDelayMs ?? 300;
  let lastResponse: Response | null = null;
  let lastError: unknown = null;

  for (let index = 0; index < candidates.length; index += 1) {
    const hasNextKey = index < candidates.length - 1;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const headers = new Headers(init.headers);
      applyHiroApiKey(headers, candidates[index]);
      let response: Response;
      try {
        response = await fetcher(url, { ...init, headers });
      } catch (error) {
        lastError = error;
        if (attempt === 0) {
          await sleep(retryDelayMs);
          continue;
        }
        break;
      }
      if (response.ok) return response;
      if (lastResponse) discard(lastResponse);
      lastResponse = response;
      if (hasNextKey && shouldRetryWithNextHiroKey(response.status)) break;
      if (attempt === 0 && isTransientHiroStatus(response.status)) {
        await sleep(retryDelayMs);
        continue;
      }
      return response;
    }
  }
  if (lastResponse) return lastResponse;
  throw lastError instanceof Error ? lastError : new Error('Hiro request failed.');
}
