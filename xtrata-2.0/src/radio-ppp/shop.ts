/**
 * The Shop tab (claude/radio-shop-tab-plan.md): the editions artists have pressed, on shelves, in the app itself.
 *
 * Only real pressings are here: editions in the shop (GET /radio/release/shop, the same list the 3D record shop
 * reads). CDs and vinyl each have their own shelves, covers facing out so a long list is easy to look through on a
 * phone; search narrows them, and they sort newest first, by price, or by fewest left. Tap one and it comes out in a
 * sheet, the same CD case or record sleeve as on your own rack (turn it, open it, play it), with the deal under it:
 * which edition, how many were made and how many are left, the price, any plays that come with it, and the artist's
 * own words. Buying is the usual flow (releases.ts), so a bought copy lands on the buyer's rack with its number.
 *
 * The same rules as the 3D shop: paused says so; sold out stays on the shelf as sold out; an edition its artist
 * ended, or that ended because a song left its artist, is not shown; a list that cannot be read says so, never
 * "nothing here". The 3D shop stays one tap away for anyone who wants to walk around it.
 */
import { createRack, type RackAlbum } from './rack';
import { listedTracks } from '../lib/listening-wallet/gift-players';
import { stxText } from '../lib/music-releases/release';
import type { ReleaseView } from './releases';

export interface ShopEdition extends ReleaseView {
  createdAt: number;
  edition: {
    name: string; label: string;
    content: { format: 'cd' | 'vinyl'; size: number; kind?: string; notes?: { description?: string; credits?: string; genre?: string; released?: string; liner?: string }; songNotes?: { id: number; note: string }[] };
    terms: { price: string; status: 'on-sale' | 'paused' | 'ended'; endedReason: 'artist' | 'sold-out' | 'master-moved' | null; inShop: boolean; plays?: string; playsApprox?: number };
    sold: number; reserved: number; remaining: number; soldOut: boolean;
    /** The artist's declaration that the music is human made: at pressing, or declared later. */
    human?: { how: 'pressed' | 'declared'; definition?: string; at?: number };
    /** The artist's note beside the work, which they can change. */
    shopNote?: { text: string; issued?: number };
  };
}
export interface ShopDeps {
  json(url: string): Promise<any>;
  who(address: string): string;
  /** The edition's cover (or first song's artwork) as an image url; '' until known. */
  coverArt(e: ShopEdition): string;
  songArt(id: number): string;
  now(): { id: number | null; playing: boolean };
  /** This edition is what the radio is playing from. */
  playing(e: ShopEdition): boolean;
  play(e: ShopEdition, songId?: number): void;
  stop(e: ShopEdition): void;
  /** The buying part (releases.ts): where it stands for this listener, and the buttons. */
  buyBox(e: ShopEdition): HTMLElement[];
  /** Changes whenever something about buying changes (a payment under way, a copy arriving). */
  buyState(): string;
  /** This player's copy: its number, null without one, undefined when it has none. */
  owned(id: string): number | null | undefined;
  changed(): void;
  /** The 3D record shop. */
  walkUrl: string;
  store: { get(key: string): string | null; set(key: string, value: string | null): void };
}

type Sort = 'new' | 'price' | 'left';
const SORTS: [Sort, string][] = [['new', 'Newest'], ['price', 'Price'], ['left', 'Fewest left']];
const FMT_KEY = 'xtrata.radio.shop.format.v1';
const HUMAN_KEY = 'xtrata.radio.shop.human.v1';
const STALE_MS = 60_000;
const KIND: Record<string, string> = { single: 'Single', ep: 'EP', album: 'Album' };

const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const int = (v: unknown) => Number.isSafeInteger(v) && (v as number) >= 0;

/** A readable shop edition, or null (a row with a count missing is left out rather than shown with zeros). */
export function asEdition(v: any): ShopEdition | null {
  const e = v?.edition, c = e?.content, t = e?.terms;
  if (!v || typeof v.id !== 'string' || typeof v.title !== 'string' || !Array.isArray(v.tracks) || !v.tracks.length || typeof v.artist !== 'string') return null;
  if (!c || (c.format !== 'cd' && c.format !== 'vinyl') || !int(c.size) || c.size < 1) return null;
  if (!t || typeof t.price !== 'string' || !/^\d{1,12}$/.test(t.price) || !['on-sale', 'paused', 'ended'].includes(t.status)) return null;
  if (![e.sold, e.reserved, e.remaining].every(int) || typeof e.name !== 'string') return null;
  return { ...v, createdAt: Number(v.createdAt) || 0, edition: { ...e, soldOut: !!e.soldOut || e.sold >= c.size } };
}
/** On the shelves: in the shop, and not ended (except by selling out, which stays as a sold-out record). */
export const onShelf = (e: ShopEdition) => e.edition.terms.inShop !== false && !(e.edition.terms.status === 'ended' && !e.edition.soldOut && e.edition.terms.endedReason !== 'sold-out');
const forSale = (e: ShopEdition) => e.edition.terms.status === 'on-sale' && !e.edition.soldOut;
const priceText = (e: ShopEdition) => (BigInt(e.edition.terms.price) === 0n ? 'Free' : `${stxText(e.edition.terms.price)} STX`);
const playsOf = (e: ShopEdition) => { const p = e.edition.terms.plays; return p && /^\d{1,12}$/.test(p) ? BigInt(p) : 0n; };

