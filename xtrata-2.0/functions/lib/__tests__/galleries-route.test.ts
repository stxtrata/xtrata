import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cvToHex, hexToCV, cvToJSON, principalCV, responseErrorCV, responseOkCV, tupleCV, uintCV } from '@stacks/transactions';

// Inscription content is stood in for by a fake /runtime/content.
const content = vi.hoisted(() => ({ byToken: new Map<string, () => Response>(), calls: [] as string[] }));
vi.mock('../../runtime/content', () => ({
  onRequest: vi.fn(async ({ request }: { request: Request }) => {
    const tokenId = new URL(request.url).searchParams.get('tokenId') ?? '';
    content.calls.push(tokenId);
    const make = content.byToken.get(tokenId);
    return make ? make() : new Response(JSON.stringify({ error: 'not found' }), { status: 404, headers: { 'content-type': 'application/json' } });
  })
}));

import { onRequest } from '../../g/[[path]]';
import { onRequest as onGalleryAliasRequest } from '../../gallery/[[path]]';
import { onRequest as galleryAliasMiddleware } from '../../gallery/_middleware';
import { clearBnsNameCache } from '../bns-names';
import { clearGalleryCache, PAGE_SIZE } from '../galleries';

const V3 = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3';
const V1 = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v1-1-1';
const JIM = 'SP10W2EEM757922QTVDZZ5CSEW55JEFNN30J69TM7';
const DENIM = 'SP1CVH5EWQPTH2J7CWZ7JBHEJPDHA0G4C4QKXFF6W';
const CICADA = 'SP19GPHSH349M5NNXYNT9M8H8FT3ZBMH02BXVH1WF';
const DYLE = 'SPXGFH9JTKPF2TQZJ2AH7NSMMMXJ72VMGH8PR654';

const OWNERS: Record<string, string> = { jim: JIM, denimavenger: DENIM, cicada: CICADA, dyle: DYLE };
let holdings: Record<string, Array<{ contract: string; id: number }>>;
let indexRows: Array<{ contract: string; token_id: number; mime: string; total_size: number; creator?: string }>;
let calls: string[];
let bnsDown = false;

const ascii = (hex: string) => {
  const json = cvToJSON(hexToCV(hex));
  return Buffer.from(String(json.value).replace(/^0x/, ''), 'hex').toString('ascii');
};

const fakeFetch = async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input);
  calls.push(url);
  if (url.includes('/BNS-V2/can-resolve-name')) {
    if (bnsDown) return new Response('down', { status: 503 });
    const [, nameHex] = JSON.parse(String(init?.body)).arguments as string[];
    const owner = OWNERS[ascii(nameHex)];
    const result = owner
      ? cvToHex(responseOkCV(tupleCV({ owner: principalCV(owner), renewal: uintCV(0) })))
      : cvToHex(responseErrorCV(uintCV(106)));
    return Response.json({ okay: true, result });
  }
  if (url.startsWith('https://api.bnsv2.com/')) {
    return bnsDown ? new Response('down', { status: 502 }) : new Response('{"error":"Name not found"}', { status: 404 });
  }
  if (url.includes('/extended/v1/tokens/nft/holdings')) {
    const params = new URL(url).searchParams;
    const all = holdings[params.get('principal') ?? ''] ?? [];
    const offset = Number(params.get('offset') ?? 0);
    const limit = Number(params.get('limit') ?? 50);
    return Response.json({
      limit, offset, total: all.length,
      results: all.slice(offset, offset + limit).map((h) => ({ asset_identifier: `${h.contract}::xtrata-inscription`, value: { repr: `u${h.id}` } }))
    });
  }
  if (url.includes('get-inscription-meta')) return new Response('down', { status: 500 });
  throw new Error(`unexpected fetch ${url}`);
};

const fakeDb = () => ({
  prepare(sql: string) {
    const exec = (binds: unknown[]) => {
      if (sql.includes('WHERE creator = ?')) {
        const creator = binds[0];
        return indexRows.filter((row) => row.creator === creator).sort((a, b) => b.token_id - a.token_id);
      }
      const ids = new Set(binds.filter((value): value is number => typeof value === 'number'));
      return indexRows.filter((row) => ids.has(row.token_id));
    };
    return {
      bind: (...binds: unknown[]) => ({ all: async () => ({ results: exec(binds) }) }),
      all: async () => ({ results: exec([]) })
    };
  }
});

