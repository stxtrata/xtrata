// Data and rendering for /g/ gallery pages (functions/g/[[path]].ts).
// Phase 1 of MANIFEST-STUDIO-AND-GALLERIES-PLAN.md.
//
// A wallet's gallery is, in order of preference:
//   1. its newest inscribed gallery/profile manifest (a manifest always wins);
//   2. otherwise the inscriptions it holds, newest first ("<name>'s inscriptions").
// ?show=held and ?show=created ask for a list directly, skipping the manifest.
import contractRegistry from '../../src/data/contract-registry.json';
import { onRequest as onRuntimeContentRequest } from '../runtime/content';
import { fetchRuntimeMeta, getRuntimeApiBases, parseRuntimeContractRef, type RuntimeEnv } from '../runtime/lib';
import { fetchHiroWithKeys } from './hiro-keys';
import { queryAll } from './db';

type RegistryEntry = { address: string; contractName: string; network: string };

export const NFT_ASSET_NAME = 'xtrata-inscription';
export const PAGE_SIZE = 48;
/** Newest holdings inspected when hunting for manifests. */
export const SCAN_LIMIT = 48;
const HOLDINGS_PAGE_LIMIT = 200;
/** Holdings beyond this are not listed (the page says so). */
export const MAX_ITEMS = 2000;
export const MAX_MANIFEST_BYTES = 262144;
/** How long a resolved gallery is reused: a full read 5 minutes, a partial one 1 minute. */
export const STATE_CACHE_SECONDS = 300;
const PARTIAL_CACHE_SECONDS = 60;
const STATE_CACHE_ORIGIN = 'https://xtrata-gallery-cache.local';
const STATE_CACHE_VERSION = 'v1';
const META_CONCURRENCY = 6;

/** Every mainnet core, oldest first (registry order). */
export const mainnetContracts = (contractRegistry as RegistryEntry[])
  .filter((entry) => entry.network === 'mainnet')
  .map((entry) => `${entry.address}.${entry.contractName}`);
export const defaultContractId = mainnetContracts[mainnetContracts.length - 1] || '';
const contractRank = new Map(mainnetContracts.map((id, index) => [id, index]));
/** Newest core first: the order tiles probe for content. */
export const contentLadder = [...mainnetContracts].reverse();

type Wait = (promise: Promise<unknown>) => void;
export type Holding = { tokenId: string; contractId: string };
export type Envelope = {
  xtrataManifest?: {
    kind?: string;
    name?: string;
    title?: string;
    description?: string;
    bnsName?: string;
    supersedes?: string | null;
  };
  items?: Array<{ tokenId?: string; contractId?: string; label?: string; media?: string }>;
  galleries?: Array<{ name?: string; manifestId?: string; title?: string; default?: boolean }>;
  display?: { mode?: string; cover?: string };
};
export type ShowMode = 'default' | 'held' | 'created';
export type GalleryState = {
  v: 1;
  address: string;
  view: 'manifest' | 'held' | 'created';
  manifest: { tokenId: string; contractId: string; manifest: Envelope; viaProfile: boolean } | null;
  items: Holding[];
  /** More items exist than were listed (MAX_ITEMS). */
  truncated: boolean;
  /** false when a read failed partway (a list page, a manifest probe): reused for a minute only. */
  complete: boolean;
  /** Manifest probes that had to download content (for diagnostics). */
  manifestDownloads: number;
};
export type StateResult = { ok: true; state: GalleryState } | { ok: false; status: 404 | 503; message: string };

const hiroBase = (env: RuntimeEnv) =>
  String(env.HIRO_API_BASE_MAINNET ?? '').trim().replace(/\/$/, '') || 'https://api.hiro.so';

/** One entry per token id, keeping the newest core's copy (migrated tokens keep their id), newest id first. */
const dedupeNewestFirst = (rows: Holding[]) => {
  const byId = new Map<string, Holding>();
  for (const row of rows) {
    const existing = byId.get(row.tokenId);
    if (!existing || (contractRank.get(row.contractId) ?? -1) > (contractRank.get(existing.contractId) ?? -1)) {
      byId.set(row.tokenId, row);
    }
  }
  return [...byId.values()].sort((a, b) => Number(b.tokenId) - Number(a.tokenId));
};