export function sortEditions(list: ShopEdition[], sort: Sort): ShopEdition[] {
  const out = [...list];
  if (sort === 'price') out.sort((a, b) => Number(BigInt(a.edition.terms.price) - BigInt(b.edition.terms.price)) || b.createdAt - a.createdAt);
  else if (sort === 'left') out.sort((a, b) => Number(a.edition.soldOut) - Number(b.edition.soldOut) || a.edition.remaining - b.edition.remaining || b.createdAt - a.createdAt);
  else out.sort((a, b) => b.createdAt - a.createdAt);
  return out;
}

export function createShop(deps: ShopDeps) {
  let list: { items: ShopEdition[] | null; at: number; error: string } = { items: null, at: -Infinity, error: '' };
  let loading = false;
  let fmt: 'cd' | 'vinyl' = deps.store.get(FMT_KEY) === 'vinyl' ? 'vinyl' : 'cd';
  let q = '';
  let sort: Sort = 'new';
  let humanOnly = deps.store.get(HUMAN_KEY) === '1';
  let wanted: string | null = (() => { try { const u = new URLSearchParams(location.search); const id = u.get('release'); return id && u.get('buy') === '1' ? id : null; } catch { return null; } })();
  const byKey = new Map<string, ShopEdition>();
  /** The edition that was out when the tab was left: taken out again on return. */
  let resume: string | null = null;

  async function load() {
    if (loading) return;
    loading = true;
    try {
      const r = await deps.json('/radio/release/shop');
      if (!Array.isArray(r?.editions)) throw new Error('unreadable');
      list = { items: r.editions.map(asEdition).filter((e: ShopEdition | null): e is ShopEdition => !!e && onShelf(e)), at: Date.now(), error: '' };
    } catch {
      list = { items: list.items, at: Date.now(), error: 'The shop can’t be shown right now. Try again shortly.' };
    } finally { loading = false; deps.changed(); }
  }

  const words = (e: ShopEdition) => [e.title, e.subtitle, deps.who(e.artist), e.edition.content.notes?.genre ?? '', e.edition.name].join(' ').toLowerCase();
  const shown = (): ShopEdition[] => {
    const all = list.items ?? [];
    const needle = q.trim().toLowerCase();
    return sortEditions(all.filter((e) => e.edition.content.format === fmt && (!humanOnly || !!e.edition.human) && (!needle || needle.split(/\s+/).every((w) => words(e).includes(w)))), sort);
  };

  const badge = (e: ShopEdition): string | undefined => {
    const mine = deps.owned(e.id);
    if (mine !== undefined) return 'In your rack';
    if (e.edition.soldOut) return 'Sold out';
    if (e.edition.terms.status === 'paused') return 'Not on sale';
    if (e.edition.remaining <= 5) return e.edition.remaining === 0 ? 'Being bought' : `${e.edition.remaining} left`;
    return undefined;
  };
  const toAlbum = (e: ShopEdition): RackAlbum => {
    const mine = deps.owned(e.id);
    const size = e.edition.content.size;
    return {
      key: 'e:' + e.id, id: e.id, title: e.title, by: e.subtitle || deps.who(e.artist), format: e.edition.content.format,
      songs: listedTracks(e).map((t) => ({ id: t.id, title: t.title || `#${t.id}` })),
      ...(typeof mine === 'number' ? { copy: `No. ${mine} of ${size.toLocaleString()}` } : {}),
      removable: false, archived: false, playing: deps.playing(e),
      tag: priceText(e) + (playsOf(e) > 0n ? ' · plays incl.' : ''),
      ...(badge(e) ? { badge: badge(e) } : {}),
      ...(e.edition.human ? { mark: 'Human made' } : {}),
      ...(e.edition.content.notes?.liner ? { liner: e.edition.content.notes.liner } : {}),
      ...(e.edition.content.songNotes?.length ? { songNotes: Object.fromEntries(e.edition.content.songNotes.map((x) => [x.id, x.note])) } : {})
    };
  };
  const albums = (): RackAlbum[] => { byKey.clear(); return shown().map((e) => { byKey.set('e:' + e.id, e); return toAlbum(e); }); };

  /** The deal, under the record taken out: what it is, how many, the price, and the artist's own words. */
  function deal(a: RackAlbum): HTMLElement | null {
    const e = byKey.get(a.key);
    if (!e) return null;
    const ed = e.edition, size = ed.content.size;
    const box = el('div', '', 'shp-deal');
    box.append(el('p', [ed.name, ed.content.format === 'vinyl' ? 'Vinyl' : 'CD', KIND[ed.content.kind ?? ''] ?? ''].filter(Boolean).join(' · '), 'shp-ed'));
    box.append(el('h3', e.title, 'shp-t'));
    box.append(el('p', `Released by ${e.subtitle ? `${e.subtitle} · ` : ''}${deps.who(e.artist)}`, 'shp-by'));
    if (ed.human) {
      const h = el('details', '', 'shp-human') as HTMLDetailsElement;
      const when = ed.human.how === 'declared' && ed.human.at ? ` · declared later, ${new Date(ed.human.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}` : '';
      h.append(el('summary', `✋ Human made${when}`), el('p', `Declared and signed by the artist. ${ed.human.definition ?? ''} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim()));
      box.append(h);
    }
    const price = el('p', '', 'shp-price');
    price.append(el('b', priceText(e)));
    if (playsOf(e) > 0n) price.append(el('span', ` + about ${(ed.terms.playsApprox ?? 0).toLocaleString()} plays of it included`));
    box.append(price);
    const count = ed.soldOut ? `Sold out · all ${size.toLocaleString()} copies have gone`
      : `${ed.sold.toLocaleString()} of ${size.toLocaleString()} sold · ${ed.remaining.toLocaleString()} left${ed.reserved ? ` (${ed.reserved.toLocaleString()} being paid for)` : ''}`;
    box.append(el('p', count, ed.soldOut ? 'shp-count is-out' : 'shp-count'));
    const mine = deps.owned(e.id);
    if (ed.terms.status === 'paused' && mine === undefined) box.append(el('p', 'Not on sale right now. The artist can put it back on sale.', 'shp-warn'));
    else if (mine !== undefined || forSale(e)) {
      const buy = el('div', '', 'shp-buy');
      buy.append(...deps.buyBox(e));
      box.append(buy);
    }
    const n = ed.content.notes ?? {};
    if (ed.shopNote?.text) { const d = el('div', '', 'shp-words shp-note'); d.append(el('h4', 'From the artist'), ...ed.shopNote.text.split(/\n{2,}/).map((t) => el('p', t))); box.append(d); }
    if (n.genre) box.append(el('p', n.genre, 'shp-genre'));
    if (n.description) { const d = el('div', '', 'shp-words'); d.append(el('h4', 'About it'), ...n.description.split(/\n{2,}/).map((t) => el('p', t))); box.append(d); }
    if (n.credits) { const d = el('div', '', 'shp-words'); d.append(el('h4', 'Credits'), ...n.credits.split(/\n+/).map((t) => el('p', t))); box.append(d); }
    if (n.liner || ed.content.songNotes?.length) box.append(el('p', ed.content.format === 'vinyl' ? 'Take the record out to read the words on its inner sleeve.' : 'Open the case to read the words in its booklet.', 'shp-hint'));
    return box;
  }

  const rack = createRack({
    layout: 'shop',
    heading: null,
    albums,
    art: (a) => { const e = byKey.get(a.key); return e ? deps.coverArt(e) : ''; },
    songArt: deps.songArt,
    now: deps.now,
    play: (a, songId) => { const e = byKey.get(a.key); if (e) deps.play(e, songId); },
    stop: (a) => { const e = byKey.get(a.key); if (e) deps.stop(e); },
    archive: () => undefined,
    remove: () => undefined,
    note: () => '',
    busy: () => false,
    detail: deal,
    stamp: () => `${deps.buyState()}|${list.at}`,
    empty: () => {
      if (!list.items) return list.error || 'Opening the shop…';
      if (list.error) return list.error;
      if (q.trim()) return `Nothing on the ${fmt === 'cd' ? 'CD' : 'vinyl'} shelves matches “${q.trim()}”${humanOnly ? ' and is human made' : ''}.`;
      if (humanOnly) return `No ${fmt === 'cd' ? 'CDs' : 'vinyl'} declared human made yet. Turn “Human made only” off to see everything.`;
      return fmt === 'cd' ? 'No CDs in the shop yet.' : 'No vinyl in the shop yet.';
    }
  });

  // ---------------------------------------------------------------- the controls above the shelves (made once: typing is never interrupted)
  const root = el('div', '', 'shp');
  const top = el('div', '', 'shp-top');
  const intro = el('p', 'Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.', 'shp-intro');
  const fmts = el('div', '', 'shp-fmt');
  fmts.setAttribute('role', 'tablist');
  fmts.setAttribute('aria-label', 'Shelves');
  const fmtBtn = (f: 'cd' | 'vinyl') => {
    const b = el('button', '', 'shp-fmt-b') as HTMLButtonElement;
    b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.f = f;
    b.onclick = () => { if (fmt === f) return; fmt = f; deps.store.set(FMT_KEY, f); rack.takeOut(null); sync(); deps.changed(); };
    return b;
  };
  const cdB = fmtBtn('cd'), lpB = fmtBtn('vinyl');
  fmts.append(cdB, lpB);
  const find = el('div', '', 'shp-find');
  const input = el('input') as HTMLInputElement;
  input.type = 'search'; input.placeholder = 'Search the shop'; input.autocomplete = 'off'; input.spellcheck = false;
  input.setAttribute('aria-label', 'Search the shop');
  input.oninput = () => { q = input.value; rack.takeOut(null); deps.changed(); };
  const sel = el('select') as HTMLSelectElement;
  sel.setAttribute('aria-label', 'Sort');
  for (const [v, label] of SORTS) { const o = el('option', label) as HTMLOptionElement; o.value = v; sel.append(o); }
  sel.onchange = () => { sort = (SORTS.find(([v]) => v === sel.value)?.[0] ?? 'new'); deps.changed(); };
  const hmLabel = el('label', '', 'shp-hm');
  const hm = el('input') as HTMLInputElement;
  hm.type = 'checkbox'; hm.checked = humanOnly;
  hm.onchange = () => { humanOnly = hm.checked; deps.store.set(HUMAN_KEY, humanOnly ? '1' : null); rack.takeOut(null); sync(); deps.changed(); };
  hmLabel.append(hm, document.createTextNode(' Human made only'));
  hmLabel.title = 'Only editions whose artist declared and signed that the music is human made';
  find.append(input, sel);
  const walk = el('a', 'Walk into the 3D record shop ↗', 'shp-walk') as HTMLAnchorElement;
  walk.href = deps.walkUrl; walk.target = '_blank'; walk.rel = 'noopener';
  top.append(intro, fmts, find, hmLabel);
  const body = el('div', '', 'shp-body');
  root.append(top, body, walk);

  function sync() {
    const all = list.items ?? [];
    const n = (f: string) => all.filter((e) => e.edition.content.format === f && (!humanOnly || !!e.edition.human)).length;
    cdB.textContent = list.items ? `CDs · ${n('cd')}` : 'CDs';
    lpB.textContent = list.items ? `Vinyl · ${n('vinyl')}` : 'Vinyl';
    for (const b of [cdB, lpB]) b.setAttribute('aria-selected', String(b.dataset.f === fmt));
  }

  /** The shop, up to date. `visible`: the Shop tab is on screen (only then is the list read, and a sheet kept open). */
  function render(visible: boolean): HTMLElement {
    // Leaving the tab puts the edition back on the shelf; coming back (from paying in the wallet box under You, say) takes it out again.
    if (!visible) { const out = rack.current(); if (out) { resume = out; rack.takeOut(null); } return root; }
    if (resume) { const key = resume; resume = null; if (byKey.has(key) || shown().some((e) => 'e:' + e.id === key)) { rack.render(); rack.takeOut(key); } }
    if (!loading && Date.now() - list.at > (list.error ? 15_000 : STALE_MS)) void load();
    // A link from the 3D shop (?release=…&buy=1): open on that edition once the list has it.
    if (wanted && list.items) {
      const e = list.items.find((x) => x.id === wanted);
      wanted = null;
      if (e) { fmt = e.edition.content.format; q = ''; input.value = ''; sync(); const r = rack.render(); if (r && body.firstChild !== r) body.replaceChildren(r); rack.takeOut('e:' + e.id); }
    }
    sync();
    const r = rack.render();
    if (r && body.firstChild !== r) body.replaceChildren(r);
    return root;
  }
  /** The edition a link asks for: the Shop tab should open (the page switches to it). */
  const wants = () => !!wanted;

  return { render, wants };
}
