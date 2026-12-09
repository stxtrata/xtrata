import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cvToHex, principalCV, responseErrorCV, responseOkCV, tupleCV, uintCV } from '@stacks/transactions';
import {
  BNS_NONE_CACHE_MS,
  BNS_OWNER_CACHE_MS,
  clearBnsNameCache,
  normalizeBnsName,
  parseCanResolveName,
  parseStacksAddress,
  resolveBnsName
} from '../bns-names';
import { fetchHiroWithKeys } from '../hiro-keys';

const JIM = 'SP10W2EEM757922QTVDZZ5CSEW55JEFNN30J69TM7';
const okOwner = (address: string) => cvToHex(responseOkCV(tupleCV({ owner: principalCV(address), renewal: uintCV(0) })));
const NO_NAME = cvToHex(responseErrorCV(uintCV(106)));
const contractReply = (result: string) => Response.json({ okay: true, result });
const noSleep = async () => {};

beforeEach(() => clearBnsNameCache());
afterEach(() => vi.unstubAllGlobals());

describe('normalizing what people type', () => {
  it('adds .btc, lower-cases and trims', () => {
    expect(normalizeBnsName('jim')).toBe('jim.btc');
    expect(normalizeBnsName(' JIM.BTC ')).toBe('jim.btc');
    expect(normalizeBnsName('Dyle.btc')).toBe('dyle.btc');
    expect(normalizeBnsName('satoshi.id')).toBe('satoshi.id');
  });
  it('refuses what cannot be a BNS-V2 name', () => {
    for (const bad of ['', 'a b', 'jim!.btc', 'jim..btc', '.btc', `${'x'.repeat(49)}.btc`]) {
      expect(normalizeBnsName(bad)).toBeNull();
    }
  });
  it('recognises a raw Stacks address in any case', () => {
    expect(parseStacksAddress(JIM.toLowerCase())).toBe(JIM);
    expect(parseStacksAddress('jim.btc')).toBeNull();
    expect(parseStacksAddress('SP10W2EEM757922QTVDZZ5CSEW55JEFNN30J69TM8')).toBeNull(); // bad checksum
  });
});

describe('reading can-resolve-name', () => {
  it('an owner', () => expect(parseCanResolveName(okOwner(JIM))).toEqual({ ok: true, address: JIM }));
  it('a contract error means "no such name"', () => expect(parseCanResolveName(NO_NAME)).toEqual({ ok: true, address: null }));
  it('anything unreadable is a failed read', () => {
    expect(parseCanResolveName('0xzz')).toEqual({ ok: false });
    expect(parseCanResolveName(cvToHex(uintCV(5)))).toEqual({ ok: false });
  });
});

