// Shared membership check for the beta and beta-pro workstations.
import {readCreatorSession} from './creator-auth';
import {findAudionaut, type GateResult} from '../../src/audionaut/core';
import {applyHiroApiKey,getHiroApiKeys,shouldRetryWithNextHiroKey} from './hiro-keys';
import {queryAll,run,type Env} from './db';
// Cloudflare ties in-flight I/O to its originating request. Only store completed values.
const cache = new Map<string, { expires: number; lookup: number; result: GateResult }>();
let nextLookup = 0;
const TTL = 60_000, DEADLINE = 15_000;
// Opening the studio requests ~200 protected files at once and each one is authorised here. The
// in-memory cache above is per isolate and only holds finished answers, so a cold deploy used to
// send every one of those files to Hiro (about 20 calls each for a wallet whose Audionaut is far
// down its holdings), which Hiro rate-limited: files failed and the studio half-loaded. The
// verdict is therefore also kept in D1, written by the sign-in that precedes the studio, and read
// by every file request for STORED_TTL. Ownership changes still show within that window.
const STORED_TTL = 5 * 60_000;
let tableReady = false;
async function ensureTable(env: Env) {
  if (tableReady) return;
  await run(env, `CREATE TABLE IF NOT EXISTS audionaut_pro_membership(
    address TEXT PRIMARY KEY, holds INTEGER NOT NULL, token_id INTEGER, checked_at INTEGER NOT NULL)`);
  tableReady = true;
}
type Stored = { holds: boolean; tokenId?: number; checkedAt: number };
async function readStored(env: Env, address: string): Promise<Stored | null> {
  try {
    await ensureTable(env);
    const row = ((await queryAll(env, 'SELECT holds, token_id, checked_at FROM audionaut_pro_membership WHERE address=?', [address])).results?.[0]) as
      { holds: number; token_id: number | null; checked_at: number } | undefined;
    return row ? { holds: !!row.holds, tokenId: row.token_id ?? undefined, checkedAt: Number(row.checked_at) } : null;
  } catch {
    return null; // no database: every request asks Hiro, as before
  }
}
async function writeStored(env: Env, address: string, result: GateResult, checkedAt: number) {
  try {
    await ensureTable(env);
    // A slower lookup that started earlier never replaces a newer stored answer.
    await run(env, `INSERT INTO audionaut_pro_membership(address, holds, token_id, checked_at) VALUES(?,?,?,?)
      ON CONFLICT(address) DO UPDATE SET holds=excluded.holds, token_id=excluded.token_id, checked_at=excluded.checked_at
      WHERE excluded.checked_at >= audionaut_pro_membership.checked_at`,
      [address, result.holds ? 1 : 0, result.tokenId ?? null, checkedAt]);
  } catch {
    /* best effort: the in-memory cache still has it */
  }
}
export const PRO_NO_STORE = { 'Cache-Control': 'private, no-store', 'Vary': 'Cookie' };

export async function checkProMembership(env: Env, address: string, {
  fetchImpl = fetch, now = Date.now(), refresh = false
}: { fetchImpl?: typeof fetch; now?: number; refresh?: boolean } = {}) {
  const cached = cache.get(address);
  if (!refresh && cached && cached.expires > now) return cached.result;
  const stored = await readStored(env, address);
  if (!refresh && stored && now - stored.checkedAt < STORED_TTL) {
    const result: GateResult = { holds: stored.holds, tokenId: stored.tokenId, checked: 0, truncated: false };
    const latest = cache.get(address);
    if (!latest || latest.expires <= now) cache.set(address, { expires: Math.min(now + TTL, stored.checkedAt + STORED_TTL), lookup: 0, result });
    return result;
  }

  const lookup = ++nextLookup;
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error('Ownership verification timed out. Try again.'));
    }, DEADLINE);
  });
  const keyed: typeof fetch = async (input, init) => {
    const keys = getHiroApiKeys(env), candidates = keys.length ? keys : [null];
    for (const [index, key] of candidates.entries()) {
      const headers = new Headers(init?.headers);
      applyHiroApiKey(headers, key);
      const response = await fetchImpl(input, { ...init, headers, signal: controller.signal });
      if (index < candidates.length - 1 && shouldRetryWithNextHiroKey(response.status)) continue;
      return response;
    }
    throw new Error('Ownership service unavailable.');
  };
  try {
    const result = await Promise.race([
      findAudionaut(address, { hiroBase: 'https://api.hiro.so', fetchImpl: keyed,
        signal: controller.signal, maxHeld: 1000, concurrency: 4,
        prefer: stored?.holds ? stored.tokenId : undefined }),
      timeout
    ]);
    if (!result.holds && result.truncated) {
      throw new Error('Could not verify the complete holding list. Try again or use a wallet with fewer unrelated inscriptions.');
    }
    // A slower check must respect an ownership change observed by a later check.
    const latest = cache.get(address);
    if (latest && latest.lookup > lookup) return latest.result;
    cache.set(address, { expires: now + TTL, lookup, result });
    await writeStored(env, address, result, now);
    while (cache.size > 256) cache.delete(cache.keys().next().value!);
    return result;
  } finally {
    clearTimeout(timer!);
  }
}
export async function authorizePro(request:Request,env:Env){
  const {session,ok}=await readCreatorSession(request,env);
  if(!ok)return {allowed:false,status:503,error:'Xtrata sign-in is temporarily unavailable.'};
  if(!session)return {allowed:false,status:401,error:'Sign in with Xtrata to open AudioNaut Pro.'};
  try{
    const membership=await checkProMembership(env,session.address);
    return membership.holds?{allowed:true,status:200,address:session.address,tokenId:membership.tokenId,expiresAt:session.expiresAt}:{allowed:false,status:403,address:session.address,error:'This wallet does not currently hold an Audionaut.'};
  }catch(error){return {allowed:false,status:503,address:session.address,error:error instanceof Error?error.message:'Ownership verification unavailable.'};}
}
export function clearProMembershipCache(){cache.clear();tableReady=false;}