const BROWSER = { accept: 'text/html,application/xhtml+xml' };
const get = async (path: string, options: { headers?: Record<string, string>; env?: Record<string, unknown> } = {}) => {
  const url = new URL(`https://xtrata.xyz${path}`);
  const alias = /^\/gallery(\/|$)/.test(url.pathname);
  const segments = url.pathname.replace(/^\/(gallery|g)\/?/, '').split('/').filter(Boolean);
  const env = options.env ?? { DB: fakeDb() };
  return ((alias ? onGalleryAliasRequest : onRequest) as any)({
    request: new Request(url, { headers: options.headers }),
    env,
    params: { path: segments },
    waitUntil: () => {}
  }) as Promise<Response>;
};
const getJson = async (path: string, options?: Parameters<typeof get>[1]) => {
  const response = await get(path, options);
  return { response, body: (await response.json()) as any };
};

const manifestResponse = (body: unknown) => () =>
  new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } });

beforeEach(() => {
  clearBnsNameCache();
  clearGalleryCache();
  content.byToken.clear();
  content.calls = [];
  calls = [];
  bnsDown = false;
  holdings = {
    [JIM]: [{ contract: V3, id: 3654 }, { contract: V3, id: 25 }, { contract: V1, id: 25 }, { contract: V3, id: 3613 }],
    [DENIM]: [{ contract: V3, id: 3566 }, { contract: V3, id: 3565 }, { contract: V3, id: 3564 }],
    [CICADA]: [{ contract: V3, id: 1200 }],
    [DYLE]: [{ contract: V3, id: 900 }]
  };
  indexRows = [3654, 3613, 3566, 3565, 3564, 1200, 900, 25].map((id) => ({ contract: V3, token_id: id, mime: 'audio/mpeg', total_size: 4_000_000 }));
  vi.stubGlobal('fetch', vi.fn(fakeFetch));
});
afterEach(() => vi.unstubAllGlobals());

describe('/g/<name>.btc resolves through BNS-V2', () => {
  it.each([
    ['jim.btc', JIM],
    ['denimavenger.btc', DENIM],
    ['cicada.btc', CICADA],
    ['dyle.btc', DYLE]
  ])('%s -> %s', async (name, address) => {
    const { response, body } = await getJson(`/g/${name}?format=json`);
    expect(response.status).toBe(200);
    expect(body).toMatchObject({ name, address, view: 'held' });
    expect(calls.some((url) => url.includes('/v1/names'))).toBe(false);
  });

  it('accepts a bare name and any letter case', async () => {
    for (const path of ['/g/jim?format=json', '/g/JIM.BTC?format=json', '/g/Jim?format=json']) {
      expect((await getJson(path)).body).toMatchObject({ name: 'jim.btc', address: JIM });
    }
  });

  it('a raw address skips name resolution', async () => {
    const { response, body } = await getJson(`/g/${DENIM.toLowerCase()}?format=json`);
    expect(response.status).toBe(200);
    expect(body).toMatchObject({ name: null, address: DENIM });
    expect(body.items.map((item: any) => item.tokenId)).toEqual(['3566', '3565', '3564']);
    expect(calls.some((url) => url.includes('BNS-V2') || url.includes('bnsv2'))).toBe(false);
  });
});

describe('unknown names and failed lookups', () => {
  it('an unknown name is a 404: a friendly page in a browser, JSON with ?format=json', async () => {
    const page = await get('/g/nobody-owns-this.btc', { headers: BROWSER });
    expect(page.status).toBe(404);
    expect(page.headers.get('content-type')).toContain('text/html');
    const text = await page.text();
    expect(text).toContain('We couldn&#39;t find a gallery for nobody-owns-this.btc');
    expect(text).toContain('href="/"');

    const { response, body } = await getJson('/g/nobody-owns-this.btc?format=json', { headers: BROWSER });
    expect(response.status).toBe(404);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(body.error).toContain('nobody-owns-this.btc');
  });

  it('when every name source fails it says "could not look up" (503), never "not found"', async () => {
    bnsDown = true;
    const { response, body } = await getJson('/g/jim.btc?format=json');
    expect(response.status).toBe(503);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(body.error).toMatch(/did not answer/);
  });

  it('a holdings failure is a 503, not an empty gallery', async () => {
    vi.stubGlobal('fetch', vi.fn(async (input: string, init?: RequestInit) =>
      String(input).includes('holdings') ? new Response('busy', { status: 503 }) : fakeFetch(input, init)));
    const response = await get('/g/jim.btc', { headers: BROWSER });
    expect(response.status).toBe(503);
    expect(await response.text()).toContain('We couldn&#39;t load jim.btc&#39;s gallery right now');
  });
});

