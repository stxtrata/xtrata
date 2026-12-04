import { describe, expect, it } from 'vitest';
import { mediaKey, onRequest, parseRange } from '../media/[[path]]';

const bytes = new Uint8Array(1000).map((_, i) => i % 251);
const bucket = (files: Record<string, Uint8Array>) => ({
  async head(key: string) {
    return files[key] ? { size: files[key].length, httpEtag: '"abc"' } : null;
  },
  async get(key: string, options?: { range?: { offset: number; length: number } | { suffix: number } }) {
    const file = files[key];
    if (!file) return null;
    const r = options?.range && 'offset' in options.range ? options.range : null;
    const slice = r ? file.slice(r.offset, r.offset + r.length) : file;
    return { size: file.length, httpEtag: '"abc"', body: new Response(slice).body };
  }
});
const call = (path: string, init: RequestInit = {}, files: Record<string, Uint8Array> = { 'listener/06-add-plays/add-plays-phone.mp4': bytes }) =>
  onRequest({
    request: new Request('https://xtrata.xyz/music/help/media/' + path, init),
    env: { HOWTO_MEDIA: bucket(files) },
    params: { path: path.split('?')[0].split('/') }
  });

describe('how-to media route', () => {
  it('only serves library file types on plain paths', () => {
    expect(mediaKey(['catalogue.json'])).toBe('catalogue.json');
    expect(mediaKey(['listener', '06-add-plays', 'steps-phone', '01.jpg'])).toBe('listener/06-add-plays/steps-phone/01.jpg');
    expect(mediaKey(['listener', '..', 'secret.json'])).toBeNull();
    expect(mediaKey(['.hidden.json'])).toBeNull();
    expect(mediaKey(['page.html'])).toBeNull();
    expect(mediaKey([])).toBeNull();
  });

  it('reads byte ranges the way video players send them', () => {
    expect(parseRange('bytes=0-', 1000)).toEqual({ start: 0, end: 999 });
    expect(parseRange('bytes=100-199', 1000)).toEqual({ start: 100, end: 199 });
    expect(parseRange('bytes=900-5000', 1000)).toEqual({ start: 900, end: 999 });
    expect(parseRange('bytes=-100', 1000)).toEqual({ start: 900, end: 999 });
    expect(parseRange('bytes=1000-', 1000)).toBeNull();
    expect(parseRange(null, 1000)).toBeNull();
  });

  it('serves a whole file with its type and says ranges are accepted', async () => {
    const res = await call('listener/06-add-plays/add-plays-phone.mp4');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('video/mp4');
    expect(res.headers.get('accept-ranges')).toBe('bytes');
    expect(res.headers.get('content-length')).toBe('1000');
    expect((await res.arrayBuffer()).byteLength).toBe(1000);
  });

  it('answers a range with 206 and just that slice', async () => {
    const res = await call('listener/06-add-plays/add-plays-phone.mp4', { headers: { range: 'bytes=100-199' } });
    expect(res.status).toBe(206);
    expect(res.headers.get('content-range')).toBe('bytes 100-199/1000');
    const body = new Uint8Array(await res.arrayBuffer());
    expect(body.length).toBe(100);
    expect(body[0]).toBe(bytes[100]);
  });

  it('refuses a range past the end with 416', async () => {
    const res = await call('listener/06-add-plays/add-plays-phone.mp4', { headers: { range: 'bytes=5000-' } });
    expect(res.status).toBe(416);
    expect(res.headers.get('content-range')).toBe('bytes */1000');
  });

  it('caches a versioned URL for good and anything else briefly', async () => {
    expect((await call('listener/06-add-plays/add-plays-phone.mp4?v=2026-12-04')).headers.get('cache-control')).toContain('immutable');
    expect((await call('listener/06-add-plays/add-plays-phone.mp4')).headers.get('cache-control')).not.toContain('immutable');
  });

  it('is a plain 404 for a missing file, a bad path or a missing bucket', async () => {
    expect((await call('listener/nope.mp4')).status).toBe(404);
    expect((await call('index.html')).status).toBe(404);
    const res = await onRequest({ request: new Request('https://xtrata.xyz/music/help/media/catalogue.json'), env: {}, params: { path: ['catalogue.json'] } });
    expect(res.status).toBe(404);
  });

  it('only allows GET and HEAD', async () => {
    expect((await call('catalogue.json', { method: 'POST' })).status).toBe(405);
    const head = await call('listener/06-add-plays/add-plays-phone.mp4', { method: 'HEAD' });
    expect(head.status).toBe(200);
    expect(await head.text()).toBe('');
  });
});