/** Inscriptions the address holds on every mainnet core. `ok:false` = could not check, never "holds nothing". */
export const listHeld = async (
  env: RuntimeEnv,
  address: string
): Promise<{ ok: true; items: Holding[]; truncated: boolean; complete: boolean } | { ok: false }> => {
  const identifiers = mainnetContracts.map((id) => `${id}::${NFT_ASSET_NAME}`).join(',');
  const rows: Holding[] = [];
  let offset = 0;
  let total = 0;
  let complete = true;
  while (offset < MAX_ITEMS) {
    const url =
      `${hiroBase(env)}/extended/v1/tokens/nft/holdings?principal=${encodeURIComponent(address)}` +
      `&asset_identifiers=${encodeURIComponent(identifiers)}&limit=${HOLDINGS_PAGE_LIMIT}&offset=${offset}`;
    let data: { total?: unknown; results?: Array<{ asset_identifier?: string; value?: { repr?: string } }> };
    try {
      const response = await fetchHiroWithKeys(env, url, { headers: { accept: 'application/json' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      data = (await response.json()) as typeof data;
    } catch {
      if (offset === 0) return { ok: false };
      complete = false; // later page failed: show what we have, reuse it briefly
      break;
    }
    const results = Array.isArray(data?.results) ? data.results : [];
    total = Number(data?.total ?? 0) || 0;
    for (const row of results) {
      const contractId = String(row.asset_identifier ?? '').split('::')[0];
      const tokenId = String(row.value?.repr ?? '').replace(/^u/, '');
      if (contractRank.has(contractId) && /^\d+$/.test(tokenId)) rows.push({ tokenId, contractId });
    }
    offset += results.length;
    if (results.length < HOLDINGS_PAGE_LIMIT || offset >= total) break;
  }
  return { ok: true, items: dedupeNewestFirst(rows), truncated: total > offset, complete };
};

/**
 * Inscriptions whose recorded creator is the address, from the inscription
 * index (the creator stored from get-inscription-meta when the token was
 * indexed). `ok:false` = the index could not be read.
 */
export const listCreated = async (
  env: RuntimeEnv,
  address: string
): Promise<{ ok: true; items: Holding[]; truncated: boolean; complete: boolean } | { ok: false }> => {
  const limit = MAX_ITEMS * 2; // migrated tokens can appear once per core before de-duplication
  try {
    const result = await queryAll(
      env as Parameters<typeof queryAll>[0],
      `SELECT contract, token_id FROM inscription_index
        WHERE creator = ? AND contract IN (${mainnetContracts.map(() => '?').join(',')})
        ORDER BY token_id DESC LIMIT ?`,
      [address, ...mainnetContracts, limit]
    );
    const rows = ((result.results ?? []) as Array<{ contract?: string; token_id?: number }>)
      .map((row) => ({ contractId: String(row.contract ?? ''), tokenId: String(row.token_id ?? '') }))
      .filter((row) => contractRank.has(row.contractId) && /^\d+$/.test(row.tokenId));
    const items = dedupeNewestFirst(rows);
    return { ok: true, items: items.slice(0, MAX_ITEMS), truncated: items.length > MAX_ITEMS || rows.length >= limit, complete: true };
  } catch {
    return { ok: false };
  }
};

export const fetchInscriptionContent = async (env: RuntimeEnv, waitUntil: Wait, tokenId: string, contractId: string) => {
  const url = new URL('https://internal/runtime/content');
  url.searchParams.set('contractId', contractId || defaultContractId);
  url.searchParams.set('tokenId', tokenId);
  url.searchParams.set('network', 'mainnet');
  return onRuntimeContentRequest({
    request: new Request(url.toString()),
    env,
    waitUntil
  } as Parameters<typeof onRuntimeContentRequest>[0]);
};

export const readManifest = async (response: Response): Promise<Envelope | null> => {
  const type = (response.headers.get('content-type') || '').toLowerCase();
  const length = Number(response.headers.get('content-length') || '0');
  const looksJson = type.includes('json') || type.includes('text/plain');
  if (!response.ok || !looksJson || length > MAX_MANIFEST_BYTES) {
    try { await response.body?.cancel(); } catch { /* noop */ }
    return null;
  }
  try {
    const text = await response.text();
    if (text.length > MAX_MANIFEST_BYTES) return null;
    const parsed = JSON.parse(text) as Envelope;
    return parsed && typeof parsed === 'object' && parsed.xtrataManifest ? parsed : null;
  } catch {
    return null;
  }
};

/** Could this inscription be a manifest? Manifests are small JSON (or text/plain JSON). */
export const isManifestShaped = (mime: string, size: number) => {
  const type = mime.trim().toLowerCase();
  return (type.includes('json') || type.startsWith('text/plain')) && Number.isFinite(size) && size <= MAX_MANIFEST_BYTES;
};

type Shape = { mime: string; size: number };
const shapeKey = (holding: Holding) => `${holding.contractId}:${holding.tokenId}`;

/** Mime and size for many tokens in one D1 query. Missing rows (or no index) are simply absent. */
const indexedShapes = async (env: RuntimeEnv, holdings: Holding[]) => {
  const shapes = new Map<string, Shape>();
  const ids = [...new Set(holdings.map((holding) => Number(holding.tokenId)))].filter(Number.isSafeInteger);
  if (!ids.length) return shapes;
  try {
    const result = await queryAll(
      env as Parameters<typeof queryAll>[0],
      `SELECT contract, token_id, mime, total_size FROM inscription_index
        WHERE token_id IN (${ids.map(() => '?').join(',')})
          AND contract IN (${mainnetContracts.map(() => '?').join(',')})`,
      [...ids, ...mainnetContracts]
    );
    for (const row of (result.results ?? []) as Array<{ contract?: string; token_id?: number; mime?: string | null; total_size?: number | null }>) {
      const mime = String(row.mime ?? '').trim();
      const size = Number(row.total_size);
      if (mime && Number.isFinite(size)) shapes.set(`${row.contract}:${row.token_id}`, { mime, size });
    }
  } catch {
    // No index: the chain meta read below stands in.
  }
  return shapes;
};

/** One get-inscription-meta read: far cheaper than downloading the content. null = could not tell. */
const chainShape = async (env: RuntimeEnv, holding: Holding): Promise<Shape | null> => {
  const contract = parseRuntimeContractRef(holding.contractId);
  if (!contract) return null;
  try {
    const meta = await fetchRuntimeMeta({
      env,
      apiBases: getRuntimeApiBases('mainnet', env),
      contract,
      tokenId: BigInt(holding.tokenId)
    });
    return meta ? { mime: meta.mimeType, size: Number(meta.totalSize) } : null;
  } catch {
    return null;
  }
};

const mapWithConcurrency = async <T, R>(items: T[], limit: number, task: (item: T) => Promise<R>) => {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await task(items[index]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
};

const kindOf = (found: { manifest: Envelope }) => found.manifest.xtrataManifest?.kind || '';
const isGalleryKind = (kind: string) => kind === 'gallery' || kind === 'creator-collection';

/**
 * Look for manifests among the newest holdings. Anything whose meta says it
 * cannot be a manifest (wrong mime type, too big) is skipped before its content
 * is downloaded; only tokens we know nothing about fall back to a download.
 */
export const findManifests = async (env: RuntimeEnv, waitUntil: Wait, holdings: Holding[]) => {
  const candidates = holdings.slice(0, SCAN_LIMIT);
  const shapes = await indexedShapes(env, candidates);
  const unknown = candidates.filter((holding) => !shapes.has(shapeKey(holding)));
  const chain = await mapWithConcurrency(unknown, META_CONCURRENCY, (holding) => chainShape(env, holding));
  unknown.forEach((holding, index) => {
    const shape = chain[index];
    if (shape) shapes.set(shapeKey(holding), shape);
  });

  const found: Array<Holding & { manifest: Envelope }> = [];
  let complete = true;
  let downloads = 0;
  for (const holding of candidates) {
    const shape = shapes.get(shapeKey(holding));
    if (shape && !isManifestShaped(shape.mime, shape.size)) continue;
    downloads += 1;
    try {
      const response = await fetchInscriptionContent(env, waitUntil, holding.tokenId, holding.contractId);
      if (response.status >= 500) complete = false;
      const manifest = await readManifest(response);
      if (manifest) found.push({ ...holding, manifest });
    } catch {
      complete = false;
    }
    // One profile + one gallery is enough to render.
    if (found.some((entry) => kindOf(entry) === 'profile') && found.some((entry) => isGalleryKind(kindOf(entry)))) break;
  }
  return { found, complete, downloads };
};

/** The manifest a page should show, following a profile's gallery pointers first. */
const pickManifest = async (
  env: RuntimeEnv,
  waitUntil: Wait,
  found: Array<Holding & { manifest: Envelope }>,
  handle: string | null
) => {
  const profile = found.find((entry) => kindOf(entry) === 'profile');
  if (profile && Array.isArray(profile.manifest.galleries) && profile.manifest.galleries.length) {
    const galleries = profile.manifest.galleries;
    const entry = handle ? galleries.find((g) => g.name === handle) : galleries.find((g) => g.default) || galleries[0];
    if (entry && /^\d+$/.test(String(entry.manifestId || ''))) {
      const response = await fetchInscriptionContent(env, waitUntil, String(entry.manifestId), defaultContractId);
      const manifest = await readManifest(response);
      if (manifest) {
        return { tokenId: String(entry.manifestId), contractId: defaultContractId, manifest, viaProfile: true };
      }
    }
  }
  // No profile (or a broken pointer): the newest gallery-like manifest held by the address.
  const direct = found.find(
    (entry) => isGalleryKind(kindOf(entry)) && (!handle || entry.manifest.xtrataManifest?.name === handle)
  );
  return direct ? { tokenId: direct.tokenId, contractId: direct.contractId, manifest: direct.manifest, viaProfile: false } : null;
};

export const buildGalleryState = async (params: {
  env: RuntimeEnv;
  waitUntil: Wait;
  address: string;
  show: ShowMode;
  handle: string | null;
  label: string;
}): Promise<StateResult> => {
  const { env, waitUntil, address, show, handle, label } = params;
  const list = show === 'created' ? await listCreated(env, address) : await listHeld(env, address);
  if (!list.ok) {
    return {
      ok: false,
      status: 503,
      message:
        show === 'created'
          ? `We couldn't read the inscription index for ${label} right now. Try again in a minute.`
          : `We couldn't load the inscriptions held by ${label} right now. Try again in a minute.`
    };
  }
  let complete = list.complete;
  let manifestDownloads = 0;
  let manifest: GalleryState['manifest'] = null;
  if (show === 'default') {
    const scan = await findManifests(env, waitUntil, list.items);
    manifestDownloads = scan.downloads;
    complete = complete && scan.complete;
    manifest = await pickManifest(env, waitUntil, scan.found, handle);
  }
  if (handle && !manifest) {
    return { ok: false, status: 404, message: `${label} has no gallery called "${handle}".` };
  }
  return {
    ok: true,
    state: {
      v: 1,
      address,
      view: manifest ? 'manifest' : show === 'created' ? 'created' : 'held',
      manifest,
      items: list.items,
      truncated: list.truncated,
      complete,
      manifestDownloads
    }
  };
};

// ------------------------------------------------------------------ cache

const memoryCache = new Map<string, { expires: number; state: GalleryState }>();
const MEMORY_CACHE_LIMIT = 200;
/** For tests. */
export const clearGalleryCache = () => memoryCache.clear();

const edgeCache = () => (globalThis as { caches?: { default?: Cache } }).caches?.default ?? null;
const cacheRequest = (key: string) =>
  new Request(`${STATE_CACHE_ORIGIN}/${STATE_CACHE_VERSION}/${encodeURIComponent(key)}`, { method: 'GET' });

export const galleryCacheKey = (address: string, show: ShowMode, handle: string | null) =>
  `${address}|${show}|${handle ?? ''}`;

export const readGalleryCache = async (key: string, now = Date.now()): Promise<GalleryState | null> => {
  const hit = memoryCache.get(key);
  if (hit && hit.expires > now) return hit.state;
  if (hit) memoryCache.delete(key);
  const cache = edgeCache();
  if (!cache) return null;
  try {
    const response = await cache.match(cacheRequest(key));
    if (!response) return null;
    const state = (await response.json()) as GalleryState;
    return state && state.v === 1 && typeof state.address === 'string' && Array.isArray(state.items) ? state : null;
  } catch {
    return null;
  }
};

export const writeGalleryCache = (key: string, state: GalleryState, waitUntil: Wait, now = Date.now()) => {
  const seconds = state.complete ? STATE_CACHE_SECONDS : PARTIAL_CACHE_SECONDS;
  if (memoryCache.size >= MEMORY_CACHE_LIMIT) {
    const oldest = memoryCache.keys().next().value;
    if (oldest !== undefined) memoryCache.delete(oldest);
  }
  memoryCache.set(key, { expires: now + seconds * 1000, state });
  const cache = edgeCache();
  if (!cache) return;
  const response = new Response(JSON.stringify(state), {
    headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${seconds}` }
  });
  waitUntil(cache.put(cacheRequest(key), response).catch(() => undefined));
};

// ------------------------------------------------------------- rendering

export const escapeHtml = (value: unknown) =>
  String(value ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string
  );

export const shortAddress = (address: string) => `${address.slice(0, 6)}…${address.slice(-4)}`;

const STYLE = `
  :root{color-scheme:dark;--bg:#0b0e14;--panel:#121723;--line:#243044;--ink:#e6edf6;--mut:#8b9bb4;--acc:#3ea6ff}
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  header{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--line)}
  header a.home{flex:none;display:block}
  header img{width:28px;height:28px;border-radius:7px;display:block}
  .crumb{font-weight:800}.crumb a{color:var(--acc);text-decoration:none}
  .badge{margin-left:auto;font-size:11px;color:var(--mut);border:1px solid var(--line);border-radius:999px;padding:3px 10px}
  main{max-width:1180px;margin:0 auto;padding:28px 18px 64px}
  h1{margin:0 0 4px;font-size:26px}
  .meta{color:var(--mut);font-size:13px;margin-bottom:6px}
  .meta b{color:var(--ink)}
  .meta a,.desc a,.pager a{color:var(--acc)}
  .desc{color:var(--mut);max-width:720px;margin:10px 0 26px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
  .tile{display:block;background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden;color:inherit;text-decoration:none;transition:border-color .12s}
  .tile:hover{border-color:var(--acc)}
  .tile-media{aspect-ratio:1/1;background:#0e131d}
  .tile-media img,.tile-media iframe{width:100%;height:100%;object-fit:cover;border:0;display:block}
  .tile-label{padding:9px 12px;font-size:12.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tile-wait{display:grid;place-items:center;height:100%;color:var(--mut);font-family:ui-monospace,monospace;font-size:12px;text-align:center}
  .pager{display:flex;gap:16px;align-items:center;justify-content:center;margin:28px 0 0;color:var(--mut);font-size:13px}
  footer{padding:18px 20px;color:var(--mut);font-size:12px;text-align:center;border-top:1px solid var(--line)}
  footer a{color:var(--acc)}`;

// Tiles are hydrated client-side via a content-source ladder: migrated tokens
// keep their id on the newest core but their chunks stay on the core they were
// minted on, so each tile tries its own core first, then the others newest
// first, and uses the first real response. Runtime errors are non-2xx JSON, so
// an OK JSON answer is genuine JSON content: it is kept as a last resort in case
// no other core has a non-JSON copy.
const hydrationScript = () => `<script>
(function(){
  var CORES=${JSON.stringify(contentLadder)};
  async function probe(url){
    try{var r=await fetch(url);var t=(r.headers.get('content-type')||'').toLowerCase();
      try{r.body&&r.body.cancel&&r.body.cancel()}catch(e){}
      return r.ok?{url:url,type:t}:null;
    }catch(e){return null}
  }
  async function resolve(id,first){
    var order=first&&CORES.indexOf(first)>=0?[first].concat(CORES.filter(function(c){return c!==first})):CORES;
    var jsonHit=null;
    for(var i=0;i<order.length;i++){
      var m=await probe('/runtime/content?contractId='+encodeURIComponent(order[i])+'&tokenId='+id+'&network=mainnet');
      if(!m)continue;
      if(m.type.indexOf('application/json')===-1)return m;
      if(!jsonHit)jsonHit=m;
    }
    return jsonHit;
  }
  var tiles=Array.prototype.slice.call(document.querySelectorAll('.tile[data-token]'));
  var queue=tiles.slice();
  function next(){
    var tile=queue.shift();if(!tile)return;
    var id=tile.getAttribute('data-token');
    resolve(id,tile.getAttribute('data-contract')).then(function(m){
      var box=tile.querySelector('.tile-media');
      if(!m){box.innerHTML='<div class="tile-wait">#'+id+'<br>unreachable</div>';}
      else if(m.type.indexOf('image/')===0){box.innerHTML='<img loading="lazy" src="'+m.url+'" alt="#'+id+'" />';tile.href=m.url;}
      else{box.innerHTML='<iframe loading="lazy" src="'+m.url+'" sandbox="allow-scripts allow-same-origin" title="#'+id+'"></iframe>';tile.href=m.url;}
      next();
    });
  }
  // hydrate 4 tiles at a time
  for(var k=0;k<4;k++)next();
})();
</script>`;

export const renderTile = (item: { tokenId?: string; contractId?: string; label?: string }) => {
  const id = escapeHtml(item.tokenId);
  const label = escapeHtml(item.label || `#${item.tokenId}`);
  const contract = item.contractId && contractRank.has(item.contractId) ? ` data-contract="${escapeHtml(item.contractId)}"` : '';
  return `<a class="tile" data-token="${id}"${contract} href="/inscription/${id}" target="_blank" rel="noopener"><div class="tile-media"><div class="tile-wait">#${id}</div></div><div class="tile-label">${label}</div></a>`;
};

export const renderPage = (params: {
  title: string;
  badge: string;
  heading: string;
  metaHtml: string;
  descriptionHtml?: string;
  gridHtml: string;
  pagerHtml?: string;
  footerHtml: string;
}) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(params.title)} · Xtrata Gallery</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<style>${STYLE}
</style>
</head>
<body>
<header>
  <a class="home" href="/" title="Xtrata home"><img src="/favicon.svg" alt="Xtrata" /></a>
  <span class="crumb"><a href="/">XTRATA</a> · Galleries</span>
  <span class="badge">${escapeHtml(params.badge)}</span>
</header>
<main>
  <h1>${escapeHtml(params.heading)}</h1>
  <div class="meta">${params.metaHtml}</div>
  ${params.descriptionHtml ?? ''}
  <div class="grid">${params.gridHtml}</div>
  ${params.pagerHtml ?? ''}
</main>
${hydrationScript()}
<footer>${params.footerHtml}</footer>
</body>
</html>`;

/** A manifest gallery, as the page has always shown it. */
export const renderManifestPage = (params: {
  manifest: Envelope;
  manifestTokenId: string;
  curatorName: string | null;
  address: string | null;
  jsonHref: string;
  heldHref?: string | null;
}) => {
  const { manifest, manifestTokenId, curatorName, address } = params;
  const head = manifest.xtrataManifest || {};
  const items = (manifest.items || []).filter((item) => /^\d+$/.test(String(item.tokenId || '')));
  const title = head.title || head.name || 'Xtrata Gallery';
  const kind = head.kind === 'creator-collection' ? 'Owner-attested collection' : 'Curated gallery';
  const mode = manifest.display?.mode || 'viewing';
  const curator = curatorName || head.bnsName || (address ? shortAddress(address) : 'unknown');
  const previous = head.supersedes ? ` · <a href="/g/${escapeHtml(head.supersedes)}">previous version</a>` : '';
  const held = params.heldHref ? ` · <a href="${escapeHtml(params.heldHref)}">all held inscriptions</a>` : '';
  return renderPage({
    title,
    badge: `${kind} · manifest #${manifestTokenId}`,
    heading: title,
    metaHtml: `Curated by <b>${escapeHtml(curator)}</b> · ${items.length} item${items.length === 1 ? '' : 's'} · ${escapeHtml(mode)} gallery${previous}${held}`,
    descriptionHtml: head.description ? `<p class="desc">${escapeHtml(head.description)}</p>` : '',
    gridHtml: items.map(renderTile).join('\n') || '<p class="meta">This manifest lists no items yet.</p>',
    footerHtml: `Galleries are immutable Xtrata manifests — the newest manifest inscribed by the name's owner is always shown. <a href="${escapeHtml(params.jsonHref)}">Raw JSON</a>`
  });
};

/** The default gallery: a list of held (or created) inscriptions, one page of it. */
export const renderListPage = (params: {
  view: 'held' | 'created';
  label: string;
  basePath: string;
  items: Holding[];
  page: number;
  totalPages: number;
  totalItems: number;
  truncated: boolean;
  complete: boolean;
}) => {
  const { view, label, basePath, page, totalPages, totalItems } = params;
  const showParam = view === 'created' ? 'show=created&' : '';
  const pageHref = (n: number) => `${basePath}?${showParam}page=${n}`;
  const heading = view === 'created' ? `Inscriptions created by ${label}` : `${label}'s inscriptions`;
  const count = `${totalItems}${params.truncated ? '+' : ''} inscription${totalItems === 1 ? '' : 's'}`;
  const other =
    view === 'created'
      ? `<a href="${escapeHtml(basePath)}">inscriptions held</a>`
      : `<a href="${escapeHtml(`${basePath}?show=created`)}">inscriptions created by this wallet</a>`;
  const notes: string[] = [];
  if (params.truncated) notes.push(`Showing the newest ${totalItems}.`);
  if (!params.complete) notes.push('Some of the list could not be loaded just now; refresh in a minute for the rest.');
  const empty =
    view === 'created'
      ? '<p class="meta">No inscriptions created by this wallet were found in the Xtrata index.</p>'
      : '<p class="meta">This wallet doesn’t hold any Xtrata inscriptions yet.</p>';
  const pager =
    totalPages > 1
      ? `<nav class="pager">${page > 1 ? `<a href="${escapeHtml(pageHref(page - 1))}">← Newer</a>` : '<span></span>'}<span>Page ${page} of ${totalPages}</span>${page < totalPages ? `<a href="${escapeHtml(pageHref(page + 1))}">Older →</a>` : '<span></span>'}</nav>`
      : '';
  const jsonHref = `${basePath}?${showParam}format=json${page > 1 ? `&page=${page}` : ''}`;
  return renderPage({
    title: heading,
    badge: view === 'created' ? 'Created inscriptions' : 'Held inscriptions',
    heading,
    metaHtml: `<b>${escapeHtml(count)}</b>, newest first · see ${other}${notes.length ? ` · ${escapeHtml(notes.join(' '))}` : ''}`,
    gridHtml: params.items.map((item) => renderTile(item)).join('\n') || empty,
    pagerHtml: pager,
    footerHtml: `No gallery manifest is inscribed for this wallet, so its Xtrata inscriptions are shown instead. <a href="${escapeHtml(jsonHref)}">Raw JSON</a>`
  });
};

export const renderErrorPage = (heading: string, message: string) =>
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(heading)} · Xtrata Gallery</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<style>${STYLE}
  .box{max-width:560px;margin:12vh auto 0;text-align:center}
  .box p{color:var(--mut)}
  .box a.btn{display:inline-block;margin-top:14px;padding:9px 18px;border:1px solid var(--acc);border-radius:999px;color:var(--acc);text-decoration:none;font-weight:700}
</style>
</head>
<body>
<header>
  <a class="home" href="/" title="Xtrata home"><img src="/favicon.svg" alt="Xtrata" /></a>
  <span class="crumb"><a href="/">XTRATA</a> · Galleries</span>
</header>
<main><div class="box">
  <h1>${escapeHtml(heading)}</h1>
  <p>${escapeHtml(message)}</p>
  <a class="btn" href="/">Go to Xtrata</a>
</div></main>
</body>
</html>`;
