/**
 * Masters (docs: claude/radio-masters-plan.md, claude/editions-design.md): the songs this player holds the master of,
 * and the editions made from them. A tab of its own, shown only to a player that holds at least one song the radio
 * has verified.
 *
 * Here the holder makes an edition (songs in order, title, CD or vinyl, a cover they hold, a fixed number of copies,
 * notes, a price, in the shop or not), and later changes its price, pauses it, lists it or ends it for good. The
 * server works the edition out (POST /radio/release/edition/prepare), the player's own wallet box shows it and signs
 * it (listening.signEdition: a signature, never a payment), and the server stores it (edition/create, edition/terms).
 *
 * Reads: GET /radio/release/songs?wallet= (the ready songs a wallet holds), GET /radio/release/by?artist= (its
 * releases), GET /radio/release/images?wallet= (its images, for covers), GET /radio/counts (plays and likes per song).
 * A read that fails says so: never an empty list or a zero.
 */
import { onArt, thumb } from './art';
import { FORMAT_NAME, HUMAN_DEFINITIONS, HUMAN_NOW, PAYOUT_TEXT, NOTE_LIMITS, PLAYS_MIN, SHOP_NOTE_MAX, SIZE_MAX, SONG_NOTE_MAX, playsFor, type EditionContent, type Format } from '../lib/music-releases/edition';
import { PRICE_MAX, PRICE_MIN } from '../lib/music-releases/release';

/** `holder`: the wallet that holds the master (the player, or another wallet under it: claude/listener-umbrella-plan.md). */
export interface MasterSong { id: number; title: string; artist: string; holder?: string }
export interface EditionInfo {
  content: EditionContent; contentHash: string; name: string; label: string;
  terms: { price: string; status: 'on-sale' | 'paused' | 'ended'; endedReason: 'artist' | 'sold-out' | 'master-moved' | null; inShop: boolean; plays?: string };
  sold: number; reserved: number; remaining: number; soldOut: boolean;
  human?: { how: 'pressed' | 'declared'; at?: number };
  shopNote?: { text: string; issued: number };
}
export interface MasterRelease {
  id: string; title: string; subtitle: string; tracks: { id: number }[]; cover: number | null;
  added: number; price: string; sold: number; edition?: EditionInfo;
}
export interface SongCounts { plays: number | null; likes: number | null }
/** `plays`: microSTX of the price that funds the buyer's plays of the album (claude/album-onboarding-sales-plan.md). */
export interface EditionTerms { price: string; status: 'on-sale' | 'paused' | 'ended'; inShop: boolean; plays?: string }

export interface MastersDeps {
  json(url: string, init?: RequestInit): Promise<any>;
  play(id: number): void;
  changed(): void;
  now(): number;
  /** The player's wallet box signs an edition (create) or new sale terms (terms). Rejects when it cannot. */
  signEdition?(mode: 'create' | 'terms', content: unknown, terms: EditionTerms): Promise<{ content?: unknown; signature?: string; terms: unknown; termsSignature: string }>;
  /** Show a tab: the player's box (under You) while it asks to sign, then Masters again. */
  show?(tab: 'you' | 'masters'): void;
  /** The player's wallet box signs a statement about an edition it made: "human made" (once, for good) or its shop note. */
  signStatement?(kind: 'human' | 'note', content: unknown, note?: string): Promise<{ request: unknown; signature: string }>;
  /**
   * The player's other wallets (its linked wallet and the wallets joined under it), whose songs and images can go into
   * an edition too (stage 4: paid per song). Null while not known yet.
   */
  others?(): string[] | null;
  /** How to name a wallet (its .btc name, else a short address). */
  who?(address: string): string;
  /** Hear a song in place, before choosing it (audition.ts): nothing is paid or counted. */
  audition?: { state(id: number): 'idle' | 'loading' | 'playing' | 'error'; toggle(id: number): void; stop(): void };
  /** Start adding a wallet under the player (Your wallets' guided walk): for an artist whose songs are in a wallet not under it yet. */
  addWallet?(): void;
}
/** A preview plays the opening of a song, then stops by itself. */
export const PREVIEW_MS = 30_000;

const el = (tag: string, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const btn = (cls: string, text: string, on: () => void, key?: string) => {
  const b = el('button', cls, text) as HTMLButtonElement;
  b.type = 'button'; b.onclick = on; if (key) b.dataset.k = key;
  return b;
};
const REFRESH_MS = 5 * 60_000;
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

/** Single, EP or album, by the number of songs (for releases made before editions). */
export const releaseKind = (n: number) => (n <= 1 ? 'Single' : n <= 5 ? 'EP' : 'Album');
const KIND_NAME = { single: 'Single', ep: 'EP', album: 'Album' } as const;

/** "Free", or the price in STX without trailing zeros. A price that cannot be read is shown as unavailable. */
export const priceText = (micro: string) => {
  if (!/^\d{1,18}$/.test(micro)) return 'Price unavailable';
  const m = BigInt(micro);
  if (m === 0n) return 'Free';
  const whole = m / 1_000_000n, frac = (m % 1_000_000n).toString().padStart(6, '0').replace(/0+$/, '');
  return `${whole}${frac ? '.' + frac : ''} STX`;
};

/** An STX amount typed by the holder, as microSTX: free, or 0.1 to 1,000 STX. Null when it is not a price. */
export const toMicro = (stx: string): string | null => {
  const t = stx.trim().replace(/,/g, '');
  const m = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!m || (!m[1] && !m[2])) return null;
  const micro = BigInt(m[1] || '0') * 1_000_000n + BigInt((m[2] ?? '').padEnd(6, '0') || '0');
  return micro === 0n || (micro >= PRICE_MIN && micro <= PRICE_MAX) ? micro.toString() : null;
};
const toStx = (micro: string) => (micro === '0' ? '' : priceText(micro).replace(/ STX$/, ''));
/** A plays share typed in STX, as microSTX: at least 0.01 STX. Null when it is not one. */
export const toPlays = (stx: string): string | null => {
  const t = stx.trim().replace(/,/g, '');
  const m = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!m || (!m[1] && !m[2])) return null;
  const micro = BigInt(m[1] || '0') * 1_000_000n + BigInt((m[2] ?? '').padEnd(6, '0') || '0');
  return micro >= PLAYS_MIN ? micro.toString() : null;
};

const count = (n: number, one: string, many = one + 's') => `${n.toLocaleString()} ${n === 1 ? one : many}`;
const ENDED = { artist: 'Ended by you', 'sold-out': 'Sold out', 'master-moved': 'Ended: a song or the cover left this player' } as const;

