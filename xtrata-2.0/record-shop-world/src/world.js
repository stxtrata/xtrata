// What makes this copy the World shop (record-shop-world), and nothing else: the old shop (record-shop/) is untouched.
//  - Where the catalogue comes from: `site` (the old shop's read-only catalogue endpoint, so the copy works today) or
//    `chain` (the xtrata-music-registry-v1 event log, no Xtrata server). ?data=site|chain, ?net=mainnet|testnet,
//    ?registry=<contract id>, ?node=<api base> (repeatable), or the same keys in XTRATA_SHOP_CONFIG.
//  - Running inside the arcade (a room page): the hall's XA_ROOM bridge, `ready()` once drawn, links that never
//    navigate the room's frame away, and the bottom-left corner left clear for the hall's RADIO button.
import { catalogueFromChain, NODES } from './registry.js';

const qs = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
const cfg = (window.XTRATA_SHOP_CONFIG = window.XTRATA_SHOP_CONFIG || {});
const SITE = 'https://xtrata.xyz';

// Read-only defaults that point at the OLD shop's endpoint by absolute address (this page may sit at another path,
// or in an about:srcdoc frame inside the arcade). The copy never writes to the old shop's server.
if (cfg.catalogueUrl === undefined) cfg.catalogueUrl = SITE + '/music/shop/catalogue';
if (cfg.reportLengths === undefined) cfg.reportLengths = false;

export const room = window.XA_ROOM || null;
const net = qs.get('net') || cfg.net || (room && room.network) || 'mainnet';
export const WORLD = {
  data: qs.get('data') || cfg.data || 'site',
  net,
  registry: qs.get('registry') || cfg.registry || '',
  nodes: qs.getAll('node').length ? qs.getAll('node') : cfg.nodes || (room && Array.isArray(room.apiBases) && room.apiBases.length ? [...room.apiBases, ...(NODES[net] || [])] : NODES[net] || NODES.mainnet),
  inRoom: !!room,
  source: null
};

/** The catalogue to use, or null to keep the built-in snapshot. Never throws. */
export async function loadCatalogue(notes) {
  if (window.XTRATA_SHOP_DATA) return { raw: window.XTRATA_SHOP_DATA, label: 'window.XTRATA_SHOP_DATA' };
  if (qs.has('nodata') || qs.has('offline')) return null;
  if (WORLD.data === 'chain') {
    if (!WORLD.registry) { notes.push('No registry contract set (?registry=…), so the built-in catalogue is shown.'); return null; }
    try {
      const raw = await catalogueFromChain({ nodes: WORLD.nodes, contract: WORLD.registry });
      WORLD.source = raw.registry;
      return { raw, label: `chain: ${WORLD.registry} (${raw.registry.events} events, checked)` };
    } catch (e) { notes.push('Could not read the catalogue from the chain (' + e.message + '). Showing the built-in catalogue.'); return null; }
  }
  if (!/^(https?|about):$/.test(location.protocol)) return null;   // file:// test runs keep the snapshot, as the old shop does
  try {
    const r = await Promise.race([fetch(cfg.catalogueUrl, { cache: 'no-cache' }), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))]);
    if (r.ok && /json/.test(r.headers.get('content-type') || '')) return { raw: await r.json(), label: 'live catalogue' };
  } catch (e) { /* keep the snapshot */ }
  return null;
}

/** Open a link without ever navigating the shop's own frame away. */
export function openLink(url, toast) {
  if (room && typeof room.open === 'function') { room.open(url).catch(() => copyLink(url, toast)); return; }
  let w = null;
  // no 'noopener' feature here: with it, window.open returns null even when the tab opened (and we would then
  // wrongly navigate away); the opener is cut by hand instead, as the old shop does
  try { w = window.open(url, '_blank'); } catch (e) { w = null; }
  if (w) { try { w.opener = null; } catch (e) { /* ignore */ } return; }
  if (room) return copyLink(url, toast);   // inside the arcade: a sandboxed room cannot open tabs (until the hall adds open())
  location.href = url;                      // a blocked pop-up on the standalone page: go there in this tab, as the old shop does
}
function copyLink(url, toast) {
  const say = (m) => (toast ? toast(m) : console.log(m));
  try { navigator.clipboard.writeText(url).then(() => say('Link copied: ' + url), () => say('Open this link: ' + url)); } catch (e) { say('Open this link: ' + url); }
}

/** Call once the shop is ready to show: tells the hall after the first frames have been drawn. */
export function started(app) {
  if (!room) return;
  document.body.classList.add('in-room');
  let n = 0; const tick = () => { if (++n >= 3) { try { room.ready(); } catch (e) { /* older hall */ } } else requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  // links inside the shop's panels: keep the frame where it is
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a || !/^https?:/i.test(a.href)) return;
    e.preventDefault(); openLink(a.href, app && app.toast);
  }, true);
}