describe('resolving a name', () => {
  it('reads the BNS-V2 contract (namespace first, then name), never the dead v1 names API', async () => {
    const fetcher = vi.fn(async (_url: string, _init?: RequestInit) => contractReply(okOwner(JIM)));
    const result = await resolveBnsName({}, 'jim.btc', { fetcher, sleep: noSleep });
    expect(result).toEqual({ name: 'jim.btc', address: JIM, checked: true, source: 'contract' });
    const [url, init] = fetcher.mock.calls[0];
    expect(url).toBe('https://api.hiro.so/v2/contracts/call-read/SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF/BNS-V2/can-resolve-name');
    const body = JSON.parse(String(init?.body));
    expect(body.arguments).toEqual(['0x0200000003627463', '0x02000000036a696d']); // (buff "btc"), (buff "jim")
    expect(fetcher.mock.calls.some(([u]) => String(u).includes('/v1/names'))).toBe(false);
  });

  it('a contract "no such name" is final: the API is not asked', async () => {
    const fetcher = vi.fn(async () => contractReply(NO_NAME));
    expect(await resolveBnsName({}, 'nobody-here.btc', { fetcher, sleep: noSleep })).toMatchObject({ address: null, checked: true });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it('falls back to the bnsv2 API only when the contract read fails', async () => {
    const fetcher = vi.fn(async (url: string) =>
      url.includes('call-read')
        ? new Response('down', { status: 503 })
        : Response.json({ status: 'active', data: { owner: JIM, is_valid: true, revoked: false } })
    );
    const result = await resolveBnsName({}, 'jim.btc', { fetcher, sleep: noSleep });
    expect(result).toMatchObject({ address: JIM, checked: true, source: 'bnsv2-api' });
    expect(fetcher.mock.calls.at(-1)?.[0]).toBe('https://api.bnsv2.com/names/jim.btc');
  });

  it('the API saying 404 is "no such name"; an invalid or revoked name resolves to nobody', async () => {
    const down = (body: Response) => vi.fn(async (url: string) => (url.includes('call-read') ? new Response('', { status: 500 }) : body));
    expect(await resolveBnsName({}, 'gone.btc', { fetcher: down(new Response('{"error":"Name not found"}', { status: 404 })), sleep: noSleep }))
      .toMatchObject({ address: null, checked: true });
    clearBnsNameCache();
    expect(await resolveBnsName({}, 'gone.btc', { fetcher: down(Response.json({ data: { owner: JIM, revoked: true } })), sleep: noSleep }))
      .toMatchObject({ address: null, checked: true });
  });

  it('both sources failing is "could not check", never "no such name", and is not cached', async () => {
    const fetcher = vi.fn(async () => new Response('busy', { status: 503 }));
    expect(await resolveBnsName({}, 'jim.btc', { fetcher, sleep: noSleep })).toEqual({ name: 'jim.btc', address: null, checked: false, source: null });
    const ok = vi.fn(async () => contractReply(okOwner(JIM)));
    expect((await resolveBnsName({}, 'jim.btc', { fetcher: ok, sleep: noSleep })).address).toBe(JIM);
  });

  it('caches an owner for 10 minutes and "no such name" for one', async () => {
    const fetcher = vi.fn(async () => contractReply(okOwner(JIM)));
    await resolveBnsName({}, 'jim', { fetcher, now: 0 });
    await resolveBnsName({}, 'JIM.BTC', { fetcher, now: BNS_OWNER_CACHE_MS - 1 });
    expect(fetcher).toHaveBeenCalledTimes(1);
    await resolveBnsName({}, 'jim.btc', { fetcher, now: BNS_OWNER_CACHE_MS + 1 });
    expect(fetcher).toHaveBeenCalledTimes(2);

    const none = vi.fn(async () => contractReply(NO_NAME));
    await resolveBnsName({}, 'later.btc', { fetcher: none, now: 0 });
    await resolveBnsName({}, 'later.btc', { fetcher: none, now: BNS_NONE_CACHE_MS + 1 });
    expect(none).toHaveBeenCalledTimes(2);
  });

  it('testnet asks the bnsv2 testnet API', async () => {
    const fetcher = vi.fn(async () => Response.json({ data: { owner: 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM' } }));
    const result = await resolveBnsName({}, 'artist.btc', { network: 'testnet', fetcher });
    expect(result.address).toBe('ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM');
    expect(fetcher.mock.calls[0][0]).toBe('https://api.bnsv2.com/testnet/names/artist.btc');
  });
});

describe('Hiro requests use every key', () => {
  it('rotates past a rejected key, then backs off and retries a busy one', async () => {
    const seen: Array<string | null> = [];
    const statuses = [429, 503, 200];
    const fetcher = vi.fn(async (_url: string, init?: RequestInit) => {
      seen.push(new Headers(init?.headers).get('x-hiro-api-key'));
      return new Response('{}', { status: statuses.shift() });
    });
    const sleep = vi.fn(noSleep);
    const response = await fetchHiroWithKeys({ HIRO_API_KEY_1: 'k1', HIRO_API_KEY_2: 'k2' }, 'https://api.hiro.so/x', {}, { fetcher, sleep });
    expect(response.status).toBe(200);
    expect(seen).toEqual(['k1', 'k2', 'k2']);
    expect(sleep).toHaveBeenCalledTimes(1);
  });

  it('returns a 404 as it is, without retrying', async () => {
    const fetcher = vi.fn(async () => new Response('', { status: 404 }));
    const response = await fetchHiroWithKeys({ HIRO_API_KEY_1: 'k1', HIRO_API_KEY_2: 'k2' }, 'https://api.hiro.so/x', {}, { fetcher, sleep: noSleep });
    expect(response.status).toBe(404);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