interface Draft {
  tracks: number[]; title: string; format: Format; cover: number | null; size: string;
  free: boolean; price: string; genre: string; description: string; credits: string; inShop: boolean; start: 'on-sale' | 'paused';
  /** Plays included: part of each copy's price goes into the buyer's player as plays of this album. */
  withPlays: boolean; plays: string;
  /** Words on the record: liner notes, and a note per song (by song). */
  liner: string; songNotes: Record<number, string>;
  /** The artist declares the music human made (never ticked for them). */
  human: boolean;
}
const blank = (): Draft => ({ tracks: [], title: '', format: 'vinyl', cover: null, size: '100', free: false, price: '1', genre: '', description: '', credits: '', inShop: true, start: 'on-sale', withPlays: false, plays: '0.1', liner: '', songNotes: {}, human: false });
/** "about 285 plays" for a plays share. */
const playsLine = (micro: string) => `about ${playsFor(BigInt(micro)).toLocaleString()} plays`;

export function createMasters(mount: HTMLElement, deps: MastersDeps) {
  let address: string | undefined;
  let songs: MasterSong[] | null = null, releases: MasterRelease[] | null = null, images: number[] | null = null;
  let songsFailed = false, releasesFailed = false, countsFailed = false, imagesFailed = false;
  // Choosing songs: what is searched for, and which wallets' lists are open (by wallet; unset: the default).
  let search = '';
  const groupOpen = new Map<string, boolean>();
  // The other wallets read with this player (stage 4), and those whose songs could not be read.
  let othersKey = '', othersFailed: string[] = [];
  const otherWallets = (a: string) => (deps.others?.() ?? []).filter((w, i, all) => w !== a && all.indexOf(w) === i);
  const whoIs = (w: string) => deps.who?.(w) ?? `${w.slice(0, 6)}…${w.slice(-4)}`;
  /** Where a song's master is, when it is not this player itself. */
  const elsewhere = (id: number) => { const h = songs?.find((s) => s.id === id)?.holder; return h && h !== address ? h : null; };
  let counts: Map<number, SongCounts> | null = null;
  let loadedAt = -Infinity, loading = false;
  let announced: string | undefined;
  // Making an edition: closed, filling in the form, or reading what the server worked out before signing.
  let making: 'closed' | 'form' | 'review' = 'closed';
  let draft = blank();
  let prepared: { content: Omit<EditionContent, 'issued'>; name: string } | null = null;
  let working = '';            // what is happening now ("Checking…", "Waiting for your player…")
  let note = '', problem = ''; // the last outcome, and the last error
  // Changing an edition: which one, and which step (a new price, or "end it for good?").
  let changing: { id: string; step: 'price' | 'end' | 'human' | 'note'; price: string; plays: string; note?: string } | null = null;
  // Whether editions can be sold with plays included yet (GET /radio/release/config, `playsIncluded`).
  let playsOpen = false, configAsked = false;
  let version = 0, painted = '';
  onArt(() => { if (songs?.length) { version++; paint(); } });

  const bump = () => { version++; paint(); };

  /**
   * Tell the page which of You's two cards to show (only when it changes): `release` (Release music) for any player,
   * `has` (Your releases) once there is something to manage.
   */
  const announce = (release: boolean, has: boolean) => {
    const k = `${release}:${has}`;
    if (k === announced) return;
    announced = k;
    window.dispatchEvent(new CustomEvent('xtrata:radio-masters', { detail: { has, release } }));
  };

  async function load(a: string) {
    if (loading) return;
    loading = true;
    if (!configAsked) { configAsked = true; void deps.json('/radio/release/config').then((c) => { playsOpen = c?.playsIncluded === true; version++; deps.changed(); }, () => { configAsked = false; }); }
    const others = otherWallets(a);
    othersKey = others.join(',');
    const [s, r, c, i, o] = await Promise.allSettled([
      deps.json(`/radio/release/songs?wallet=${encodeURIComponent(a)}`),
      deps.json(`/radio/release/by?artist=${encodeURIComponent(a)}`),
      counts ? Promise.resolve(null) : deps.json('/radio/counts?range=all&chainLikes=0'),
      making !== 'closed' ? readImages(a) : Promise.resolve(null),
      Promise.allSettled(others.map((w) => deps.json(`/radio/release/songs?wallet=${encodeURIComponent(w)}`)))
    ]);
    loading = false;
    if (a !== address) return; // the player changed while this was read
    loadedAt = deps.now();
    const list = (v: any, holder: string): MasterSong[] => v.songs.filter((x: any) => Number.isSafeInteger(x?.id) && typeof x?.title === 'string')
      .map((x: any) => ({ id: x.id, title: x.title, artist: typeof x.artist === 'string' ? x.artist : '', holder }));
    if (s.status === 'fulfilled' && Array.isArray(s.value?.songs)) {
      const all = list(s.value, a);
      othersFailed = [];
      if (o.status === 'fulfilled') o.value.forEach((x, n) => {
        if (x.status === 'fulfilled' && Array.isArray(x.value?.songs)) { for (const song of list(x.value, others[n])) if (!all.some((y) => y.id === song.id)) all.push(song); }
        else othersFailed.push(others[n]);
      });
      songs = all;
      songsFailed = false;
    } else songsFailed = true;
    if (r.status === 'fulfilled' && Array.isArray(r.value?.releases)) { releases = r.value.releases; releasesFailed = false; }
    else releasesFailed = true;
    if (c.status === 'fulfilled' && c.value) {
      const m = new Map<number, SongCounts>();
      for (const t of Array.isArray(c.value?.tracks) ? c.value.tracks : []) {
        const id = Number(t?.id);
        if (!Number.isSafeInteger(id)) continue;
        m.set(id, { plays: Number.isFinite(t?.paid_plays) ? t.paid_plays : null, likes: Number.isFinite(t?.onchain_likes) ? t.onchain_likes : null });
      }
      counts = m; countsFailed = false;
    } else if (c.status === 'rejected') countsFailed = true;
    if (i.status === 'fulfilled' && i.value) { images = i.value; imagesFailed = false; }
    else if (i.status === 'rejected') imagesFailed = true;
    version++;
    deps.changed();
  }
  /** Images this player and its other wallets hold (covers). The player's own read must work; another wallet's may not. */
  async function readImages(a: string): Promise<number[]> {
    const read = async (w: string) => { const v = await deps.json(`/radio/release/images?wallet=${encodeURIComponent(w)}`); if (!Array.isArray(v?.images)) throw new Error('unreadable'); return v.images.filter((n: unknown) => Number.isSafeInteger(n)) as number[]; };
    const own = await read(a);
    const more = await Promise.allSettled(otherWallets(a).map(read));
    return [...new Set([...own, ...more.flatMap((m) => (m.status === 'fulfilled' ? m.value : []))])];
  }
  const reload = () => { loadedAt = -Infinity; deps.changed(); };

  // ------------------------------------------------------------------ signing, through the player's own wallet box

  const cancelled = (e: unknown) => /Cancelled in the listening wallet|cancel/i.test((e as Error)?.message ?? '');
  async function signed<T>(label: string, run: () => Promise<T>): Promise<T | undefined> {
    if (working) return undefined;
    if (!deps.signEdition) { problem = 'Signing is not available here.'; bump(); return undefined; }
    working = label; problem = ''; note = ''; bump();
    try { return await run(); }
    catch (e) { problem = cancelled(e) ? 'Not signed. Nothing changed.' : (e as Error)?.message || 'Something went wrong. Nothing changed.'; return undefined; }
    finally { working = ''; deps.show?.('masters'); bump(); }
  }

  /** Every field the form needs, as the edition draft the server checks. Null (with the reason shown) when not ready. */
  function readDraft() {
    const d = draft;
    const size = Number(d.size);
    const price = d.free ? '0' : toMicro(d.price);
    const fail = (m: string) => { problem = m; bump(); return null; };
    if (!d.tracks.length) return fail('Choose at least one song.');
    if (!d.title.trim()) return fail('Give it a title.');
    if (d.cover === null) return fail('Choose a cover.');
    if (!Number.isSafeInteger(size) || size < 1 || size > SIZE_MAX) return fail(`Copies: 1 to ${SIZE_MAX.toLocaleString()}.`);
    if (price === null) return fail('A price is free, or 0.1 to 1,000 STX.');
    const plays = playsOpen && d.withPlays && price !== '0' ? toPlays(d.plays) : '0';
    if (plays === null || (plays !== '0' && BigInt(plays) >= BigInt(price))) return fail('Plays included: at least 0.01 STX, and less than the price.');
    const notes: Record<string, string> = Object.fromEntries((['genre', 'description', 'credits'] as const).map((k) => [k, d[k].trim()]).filter(([, v]) => v));
    if (d.liner.trim()) notes.liner = d.liner.trim();
    if (d.liner.trim().length > NOTE_LIMITS.liner) return fail(`Liner notes: up to ${NOTE_LIMITS.liner.toLocaleString()} characters.`);
    const songNotes = d.tracks.filter((id) => (d.songNotes[id] ?? '').trim()).map((id) => ({ id, note: d.songNotes[id].trim() }));
    if (songNotes.some((x) => x.note.length > SONG_NOTE_MAX)) return fail(`A song note: up to ${SONG_NOTE_MAX} characters.`);
    // Songs from another wallet under this player: the edition is paid per song (stage 4).
    const perSong = d.tracks.some((id) => elsewhere(id));
    return {
      draft: { artist: address!, title: d.title.trim(), format: d.format, tracks: d.tracks, cover: d.cover, explicit: [], size, notes,
        ...(songNotes.length ? { songNotes } : {}), ...(d.human ? { humanMade: HUMAN_NOW } : {}), ...(perSong ? { payout: 'per-song' as const } : {}) },
      terms: { price, status: d.start, inShop: d.inShop, ...(plays !== '0' ? { plays } : {}) } as EditionTerms
    };
  }

  async function check() {
    const ready = readDraft();
    if (!ready || working) return;
    working = 'Checking your edition…'; problem = ''; bump();
    try {
      prepared = await deps.json('/radio/release/edition/prepare', post({ draft: ready.draft }));
      making = 'review';
    } catch (e) { problem = (e as Error)?.message || 'Your edition could not be checked just now.'; }
    finally { working = ''; bump(); }
  }

  async function make() {
    const ready = readDraft();
    if (!ready || !prepared) return;
    const content = prepared.content;
    const made = await signed('Waiting for your player…', async () => {
      deps.show?.('you');
      const s = await deps.signEdition!('create', content, ready.terms);
      working = 'Saving your edition…'; bump();
      return deps.json('/radio/release/edition/create', post({ content: s.content, signature: s.signature, terms: s.terms, termsSignature: s.termsSignature }));
    });
    if (!made) { if (problem && /changed since|would now be/.test(problem)) making = 'form'; return; }
    note = `Made ✓ ${made?.edition?.label ?? prepared.name}. ${ready.terms.status === 'on-sale' ? 'It is on sale now.' : 'It is paused until you put it on sale.'}`;
    making = 'closed'; draft = blank(); prepared = null;
    reload();
  }

  async function change(r: MasterRelease, next: Partial<EditionTerms>) {
    const e = r.edition!;
    const terms: EditionTerms = { price: e.terms.price, status: e.terms.status, inShop: e.terms.inShop, ...(e.terms.plays && e.terms.plays !== '0' ? { plays: e.terms.plays } : {}), ...next };
    if (terms.plays === '0') delete terms.plays;
    const done = await signed('Waiting for your player…', async () => {
      deps.show?.('you');
      const s = await deps.signEdition!('terms', e.content, terms);
      working = 'Saving…'; bump();
      return deps.json('/radio/release/edition/terms', post({ request: s.terms, signature: s.termsSignature }));
    });
    if (!done) return;
    changing = null;
    const st = done?.edition?.terms?.status ?? terms.status;
    note = st === 'ended' ? `${e.label} has ended. No more copies will be sold.` : `Saved ✓ ${e.label}: ${priceText(terms.price)}, ${st === 'on-sale' ? 'on sale' : 'paused'}${terms.inShop ? ', in the shop' : ''}.`;
    reload();
  }

  /** "Human made" declared after pressing (once, for good), or the shop note beside the work. */
  async function statement(r: MasterRelease, kind: 'human' | 'note', text?: string) {
    const e = r.edition!;
    if (!deps.signStatement) { problem = 'Signing is not available here.'; bump(); return; }
    const done = await signed('Waiting for your player…', async () => {
      deps.show?.('you');
      const s = await deps.signStatement!(kind, e.content, text);
      working = 'Saving…'; bump();
      return deps.json(kind === 'human' ? '/radio/release/edition/human' : '/radio/release/edition/note', post({ request: s.request, signature: s.signature }));
    });
    if (!done) return;
    changing = null;
    note = kind === 'human' ? `Declared ✓ ${e.label} is human made, for good.` : text ? `Saved ✓ The shop note for ${e.label} is up.` : `Saved ✓ The shop note for ${e.label} is gone.`;
    reload();
  }

  // ------------------------------------------------------------------ drawing

  function art(id: number | null | undefined) {
    const a = el('span', 'mst-art');
    const url = id ? thumb(String(id)) : '';
    if (url) { const img = document.createElement('img'); img.src = url; img.alt = ''; img.decoding = 'async'; a.append(img); }
    return a;
  }

  function songRow(s: MasterSong): HTMLElement {
    const li = el('li', 'mst-song');
    const b = btn('mst-play', '', () => deps.play(s.id));
    b.setAttribute('aria-label', `Play ${s.title}`);
    const txt = el('span', 'mst-txt');
    txt.append(el('b', '', s.title), el('small', '', [s.artist, `#${s.id}`, s.holder && s.holder !== address ? `in ${whoIs(s.holder)}` : ''].filter(Boolean).join(' · ')));
    const c = counts?.get(s.id);
    const stats = el('span', 'mst-stats');
    if (counts && c) {
      stats.append(el('span', '', c.plays === null ? '▶ –' : `▶ ${c.plays.toLocaleString()}`), el('span', '', c.likes === null ? '♥ –' : `♥ ${c.likes.toLocaleString()}`));
      stats.title = `${c.plays === null ? 'Paid plays unavailable' : count(c.plays, 'paid play')} · ${c.likes === null ? 'likes unavailable' : count(c.likes, 'like')}`;
    } else if (countsFailed || counts) stats.append(el('span', 'mst-mute', 'Plays unavailable'));
    b.append(art(s.id), txt, stats);
    li.append(b);
    return li;
  }

  function releaseCard(r: MasterRelease): HTMLElement {
    const li = el('li', 'mst-rel');
    const txt = el('span', 'mst-txt');
    const n = r.tracks.length;
    txt.append(el('b', '', r.title), el('small', '', `${releaseKind(n)} · ${count(n, 'song')}`));
    const facts = el('span', 'mst-facts');
    facts.append(el('span', 'mst-price', priceText(r.price)));
    if (r.price !== '0') facts.append(el('span', '', `${count(r.sold, 'sold', 'sold')}`));
    facts.append(el('span', '', `In ${count(r.added, 'player')}`));
    li.append(art(r.cover ?? r.tracks[0]?.id), txt, facts);
    return li;
  }

  function editionCard(r: MasterRelease): HTMLElement {
    const e = r.edition!;
    const c = e.content, t = e.terms;
    const li = el('li', 'mst-ed');
    li.dataset.ed = r.id;
    const head = el('div', 'mst-rel');
    const txt = el('span', 'mst-txt');
    txt.append(el('b', '', c.title), el('small', '', `${e.name} · ${FORMAT_NAME[c.format]} · ${KIND_NAME[c.kind]} · ${count(c.tracks.length, 'song')}`));
    const facts = el('span', 'mst-facts');
    facts.append(el('span', 'mst-price', priceText(t.price)), el('span', '', `${e.sold.toLocaleString()} of ${c.size.toLocaleString()} sold`));
    const state = t.status === 'ended' ? ENDED[t.endedReason ?? 'artist'] : t.status === 'on-sale' ? (t.inShop ? 'On sale · in the shop' : 'On sale') : 'Paused';
    if (t.plays && t.plays !== '0') facts.append(el('span', '', `+ ${playsLine(t.plays)}`));
    if (e.human) facts.append(el('span', 'mst-human', e.human.how === 'declared' ? 'Human made · declared later' : 'Human made'));
    facts.append(el('span', `mst-state mst-${t.status}`, state));
    head.append(art(c.cover), txt, facts);
    li.append(head);
    if (e.shopNote?.text && t.status !== 'ended') li.append(el('p', 'mst-note', `Shop note: “${e.shopNote.text}”`));
    if (t.status === 'ended') return li;
    const row = el('div', 'mst-acts');
    const busy = !!working;
    if (changing?.id === r.id && changing.step === 'price') {
      const box = el('label', 'mst-inline');
      const input = el('input', 'mst-in') as HTMLInputElement;
      input.inputMode = 'decimal'; input.value = changing.price; input.dataset.k = `price-${r.id}`; input.placeholder = '0 = free';
      input.setAttribute('aria-label', 'New price in STX (0 for free)');
      input.oninput = () => { if (changing) changing.price = input.value; };
      box.append(input, el('span', 'mst-unit', 'STX'));
      const extra: HTMLElement[] = [];
      if (playsOpen || (t.plays && t.plays !== '0')) {
        const pbox = el('label', 'mst-inline');
        const pin = el('input', 'mst-in') as HTMLInputElement;
        pin.inputMode = 'decimal'; pin.value = changing.plays; pin.dataset.k = `plays-${r.id}`; pin.placeholder = '0 = album only';
        pin.setAttribute('aria-label', 'Plays included in STX (0 for the album only)');
        pin.oninput = () => { if (changing) changing.plays = pin.value; };
        pbox.append(el('span', 'mst-unit', 'of it as plays'), pin, el('span', 'mst-unit', 'STX'));
        extra.push(pbox);
      }
      row.append(box, ...extra, btn('mst-go', 'Sign new price', () => {
        const v = changing?.price.trim() ?? '';
        const micro = v === '' || v === '0' ? '0' : toMicro(v);
        if (micro === null) { problem = 'A price is free (0), or 0.1 to 1,000 STX.'; bump(); return; }
        const pv = changing?.plays.trim() ?? '';
        const plays = !extra.length || pv === '' || pv === '0' || micro === '0' ? '0' : toPlays(pv);
        if (plays === null || (plays !== '0' && BigInt(plays) >= BigInt(micro))) { problem = 'Plays included: at least 0.01 STX, and less than the price.'; bump(); return; }
        void change(r, { price: micro, plays });
      }, `save-${r.id}`), btn('mst-ghost', 'Keep it', () => { changing = null; bump(); }));
    } else if (changing?.id === r.id && changing.step === 'human') {
      row.append(el('span', 'mst-warn', `Declare it human made, for good? ${HUMAN_DEFINITIONS[HUMAN_NOW]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        btn('mst-go', 'Declare human made', () => void statement(r, 'human'), `human-${r.id}`), btn('mst-ghost', 'Not now', () => { changing = null; bump(); }));
    } else if (changing?.id === r.id && changing.step === 'note') {
      const area = el('textarea', 'mst-in') as HTMLTextAreaElement;
      area.maxLength = SHOP_NOTE_MAX; area.value = changing.note ?? ''; area.dataset.k = `note-${r.id}`;
      area.placeholder = 'A few words beside it in the shop: news, a story, a thank you. You can change it any time.';
      area.setAttribute('aria-label', 'Shop note');
      area.oninput = () => { if (changing) changing.note = area.value; };
      row.append(area, btn('mst-go', (changing.note ?? '').trim() || !e.shopNote ? 'Sign note' : 'Take the note away', () => void statement(r, 'note', (changing?.note ?? '').trim()), `note-save-${r.id}`),
        btn('mst-ghost', 'Keep it', () => { changing = null; bump(); }));
    } else if (changing?.id === r.id && changing.step === 'end') {
      row.append(el('span', 'mst-warn', `End it for good? The ${e.remaining.toLocaleString()} unsold ${e.remaining === 1 ? 'copy' : 'copies'} can never be sold.`),
        btn('mst-danger', 'End for good', () => void change(r, { status: 'ended' })), btn('mst-ghost', 'Keep it', () => { changing = null; bump(); }));
    } else {
      row.append(
        btn('mst-ghost', 'Change price', () => { changing = { id: r.id, step: 'price', price: toStx(t.price) || '0', plays: t.plays && t.plays !== '0' ? toStx(t.plays) : '0' }; problem = ''; bump(); }, `price-open-${r.id}`),
        btn('mst-ghost', t.status === 'on-sale' ? 'Pause' : 'Put on sale', () => void change(r, { status: t.status === 'on-sale' ? 'paused' : 'on-sale' })),
        btn('mst-ghost', t.inShop ? 'Take out of shop' : 'Put in shop', () => void change(r, { inShop: !t.inShop })),
        btn('mst-ghost', e.shopNote?.text ? 'Change shop note' : 'Add shop note', () => { changing = { id: r.id, step: 'note', price: '', plays: '', note: e.shopNote?.text ?? '' }; problem = ''; bump(); }, `note-open-${r.id}`),
        ...(e.human ? [] : [btn('mst-ghost', 'Declare human made…', () => { changing = { id: r.id, step: 'human', price: '', plays: '' }; problem = ''; bump(); }, `human-open-${r.id}`)]),
        btn('mst-ghost mst-end', 'End…', () => { changing = { id: r.id, step: 'end', price: '', plays: '' }; problem = ''; bump(); })
      );
    }
    for (const b of row.querySelectorAll('button')) (b as HTMLButtonElement).disabled = busy;
    li.append(row);
    return li;
  }

  function field(label: string, hint: string, control: HTMLElement) {
    const f = el('div', 'mst-f');
    if (label) f.append(el('span', 'mst-fl', label));
    f.append(control);
    if (hint) f.append(el('small', 'mst-hint', hint));
    return f;
  }
  function textInput(key: keyof Draft, max: number, placeholder = '', area = false) {
    const i = el(area ? 'textarea' : 'input', 'mst-in') as HTMLInputElement;
    i.maxLength = max; i.value = String(draft[key]); i.placeholder = placeholder; i.dataset.k = `d-${key}`;
    i.oninput = () => { (draft as any)[key] = i.value; };
    return i;
  }
  function seg<T extends string>(key: 'format' | 'start', options: [T, string][]) {
    const g = el('div', 'mst-seg');
    g.setAttribute('role', 'radiogroup');
    for (const [v, text] of options) {
      const b = btn('mst-segb', text, () => { (draft as any)[key] = v; bump(); }, `d-${key}-${v}`);
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(draft[key] === v));
      g.append(b);
    }
    return g;
  }

  const titleOf = (s: MasterSong | undefined, id: number) => (s?.title || '').trim() || `Untitled #${id}`;
  /** The songs by wallet: the player's own first, then its other wallets in their order. */
  function groups(): { wallet: string; songs: MasterSong[] }[] {
    const order = [address!, ...otherWallets(address!)];
    const out = order.map((w) => ({ wallet: w, songs: (songs ?? []).filter((s) => (s.holder ?? address) === w) }));
    return out.filter((g) => g.songs.length);
  }
  const label = (w: string) => (w === address ? 'This player' : whoIs(w));
  const toggle = (id: number) => {
    const at = draft.tracks.indexOf(id);
    draft.tracks = at >= 0 ? draft.tracks.filter((x) => x !== id) : [...draft.tracks, id];
    if (draft.cover !== null && !draft.tracks.includes(draft.cover) && !(images ?? []).includes(draft.cover)) draft.cover = null;
    if (draft.cover === null && draft.tracks.length && !(images ?? []).length) draft.cover = draft.tracks[0];
    problem = ''; bump();
  };
  const move = (i: number, by: number) => {
    const j = i + by;
    if (j < 0 || j >= draft.tracks.length) return;
    const t = [...draft.tracks]; [t[i], t[j]] = [t[j], t[i]]; draft.tracks = t; bump();
  };

  let previewTimer: ReturnType<typeof setTimeout> | null = null;
  /** ▶ hears the opening of a song in place (it stops by itself after PREVIEW_MS); tap again to stop. */
  function previewButton(s: MasterSong): HTMLElement {
    const a = deps.audition!;
    const st = a.state(s.id);
    const b = btn(`mst-hear${st === 'playing' ? ' on' : ''}`, st === 'playing' ? '❚❚' : st === 'loading' ? '…' : '▶', () => {
      const was = a.state(s.id);
      a.toggle(s.id);
      if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
      if (was === 'idle' || was === 'error') previewTimer = setTimeout(() => { if (a.state(s.id) !== 'idle') a.stop(); previewTimer = null; }, PREVIEW_MS);
    }, `hear-${s.id}`);
    b.setAttribute('aria-label', `${st === 'playing' ? 'Stop' : 'Hear'} ${titleOf(s, s.id)}`);
    if (st === 'error') b.title = 'This song could not be played just now';
    return b;
  }

  /** The running order (move up, down, take out), a search, and the songs by wallet in a scrolling box of their own. */
  function songPicker(): HTMLElement {
    const wrap = el('div', 'mst-picker');
    if (draft.tracks.length) {
      const order = el('ol', 'mst-order');
      draft.tracks.forEach((id, i) => {
        const s = songs?.find((x) => x.id === id), w = elsewhere(id);
        const li = el('li', 'mst-ord');
        const txt = el('span', 'mst-ordt');
        txt.append(el('b', '', titleOf(s, id)), el('small', '', [s?.artist, w ? `in ${whoIs(w)}` : ''].filter(Boolean).join(' · ')));
        const up = btn('mst-ordb', '↑', () => move(i, -1), `ord-up-${id}`); up.disabled = i === 0; up.setAttribute('aria-label', `Move ${titleOf(s, id)} up`);
        const down = btn('mst-ordb', '↓', () => move(i, 1), `ord-down-${id}`); down.disabled = i === draft.tracks.length - 1; down.setAttribute('aria-label', `Move ${titleOf(s, id)} down`);
        const out = btn('mst-ordb', '✕', () => toggle(id), `ord-out-${id}`); out.setAttribute('aria-label', `Take ${titleOf(s, id)} out`);
        li.append(el('span', 'mst-no', String(i + 1)), art(id), txt, up, down, out);
        order.append(li);
      });
      wrap.append(el('p', 'mst-sub', `Running order · ${count(draft.tracks.length, 'song')}`), order);
    }
    const find = el('input', 'mst-in mst-search') as HTMLInputElement;
    find.type = 'search'; find.placeholder = 'Search by title, artist, wallet or #number'; find.value = search; find.dataset.k = 'song-search';
    find.setAttribute('aria-label', 'Search your songs');
    find.oninput = () => { search = find.value; bump(); };
    wrap.append(find);
    const q = search.trim().toLowerCase().replace(/^#/, '');
    const box = el('div', 'mst-pickbox');
    box.dataset.scroll = 'songs';
    let shown = 0;
    const all = groups();
    for (const [n, g] of all.entries()) {
      const match = (s: MasterSong) => !q || `${titleOf(s, s.id)} ${s.artist} ${label(g.wallet)} ${s.id}`.toLowerCase().includes(q);
      const list = g.songs.filter(match);
      if (!list.length) continue;
      shown += list.length;
      const picked = g.songs.filter((s) => draft.tracks.includes(s.id)).length;
      const d = el('details', 'mst-grp') as HTMLDetailsElement;
      d.dataset.g = g.wallet;
      // Searching opens every wallet with a match; otherwise as the artist left it (the first wallet, or one with songs picked, open).
      d.open = q ? true : groupOpen.get(g.wallet) ?? (n === 0 || picked > 0 || all.length === 1);
      d.ontoggle = () => { if (!q) groupOpen.set(g.wallet, d.open); };
      const sum = el('summary', 'mst-grph');
      sum.append(el('b', '', label(g.wallet)), el('span', '', ` · ${count(g.songs.length, 'song')}${picked ? ` · ${picked} picked` : ''}`));
      const pick = el('ol', 'mst-pick');
      for (const s of list) {
        const at = draft.tracks.indexOf(s.id);
        const b = btn(`mst-pk${at >= 0 ? ' on' : ''}`, '', () => toggle(s.id), `pick-${s.id}`);
        b.setAttribute('aria-pressed', String(at >= 0));
        const t = el('span', 'mst-pkt');
        t.append(el('b', '', titleOf(s, s.id)), el('small', '', [s.artist, `#${s.id}`].filter(Boolean).join(' · ')));
        b.append(el('span', 'mst-no', at >= 0 ? String(at + 1) : '+'), art(s.id), t);
        const li = el('li', 'mst-pkrow'); li.append(b);
        if (deps.audition) li.append(previewButton(s));
        pick.append(li);
      }
      d.append(sum, pick);
      box.append(d);
    }
    if (!shown) box.append(el('p', 'mst-mute', q ? `No songs match “${search.trim()}”.` : 'No songs to choose from.'));
    wrap.append(box);
    return wrap;
  }

  function builder(): HTMLElement {
    const box = el('section', 'mst-make');
    box.setAttribute('aria-label', 'Make an edition');
    if (making === 'review' && prepared) {
      const c = prepared.content, d = draft;
      const price = d.free ? 'Free' : priceText(toMicro(d.price) ?? 'x');
      box.append(el('h4', 'mst-mh', 'Review your release'));
      const card = el('div', 'mst-rel');
      const txt = el('span', 'mst-txt');
      txt.append(el('b', '', c.title), el('small', '', `${prepared.name} · ${FORMAT_NAME[c.format]} · ${KIND_NAME[c.kind]}`));
      card.append(art(c.cover), txt);
      const list = el('ol', 'mst-tl');
      for (const id of c.tracks) { const w = elsewhere(id); list.append(el('li', '', `${songs?.find((s) => s.id === id)?.title ?? `#${id}`}${w ? ` · in ${whoIs(w)}` : ''}`)); }
      const facts = el('ul', 'mst-sum');
      for (const line of [
        `${c.size.toLocaleString()} ${c.size === 1 ? 'copy' : 'copies'}, numbered 1 to ${c.size.toLocaleString()}. One per player.`,
        (() => {
          const plays = playsOpen && d.withPlays && !d.free ? toPlays(d.plays) : null;
          const to = c.payout ? 'split equally by song between the wallets that hold them' : 'paid straight to this player';
          const pay = price === 'Free' ? 'Free' : plays ? `${price} each: ${priceText((BigInt(toMicro(d.price) ?? '0') - BigInt(plays)).toString())} ${to}, and ${priceText(plays)} into the buyer's player as ${playsLine(plays)} of this album` : `${price} each, ${to}`;
          return `${pay}. ${d.start === 'on-sale' ? 'On sale as soon as it is made' : 'Paused until you put it on sale'}${d.inShop ? ', in the Xtrata record shop' : ''}.`;
        })(),
        c.art.length ? `Includes ${count(c.art.length, 'piece')} of artwork this player holds.` : '',
        c.notes.liner || c.songNotes?.length ? `Printed in it: ${[c.notes.liner ? 'liner notes' : '', c.songNotes?.length ? count(c.songNotes.length, 'song note') : ''].filter(Boolean).join(' and ')}.` : '',
        c.humanMade ? `You declare it human made. ${HUMAN_DEFINITIONS[c.humanMade]}` : '',
        c.payout ? `Paid per song: ${c.tracks.filter((id) => elsewhere(id)).length} of its songs are in your other wallets (${[...new Set(c.tracks.map(elsewhere).filter((w): w is string => !!w))].map(whoIs).join(', ')}). ${PAYOUT_TEXT[c.payout]}` : '',
        'Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time.'
      ].filter(Boolean)) facts.append(el('li', '', line));
      box.append(card, list, facts, el('p', 'mst-hint', 'Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent.'));
      const acts = el('div', 'mst-acts');
      acts.append(btn('mst-go', 'Sign in your player', () => void make(), 'sign'), btn('mst-ghost', 'Back', () => { making = 'form'; prepared = null; problem = ''; bump(); }));
      box.append(acts);
      return box;
    }
    const step = (n: number, text: string) => box.append(el('h5', 'mst-step', `${n} · ${text}`));
    // 1. Songs: the running order chosen so far, then every song to choose from, by wallet, with a search and ▶.
    step(1, 'Songs');
    box.append(field('', draft.tracks.some((id) => elsewhere(id))
      ? 'Tap ▶ to hear the opening, tap a song to add it. With songs from your other wallets, each sale is split equally by song between the wallets that hold them. Masters are for holding: listing one for sale pauses this release.'
      : 'Tap ▶ to hear the opening, tap a song to add it. One song is a single, a few an EP, more an album.', songPicker()));
    if (othersFailed.length) box.append(el('p', 'mst-warn', `Songs in ${othersFailed.map(whoIs).join(', ')} could not be read just now, so they are not offered.`));
    // 2. Title and artwork: an image this player or a wallet under it holds, or a chosen song's own artwork.
    step(2, 'Title and artwork');
    box.append(field('Title', '', textInput('title', 60, 'Name of the release')));
    const covers = el('div', 'mst-covers');
    covers.dataset.scroll = 'covers';
    const choices = [...new Set([...draft.tracks, ...(images ?? [])])];
    for (const id of choices) {
      const b = btn(`mst-cv${draft.cover === id ? ' on' : ''}`, '', () => { draft.cover = id; problem = ''; bump(); }, `cover-${id}`);
      b.setAttribute('aria-pressed', String(draft.cover === id));
      b.setAttribute('aria-label', draft.tracks.includes(id) ? `Cover: the artwork of song #${id}` : `Cover: image #${id}`);
      b.append(art(id), el('small', '', `#${id}`));
      covers.append(b);
    }
    const coverHint = imagesFailed ? 'Your images could not be read just now, so only the songs’ own artwork is offered.'
      : images === null ? 'Reading the images this player holds…'
      : !choices.length ? 'Choose a song first. Covers must be held by this player or a wallet under it.' : 'Covers must be held by this player or a wallet under it.';
    box.append(field('Cover', coverHint, covers));
    // 3. Format and copies.
    step(3, 'Format and copies');
    box.append(field('Format', 'CD and vinyl are separate editions, each numbered on its own.', seg<Format>('format', [['vinyl', 'Vinyl'], ['cd', 'CD']])));
    const size = textInput('size', 5);
    size.inputMode = 'numeric';
    box.append(field('Copies', `1 to ${SIZE_MAX.toLocaleString()}. Each copy is numbered. Fixed for good.`, size));
    const priceRow = el('div', 'mst-inline');
    const free = el('label', 'mst-check');
    const fc = el('input') as HTMLInputElement; fc.type = 'checkbox'; fc.checked = draft.free; fc.dataset.k = 'd-free';
    fc.onchange = () => { draft.free = fc.checked; bump(); };
    free.append(fc, document.createTextNode(' Free'));
    if (!draft.free) { const p = textInput('price', 12, '1'); p.inputMode = 'decimal'; priceRow.append(p, el('span', 'mst-unit', 'STX')); }
    priceRow.append(free);
    // 4. Price (free is a price too), and plays included.
    step(4, 'Price');
    box.append(field('Price each', `Free, or 0.1 to 1,000 STX, ${draft.tracks.some((id) => elsewhere(id)) ? 'split by song between the wallets that hold them' : 'paid straight to this player'}. You can change it later. A free release still has numbered copies on the shelves.`, priceRow));
    if (playsOpen && !draft.free) {
      const wrap = el('div', 'mst-f');
      const on = el('label', 'mst-check');
      const wc = el('input') as HTMLInputElement; wc.type = 'checkbox'; wc.checked = draft.withPlays; wc.dataset.k = 'd-withPlays';
      wc.onchange = () => { draft.withPlays = wc.checked; bump(); };
      on.append(wc, document.createTextNode(' Include plays with each copy'));
      wrap.append(on);
      if (draft.withPlays) {
        const row = el('div', 'mst-inline');
        const pin = textInput('plays', 12, '0.1'); pin.inputMode = 'decimal';
        row.append(pin, el('span', 'mst-unit', 'STX of each price'));
        wrap.append(row, el('small', 'mst-hint', `Goes into the buyer's player for this album only (0.1 STX is ${playsLine('100000')}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else wrap.append(el('small', 'mst-hint', 'Off: the album only, played with the buyer\'s own plays.'));
      box.append(wrap);
    }
    // 5. The rest: notes, words on the record, human made.
    step(5, 'About it');
    const more = el('details', 'mst-more') as HTMLDetailsElement;
    more.dataset.k = 'd-more';
    more.append(el('summary', '', 'Notes (optional)'),
      field('Genre', '', textInput('genre', NOTE_LIMITS.genre, 'e.g. Chiptune')),
      field('About it', '', textInput('description', NOTE_LIMITS.description, 'A few words for the shop', true)),
      field('Credits', '', textInput('credits', NOTE_LIMITS.credits, 'Who made it', true)));
    if (draft.genre || draft.description || draft.credits) more.open = true;
    box.append(more);
    // Words on the record: inside the booklet (CD) or on the inner sleeve (vinyl), and a note on each song.
    const words = el('details', 'mst-more') as HTMLDetailsElement;
    words.dataset.k = 'd-words';
    const liner = textInput('liner', NOTE_LIMITS.liner, draft.format === 'vinyl' ? 'Printed on the inner sleeve: the story of the record, thanks, whatever you want to say' : 'Printed inside the booklet: the story of the record, thanks, whatever you want to say', true);
    (liner as unknown as HTMLTextAreaElement).rows = 6;
    words.append(el('summary', '', 'Words on the record (optional)'),
      field('Liner notes', `Up to ${NOTE_LIMITS.liner.toLocaleString()} characters. Paragraphs are kept.`, liner));
    for (const id of draft.tracks) {
      const a = el('textarea', 'mst-in') as HTMLTextAreaElement;
      a.maxLength = SONG_NOTE_MAX; a.rows = 2; a.value = draft.songNotes[id] ?? ''; a.dataset.k = `d-sn-${id}`;
      a.placeholder = 'Its story, or a line of its words';
      a.oninput = () => { draft.songNotes[id] = a.value; };
      words.append(field(`${draft.tracks.indexOf(id) + 1}. ${songs?.find((x) => x.id === id)?.title ?? `#${id}`}`, '', a));
    }
    if (!draft.tracks.length) words.append(el('small', 'mst-hint', 'Choose songs above to add a note to each.'));
    words.append(el('small', 'mst-hint', 'Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.'));
    if (draft.liner || Object.values(draft.songNotes).some((v) => v.trim())) words.open = true;
    box.append(words);
    // Human made: the artist's own declaration, never ticked for them.
    const hm = el('label', 'mst-check');
    const hc = el('input') as HTMLInputElement; hc.type = 'checkbox'; hc.checked = draft.human; hc.dataset.k = 'd-human';
    hc.onchange = () => { draft.human = hc.checked; };
    hm.append(hc, document.createTextNode(' This music is human made'));
    box.append(field('Human made', `${HUMAN_DEFINITIONS[HUMAN_NOW]} Signed with the edition, shown in the shop, and fixed for good.`, hm));
    const shop = el('label', 'mst-check');
    const sc = el('input') as HTMLInputElement; sc.type = 'checkbox'; sc.checked = draft.inShop; sc.dataset.k = 'd-shop';
    sc.onchange = () => { draft.inShop = sc.checked; };
    shop.append(sc, document.createTextNode(' List it in the Xtrata record shop'));
    // 6. In the shop, on sale now or paused.
    step(6, 'In the shop');
    box.append(shop, field('Start', '', seg<'on-sale' | 'paused'>('start', [['on-sale', 'On sale now'], ['paused', 'Paused']])));
    const acts = el('div', 'mst-acts');
    const go = btn('mst-go', 'Review release', () => void check(), 'check');
    go.disabled = !!working;
    acts.append(go, btn('mst-ghost', 'Cancel', () => { deps.audition?.stop(); making = 'closed'; problem = ''; bump(); }));
    box.append(acts);
    return box;
  }

  function paint() {
    // Draw only when something shown has changed, and put the cursor back where it was (typing is never interrupted).
    const hearing = deps.audition && making === 'form' ? (songs ?? []).map((x) => deps.audition!.state(x.id)[0]).join('') : '';
    const key = JSON.stringify([version, address, !!songs, songsFailed, releasesFailed, othersKey, hearing]);
    if (key === painted && mount.childElementCount) return;
    painted = key;
    const active = document.activeElement as HTMLElement | null;
    const focusKey = active && mount.contains(active) ? active.dataset.k : undefined;
    const sel = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? [active.selectionStart, active.selectionEnd] : null;
    const openFolds = [...mount.querySelectorAll('details[data-k]')].filter((d) => (d as HTMLDetailsElement).open).map((d) => (d as HTMLElement).dataset.k);
    const closedFolds = [...mount.querySelectorAll('details[data-k]')].filter((d) => !(d as HTMLDetailsElement).open).map((d) => (d as HTMLElement).dataset.k);
    // Scrolling boxes (the songs to choose from, the covers) keep where they were scrolled to.
    const scrolled = new Map([...mount.querySelectorAll('[data-scroll]')].map((n) => [(n as HTMLElement).dataset.scroll!, (n as HTMLElement).scrollTop] as const));
    const pageY = window.scrollY;

    const parts: HTMLElement[] = [];
    if (working) parts.push(el('p', 'mst-work', working));
    if (problem) parts.push(el('p', 'mst-warn', problem));
    if (note && !working) parts.push(el('p', 'mst-ok', note));
    // Releasing: the builder alone, nothing above it to scroll past. No songs under the player yet: how to bring them in.
    if (making !== 'closed') { parts.unshift(el('h3', 'mst-h', 'Release music')); parts.push(songs?.length ? builder() : noSongs()); }
    else {
      // Your releases: what is out, then a new one, then the songs held, folded away for reference.
      parts.unshift(el('h3', 'mst-h', 'Your releases'));
      {
        const b = btn('mst-go mst-new', '♫ Release music', () => startNew(), 'new');
        if (!deps.signEdition) b.disabled = true;
        parts.push(b);
      }
      const eds = (releases ?? []).filter((r) => r.edition);
      const older = (releases ?? []).filter((r) => !r.edition);
      if (releasesFailed && !releases) parts.push(el('p', 'mst-warn', 'Your releases could not be read just now.'));
      else if (eds.length) {
        const list = el('ol', 'mst-eds');
        for (const r of eds) list.append(editionCard(r));
        parts.push(list);
      } else if (releases) {
        parts.push(el('p', 'mst-mute', 'None yet. Release a single, EP or album: numbered copies on CD or vinyl, free or with a price, in the Xtrata record shop.'));
      }
      if (older.length) {
        const list = el('ol', 'mst-rels');
        for (const r of older) list.append(releaseCard(r));
        parts.push(el('h3', 'mst-h', 'Earlier releases'), list);
      }
      if (songsFailed && !songs) {
        const p = el('p', 'mst-warn', 'Your masters could not be read just now. ');
        p.append(btn('mst-again', 'Try again', reload));
        parts.push(p);
      } else if (songs && !songs.length) {
        if (othersFailed.length) parts.push(el('p', 'mst-warn', `Songs in ${othersFailed.map(whoIs).join(', ')} could not be read just now.`));
        parts.push(el('p', 'mst-mute', 'No songs under this player right now. Release music shows how to add the wallet that holds them.'));
      } else if (songs) {
        if (othersFailed.length) parts.push(el('p', 'mst-warn', `Songs in ${othersFailed.map(whoIs).join(', ')} could not be read just now.`));
        parts.push(el('h3', 'mst-h', `Your masters · ${songs.length.toLocaleString()}`),
          el('p', 'mst-lead', 'The songs you hold the master of. Every play of them, by anyone on Xtrata, pays the wallet that holds it.'));
        // One fold per wallet (its state is kept across redraws by its data-k), all closed to start: reference only.
        for (const g of groups()) {
          const d = el('details', 'mst-grp') as HTMLDetailsElement;
          d.dataset.k = `mg-${g.wallet}`;
          const sum = el('summary', 'mst-grph');
          sum.append(el('b', '', label(g.wallet)), el('span', '', ` · ${count(g.songs.length, 'song')}`));
          const list = el('ol', 'mst-songs');
          for (const x of g.songs) list.append(songRow(x));
          d.append(sum, list);
          parts.push(d);
        }
      }
    }
    mount.replaceChildren(...parts);
    for (const k of openFolds) { const m = mount.querySelector(`details[data-k="${k}"]`) as HTMLDetailsElement | null; if (m) m.open = true; }
    for (const k of closedFolds) { const m = mount.querySelector(`details[data-k="${k}"]`) as HTMLDetailsElement | null; if (m) m.open = false; }
    for (const [k, top] of scrolled) { const m = mount.querySelector(`[data-scroll="${k}"]`) as HTMLElement | null; if (m) m.scrollTop = top; }
    // And the page stays where it was (a redraw can briefly change the height and let the browser move it).
    if (Math.abs(window.scrollY - pageY) > 1) window.scrollTo({ top: pageY });
    if (focusKey) {
      const again = mount.querySelector(`[data-k="${CSS.escape(focusKey)}"]`) as HTMLElement | null;
      // Never scroll the page to it: a redraw (artwork arriving, say) must not pull the page back to the last tap.
      again?.focus({ preventScroll: true });
      if (sel && (again instanceof HTMLInputElement || again instanceof HTMLTextAreaElement)) { try { again.setSelectionRange(sel[0], sel[1]); } catch { /* a field without a cursor */ } }
    }
  }

  /**
   * Release music with no songs under the player yet. Songs are released from the wallet that holds them, so an artist
   * whose songs are in a wallet not under this player is shown how to add it (Your wallets' walk), not left with nothing.
   */
  function noSongs(): HTMLElement {
    const box = el('div', 'mst-none');
    if (songsFailed && !songs) {
      const p = el('p', 'mst-warn', 'Your songs could not be read just now. ');
      p.append(btn('mst-again', 'Try again', reload));
      box.append(p);
      return box;
    }
    if (!songs) { box.append(el('p', 'mst-work', 'Looking for your songs…')); return box; }
    if (othersFailed.length) box.append(el('p', 'mst-warn', `Songs in ${othersFailed.map(whoIs).join(', ')} could not be read just now.`));
    box.append(
      el('p', 'mst-lead', 'No songs under this player yet. A song is released from the wallet that holds it, in Xverse or Leather.'),
      el('p', 'mst-mute', 'Add that wallet under your player first. It stays yours and nothing moves: its songs then show here, ready to release.')
    );
    if (deps.addWallet) box.append(btn('mst-go', '＋ Add the wallet with your songs', () => deps.addWallet!(), 'add-wallet'));
    return box;
  }

  /** Start a new release: the builder, straight away (its covers are read as it opens). */
  function startNew() {
    making = 'form'; note = ''; problem = ''; prepared = null;
    if (address && (images === null || imagesFailed)) void readImages(address)
      .then((v) => { images = v; imagesFailed = false; }, () => { imagesFailed = true; })
      .finally(bump);
    bump();
  }
  /** Open on a new release (`new`), or on Your releases (`list`): from You's two buttons. */
  function open(mode: 'new' | 'list') {
    if (mode === 'new') { if (making === 'closed') startNew(); }
    else if (making !== 'review') { deps.audition?.stop(); making = 'closed'; bump(); }
  }

  /** Draw for this player. `a` is the player's own address, or undefined when there is no player to show. */
  function render(a: string | undefined) {
    if (a !== address) {
      address = a; songs = null; releases = null; images = null; songsFailed = releasesFailed = imagesFailed = false; loadedAt = -Infinity;
      making = 'closed'; draft = blank(); prepared = null; changing = null; note = problem = ''; version++;
      mount.replaceChildren();
    }
    if (!a) { announce(false, false); return; }
    // Read again when the time is up, or when the player's other wallets change (one joined or taken out).
    if (!loading && !working && (deps.now() - loadedAt > REFRESH_MS || otherWallets(a).join(',') !== othersKey)) void load(a);
    // Release music is offered to every player: one whose songs are elsewhere is shown how to bring them in. Your releases
    // only once there is something to manage (a verified song held, or a release made). A failed first read keeps it hidden.
    announce(true, !!songs?.length || !!releases?.length);
    if (songs?.length || releases?.length || making !== 'closed') paint();
  }

  return { render, open, releasing: () => making !== 'closed' };
}

