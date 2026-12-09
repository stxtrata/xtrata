// /g/... — Xtrata gallery pages. Phase 1 of the Manifest Studio plan
// (see MANIFEST-STUDIO-AND-GALLERIES-PLAN.md). Data and rendering live in
// functions/lib/galleries.ts.
//
//   /g/jim.btc, /g/jim, /g/JIM.BTC → that name's gallery (BNS-V2, any case, ".btc" optional)
//   /g/SP10W2…                     → the same for a raw mainnet address (no name lookup)
//   /g/dyle.btc/selected-works     → a named gallery from the owner's profile manifest
//   /g/512                         → a specific manifest inscription id (immutable)
//   /gallery/...                   → the same as /g/... (functions/gallery/[[path]].ts); links on the
//                                    page keep whichever prefix the visitor arrived on
//
// A wallet's gallery is its newest gallery/profile manifest when it has one;
// otherwise the Xtrata inscriptions it holds, newest first and paginated.
//   ?show=held | ?show=created → that list directly (created = the index's recorded creator)
//   ?page=N                    → page N of a list (48 per page)
//   ?format=json               → resolved address + item list as JSON
//   ?fresh=1                   → skip the few-minute result cache (e.g. right after inscribing a manifest)
//
// Freshness: inscriptions are immutable, so "update" = inscribe a new manifest.
// The newest valid manifest among the address's newest holdings always wins.
import type { RuntimeEnv } from '../runtime/lib';
import { normalizeBnsName, parseStacksAddress, resolveBnsName } from '../lib/bns-names';
import {
  PAGE_SIZE,
  buildGalleryState,
  defaultContractId,
  fetchInscriptionContent,
  galleryCacheKey,
  readGalleryCache,
  readManifest,
  renderErrorPage,
  renderListPage,
  renderManifestPage,
  shortAddress,
  writeGalleryCache,
  type ShowMode
} from '../lib/galleries';

const IMMUTABLE = 'public, max-age=31536000, immutable';

const json = (body: unknown, status = 200, cache = 'public, max-age=60') =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache }
  });

const html = (body: string, cache: string, status = 200) =>
  new Response(body, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': cache }
  });

const cacheForStatus = (status: number) => (status >= 500 ? 'no-store' : 'public, max-age=60');

/**
 * Errors: JSON for ?format=json and for non-browser clients, a simple page for
 * browsers (anything that asks for text/html).
 */
const errorResponse = (
  request: Request,
  wantsJson: boolean,
  status: number,
  heading: string,
  message: string,
  extra: Record<string, unknown> = {}
) => {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  if (!wantsJson && accept.includes('text/html')) {
    return html(renderErrorPage(heading, message), cacheForStatus(status), status);
  }
  return json({ error: message, ...extra }, status, cacheForStatus(status));
};

const parsePage = (value: string | null) => {
  const page = Number.parseInt(String(value ?? ''), 10);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
};