describe('no manifest: the default gallery', () => {
  it('renders the held inscriptions as tiles, newest first, titled "<name>\'s inscriptions"', async () => {
    const response = await get('/g/denimavenger.btc', { headers: BROWSER });
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).toContain('denimavenger.btc&#39;s inscriptions');
    const tokens = [...text.matchAll(/data-token="(\d+)"/g)].map((match) => match[1]);
    expect(tokens).toEqual(['3566', '3565', '3564']);
    expect(text).toContain(`data-contract="${V3}"`);
  });

  it('lists a migrated token once, on the newest core', async () => {
    const { body } = await getJson('/g/jim.btc?format=json');
    expect(body.items).toEqual([
      { tokenId: '3654', contractId: V3 },
      { tokenId: '3613', contractId: V3 },
      { tokenId: '25', contractId: V3 }
    ]);
  });

  it('paginates', async () => {
    holdings[CICADA] = Array.from({ length: 60 }, (_, i) => ({ contract: V3, id: 5000 + i }));
    const first = (await getJson('/g/cicada.btc?format=json')).body;
    expect(first).toMatchObject({ page: 1, totalItems: 60, totalPages: 2 });
    expect(first.items).toHaveLength(PAGE_SIZE);
    expect(first.items[0].tokenId).toBe('5059');
    const second = (await getJson('/g/cicada.btc?format=json&page=2')).body;
    expect(second.items).toHaveLength(60 - PAGE_SIZE);
    expect(second.items.at(-1).tokenId).toBe('5000');
    const html = await (await get('/g/cicada.btc', { headers: BROWSER })).text();
    expect(html).toContain('href="/g/cicada.btc?page=2"');
  });

  it('skips inscriptions that cannot be manifests without downloading them', async () => {
    await get('/g/denimavenger.btc');
    expect(content.calls).toEqual([]);
  });

  it('falls back to a download only when nothing says what a token is', async () => {
    await get('/g/dyle.btc', { env: {} }); // no D1 index, chain meta read fails
    expect(content.calls).toEqual(['900']);
  });

  it('reuses the resolved gallery for a few minutes', async () => {
    await get('/g/jim.btc?format=json');
    const before = calls.length;
    await get('/g/jim.btc?format=json&page=1');
    expect(calls.length).toBe(before);
    await get('/g/jim.btc?format=json&fresh=1');
    expect(calls.length).toBeGreaterThan(before);
  });

  it('?show=created lists what the address inscribed, from the index', async () => {
    indexRows.push({ contract: V3, token_id: 777, mime: 'image/png', total_size: 10, creator: DYLE });
    indexRows.push({ contract: V1, token_id: 300, mime: 'image/png', total_size: 10, creator: DYLE });
    indexRows.push({ contract: V3, token_id: 300, mime: 'image/png', total_size: 10, creator: DYLE });
    const { body } = await getJson('/g/dyle.btc?show=created&format=json');
    expect(body.view).toBe('created');
    expect(body.items).toEqual([{ tokenId: '777', contractId: V3 }, { tokenId: '300', contractId: V3 }]);
  });
});

describe('a manifest still wins', () => {
  const gallery = {
    xtrataManifest: { kind: 'gallery', name: 'selected-works', title: 'Selected Works', bnsName: 'jim.btc' },
    items: [{ tokenId: '3613', label: 'First' }, { tokenId: '25' }]
  };

  beforeEach(() => {
    holdings[JIM].unshift({ contract: V3, id: 4000 });
    indexRows.push({ contract: V3, token_id: 4000, mime: 'application/json', total_size: 600 });
    content.byToken.set('4000', manifestResponse(gallery));
  });

  it('renders the manifest, and only the manifest-shaped holding was downloaded', async () => {
    const response = await get('/g/jim.btc', { headers: BROWSER });
    const text = await response.text();
    expect(text).toContain('Selected Works');
    expect(text).toContain('manifest #4000');
    expect([...text.matchAll(/data-token="(\d+)"/g)].map((m) => m[1])).toEqual(['3613', '25']);
    expect(content.calls).toEqual(['4000']);
  });

  it('?format=json returns the address and the manifest items', async () => {
    const { body } = await getJson('/g/jim.btc?format=json');
    expect(body).toMatchObject({ name: 'jim.btc', address: JIM, view: 'manifest', manifestTokenId: '4000' });
    expect(body.items.map((item: any) => item.tokenId)).toEqual(['3613', '25']);
  });

  it('a named gallery resolves; a missing one is a 404', async () => {
    expect((await getJson('/g/jim.btc/selected-works?format=json')).body.manifestTokenId).toBe('4000');
    expect((await get('/g/jim.btc/nope?format=json')).status).toBe(404);
  });

  it('?show=held still shows the plain list', async () => {
    const { body } = await getJson('/g/jim.btc?show=held&format=json');
    expect(body.view).toBe('held');
    expect(body.items[0].tokenId).toBe('4000');
  });
});

