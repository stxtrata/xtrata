// GET /music/help/media/<path>
//
// Serves the how-to library (videos, posters, step screenshots and catalogue.json) from its own R2
// bucket, binding HOWTO_MEDIA (bucket xtrata-howto-media). The files are made by
// scripts/howto-recorder and uploaded with scripts/howto-recorder/upload-library.mjs; nothing here
// writes to the bucket.
//
// Video players ask for byte ranges (seeking, and Safari will not play without them), so a Range
// header is answered with 206 and the slice. A URL that carries ?v= never changes content and is
// cached for a year; anything else is cached briefly so a replaced file shows up.
//
// If the binding is missing or the object is not there the answer is a plain 404, and the How-to
// page says the video is unavailable.

type R2Range = { offset: number; length: number } | { suffix: number };
type MediaObject = {
  body: ReadableStream<Uint8Array> | null;
  size: number;
  httpEtag?: string;
};
type MediaBucket = {
  get(key: string, options?: { range?: R2Range }): Promise<MediaObject | null>;
  head(key: string): Promise<{ size: number; httpEtag?: string } | null>;
};
type MediaEnv = { HOWTO_MEDIA?: MediaBucket };

const TYPES: Record<string, string> = {
  mp4: 'video/mp4',
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  json: 'application/json; charset=utf-8',
  md: 'text/markdown; charset=utf-8'
};

const IMMUTABLE = 'public, max-age=31536000, immutable';
const SHORT = 'public, max-age=300, s-maxage=3600';

const notFound = () =>
  new Response(null, { status: 404, headers: { 'cache-control': 'public, max-age=60', 'x-content-type-options': 'nosniff' } });

/** The object key for a request path, or null when the path is not one this route serves. */
export const mediaKey = (parts: string[]): string | null => {
  if (!parts.length || parts.length > 6) return null;
  for (const part of parts) {
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,80}$/.test(part) || part.includes('..')) return null;
  }
  const ext = parts[parts.length - 1].split('.').pop()?.toLowerCase() ?? '';
  return TYPES[ext] ? parts.join('/') : null;
};

/** A single "bytes=a-b" range against a file of `size` bytes, or null when the header is absent or unusable. */
export const parseRange = (header: string | null, size: number): { start: number; end: number } | null => {
  const m = /^bytes=(\d*)-(\d*)$/.exec((header ?? '').trim());
  if (!m || (m[1] === '' && m[2] === '')) return null;
  if (m[1] === '') {
    const suffix = Number(m[2]);
    if (!suffix) return null;
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }
  const start = Number(m[1]);
  const end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  return start <= end && start < size ? { start, end } : null;
};

export const onRequest = async (context: {
  request: Request;
  env: MediaEnv;
  params?: Record<string, string | string[] | undefined>;
}): Promise<Response> => {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
  }
  const raw = context.params?.path;
  const key = mediaKey(Array.isArray(raw) ? raw : raw ? [raw] : []);
  const bucket = env.HOWTO_MEDIA;
  if (!key || !bucket) return notFound();

  const head = await bucket.head(key);
  if (!head) return notFound();

  const ext = key.split('.').pop()?.toLowerCase() ?? '';
  const headers = new Headers({
    'content-type': TYPES[ext],
    'accept-ranges': 'bytes',
    'cache-control': new URL(request.url).searchParams.has('v') ? IMMUTABLE : SHORT,
    'x-content-type-options': 'nosniff'
  });
  if (head.httpEtag) headers.set('etag', head.httpEtag);

  const wanted = request.headers.get('range');
  const range = parseRange(wanted, head.size);
  if (wanted && !range) {
    headers.set('content-range', `bytes */${head.size}`);
    return new Response(null, { status: 416, headers });
  }
  if (range) {
    const length = range.end - range.start + 1;
    headers.set('content-range', `bytes ${range.start}-${range.end}/${head.size}`);
    headers.set('content-length', String(length));
    if (request.method === 'HEAD') return new Response(null, { status: 206, headers });
    const part = await bucket.get(key, { range: { offset: range.start, length } });
    return part ? new Response(part.body, { status: 206, headers }) : notFound();
  }
  headers.set('content-length', String(head.size));
  if (request.method === 'HEAD') return new Response(null, { status: 200, headers });
  const object = await bucket.get(key);
  return object ? new Response(object.body, { status: 200, headers }) : notFound();
};