export const onRequest: PagesFunction = async ({ request, env, params, waitUntil }) => {
  const runtimeEnv = env as RuntimeEnv;
  const wait = (promise: Promise<unknown>) => {
    try {
      waitUntil?.(promise);
    } catch {
      /* no execution context (tests) */
    }
  };
  const rawSegments: unknown[] = Array.isArray(params.path) ? params.path : [params.path];
  const segments = rawSegments
    .filter((s: unknown): s is string => typeof s === 'string' && s.length > 0)
    .map((s: string) => {
      try {
        return decodeURIComponent(s).trim();
      } catch {
        return s.trim();
      }
    })
    .filter(Boolean);
  const url = new URL(request.url);
  const wantsJson = url.searchParams.get('format') === 'json';
  // /gallery/ is an alias of /g/: keep the visitor's prefix in every link we build.
  const prefix = /^\/gallery(\/|$)/.test(url.pathname) ? '/gallery' : '/g';

  if (segments.length === 0) {
    return errorResponse(
      request,
      wantsJson,
      400,
      'Which gallery?',
      `Add a BNS name or a Stacks address to the link, like xtrata.xyz${prefix}/jim.btc.`,
      { usage: '/g/<bns-name>[/<gallery>] or /g/<stacks-address> or /g/<manifest-id>' }
    );
  }

  const [first, rawHandle] = segments;
  const handle = rawHandle ? rawHandle.toLowerCase() : null;

  // Direct, immutable manifest id.
  if (/^\d+$/.test(first)) {
    const response = await fetchInscriptionContent(runtimeEnv, wait, first, defaultContractId);
    const manifest = await readManifest(response);
    if (!manifest) {
      return errorResponse(request, wantsJson, 404, 'No gallery here', `Inscription #${first} is not an Xtrata manifest.`);
    }
    if (wantsJson) return json({ manifestTokenId: first, manifest }, 200, IMMUTABLE);
    return html(
      renderManifestPage({
        manifest,
        manifestTokenId: first,
        curatorName: manifest.xtrataManifest?.bnsName || null,
        address: null,
        jsonHref: `${prefix}/${first}?format=json`
      }),
      IMMUTABLE
    );
  }

  // A raw mainnet address skips name resolution; anything else is a BNS name.
  let name: string | null = null;
  let address = parseStacksAddress(first);
  if (address && !/^S[PM]/.test(address)) address = null; // galleries are mainnet
  if (!address) {
    name = normalizeBnsName(first);
    if (!name) {
      return errorResponse(
        request,
        wantsJson,
        404,
        `We couldn't find a gallery for ${first}`,
        `"${first}" isn't a BNS name or a Stacks address.`,
        { name: first }
      );
    }
    const lookup = await resolveBnsName(runtimeEnv, name);
    if (!lookup.checked) {
      return errorResponse(
        request,
        wantsJson,
        503,
        `We couldn't look up ${name} right now`,
        'The name service did not answer. Try again in a minute.',
        { name }
      );
    }
    if (!lookup.address) {
      return errorResponse(
        request,
        wantsJson,
        404,
        `We couldn't find a gallery for ${name}`,
        `No one owns the name ${name}, so there is no gallery to show.`,
        { name }
      );
    }
    address = lookup.address;
  }

  const label = name ?? shortAddress(address);
  const showParam = url.searchParams.get('show');
  const show: ShowMode = showParam === 'created' ? 'created' : showParam === 'held' ? 'held' : 'default';
  const basePath = `${prefix}/${encodeURIComponent(name ?? address)}${handle ? `/${encodeURIComponent(handle)}` : ''}`;

  const key = galleryCacheKey(address, show, handle);
  let state = url.searchParams.get('fresh') === '1' ? null : await readGalleryCache(key);
  if (!state) {
    const built = await buildGalleryState({ env: runtimeEnv, waitUntil: wait, address, show, handle, label });
    if (!built.ok) {
      const heading = built.status === 404 ? `We couldn't find a gallery for ${label}${handle ? `/${handle}` : ''}` : `We couldn't load ${label}'s gallery right now`;
      return errorResponse(request, wantsJson, built.status, heading, built.message, { name, address });
    }
    state = built.state;
    writeGalleryCache(key, state, wait);
  }

  if (state.view === 'manifest' && state.manifest) {
    const { manifest, tokenId, viaProfile } = state.manifest;
    if (wantsJson) {
      const items = (manifest.items || [])
        .filter((item) => /^\d+$/.test(String(item.tokenId || '')))
        .map((item) => ({ tokenId: String(item.tokenId), contractId: item.contractId || null, label: item.label || null }));
      return json({ name, address, view: 'manifest', manifestTokenId: tokenId, viaProfile, items, manifest });
    }
    return html(
      renderManifestPage({
        manifest,
        manifestTokenId: tokenId,
        curatorName: name,
        address,
        jsonHref: `${basePath}?format=json`,
        heldHref: handle ? null : `${basePath}?show=held`
      }),
      'public, max-age=60'
    );
  }

  const view = state.view === 'created' ? 'created' : 'held';
  const totalItems = state.items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const page = Math.min(parsePage(url.searchParams.get('page')), totalPages);
  const items = state.items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (wantsJson) {
    return json({
      name,
      address,
      view,
      title: view === 'created' ? `Inscriptions created by ${label}` : `${label}'s inscriptions`,
      page,
      pageSize: PAGE_SIZE,
      totalItems,
      totalPages,
      truncated: state.truncated,
      complete: state.complete,
      items
    });
  }
  return html(
    renderListPage({
      view,
      label,
      basePath,
      items,
      page,
      totalPages,
      totalItems,
      truncated: state.truncated,
      complete: state.complete
    }),
    'public, max-age=60'
  );
};