describe('/g/<manifest-id> behaves as before', () => {
  it('renders a manifest inscription by id, cached as immutable', async () => {
    content.byToken.set('512', manifestResponse({ xtrataManifest: { kind: 'gallery', title: 'Old Faithful', bnsName: 'dyle.btc' }, items: [{ tokenId: '7' }] }));
    const response = await get('/g/512', { headers: BROWSER });
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('public, max-age=31536000, immutable');
    const text = await response.text();
    expect(text).toContain('Old Faithful');
    expect(text).toContain('Curated by <b>dyle.btc</b>');
    const { body } = await getJson('/g/512?format=json');
    expect(body).toMatchObject({ manifestTokenId: '512', manifest: { xtrataManifest: { title: 'Old Faithful' } } });
  });

  it('an id that is not a manifest is a 404', async () => {
    expect((await get('/g/513?format=json')).status).toBe(404);
  });
});

describe('/gallery/ is the same as /g/', () => {
  it('serves the same gallery for a name', async () => {
    const viaG = (await getJson('/g/denimavenger.btc?format=json')).body;
    clearGalleryCache();
    const { response, body } = await getJson('/gallery/denimavenger.btc?format=json');
    expect(response.status).toBe(200);
    expect(body).toEqual(viaG);
  });

  it('keeps /gallery/ in the links it builds', async () => {
    holdings[CICADA] = Array.from({ length: 60 }, (_, i) => ({ contract: V3, id: 5000 + i }));
    const html = await (await get('/gallery/cicada.btc', { headers: BROWSER })).text();
    expect(html).toContain('href="/gallery/cicada.btc?page=2"');
    expect(html).toContain('href="/gallery/cicada.btc?show=created"');
    expect(html).toContain('href="/gallery/cicada.btc?format=json"');
    expect(html).not.toContain('href="/g/cicada.btc');
  });

  it('handles raw addresses, named galleries, manifest ids and unknown names', async () => {
    expect((await getJson(`/gallery/${DENIM}?format=json`)).body.address).toBe(DENIM);
    content.byToken.set('512', manifestResponse({ xtrataManifest: { kind: 'gallery', title: 'Old Faithful' }, items: [{ tokenId: '7' }] }));
    const byId = await (await get('/gallery/512', { headers: BROWSER })).text();
    expect(byId).toContain('Old Faithful');
    expect(byId).toContain('href="/gallery/512?format=json"');
    const unknown = await get('/gallery/nobody-owns-this.btc', { headers: BROWSER });
    expect(unknown.status).toBe(404);
    expect(await unknown.text()).toContain('We couldn&#39;t find a gallery for nobody-owns-this.btc');
  });

  it('is guarded on the radio host like /g/', async () => {
    const next = vi.fn(async () => new Response('ok'));
    const res = await (galleryAliasMiddleware as any)({
      request: new Request('https://radio.xtrata.test/gallery/jim.btc'),
      env: { RADIO_PPP_HOST: 'radio.xtrata.test' },
      next
    });
    expect(next).not.toHaveBeenCalled();
    expect(res.status).toBe(302);
    expect(res.headers.get('location')).toBe('https://xtrata.xyz/gallery/jim.btc');
  });

  it('no longer has a static rewrite that would shadow it', async () => {
    const { readFileSync } = await import('node:fs');
    const redirects = readFileSync(new URL('../../../public/_redirects', import.meta.url), 'utf8');
    expect(redirects).not.toMatch(/^\/gallery/m);
  });
});
