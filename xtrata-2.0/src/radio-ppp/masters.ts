/**
 * Masters (docs: claude/radio-masters-plan.md, step 1): the songs this player holds the master of, and the releases
 * made from them. A tab of its own, shown only to a player that holds at least one song the radio has verified.
 *
 * Step 1 is read-only: it lists the masters (with the plays and likes each has earned) and the player's releases.
 * Making releases, editions and prices from the player comes in the next steps. Nothing here signs or moves money.
 *
 * Reads: GET /radio/release/songs?wallet= (the ready songs a wallet holds), GET /radio/release/by?artist= (its
 * releases), GET /radio/counts (plays and likes per song). A read that fails says so: never an empty list or a zero.
 */
import { onArt, thumb } from './art';

export interface MasterSong { id: number; title: string; artist: string }
export interface MasterRelease {
  id: string; title: string; subtitle: string; tracks: { id: number }[]; cover: number | null;
  added: number; price: string; sold: number;
}
export interface SongCounts { plays: number | null; likes: number | null }

export interface MastersDeps {
  json(url: string): Promise<any>;
  play(id: number): void;
  changed(): void;
  now(): number;
}

const el = (tag: string, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const REFRESH_MS = 5 * 60_000;

/** Single, EP or album, by the number of songs (the same thresholds as the record shop). */
export const releaseKind = (n: number) => (n <= 1 ? 'Single' : n <= 5 ? 'EP' : 'Album');

/** "Free", or the price in STX without trailing zeros. A price that cannot be read is shown as unavailable. */
export const priceText = (micro: string) => {
  if (!/^\d{1,18}$/.test(micro)) return 'Price unavailable';
  const m = BigInt(micro);
  if (m === 0n) return 'Free';
  const whole = m / 1_000_000n, frac = (m % 1_000_000n).toString().padStart(6, '0').replace(/0+$/, '');
  return `${whole}${frac ? '.' + frac : ''} STX`;
};

const count = (n: number, one: string, many = one + 's') => `${n.toLocaleString()} ${n === 1 ? one : many}`;

export function createMasters(mount: HTMLElement, deps: MastersDeps) {
  let address: string | undefined;
  let songs: MasterSong[] | null = null, releases: MasterRelease[] | null = null;
  let songsFailed = false, releasesFailed = false, countsFailed = false;
  let counts: Map<number, SongCounts> | null = null;
  let loadedAt = -Infinity, loading = false;
  let announced: boolean | undefined;
  onArt(() => { if (songs?.length) paint(); });

  /** Tell the page whether to show the Masters tab (only when it changes). */
  const announce = (has: boolean) => {
    if (has === announced) return;
    announced = has;
    window.dispatchEvent(new CustomEvent('xtrata:radio-masters', { detail: { has } }));
  };

  async function load(a: string) {
    if (loading) return;
    loading = true;
    const [s, r, c] = await Promise.allSettled([
      deps.json(`/radio/release/songs?wallet=${encodeURIComponent(a)}`),
      deps.json(`/radio/release/by?artist=${encodeURIComponent(a)}`),
      counts ? Promise.resolve(null) : deps.json('/radio/counts?range=all&chainLikes=0')
    ]);
    loading = false;
    if (a !== address) return; // the player changed while this was read
    loadedAt = deps.now();
    if (s.status === 'fulfilled' && Array.isArray(s.value?.songs)) {
      songs = s.value.songs.filter((x: any) => Number.isSafeInteger(x?.id) && typeof x?.title === 'string')
        .map((x: any) => ({ id: x.id, title: x.title, artist: typeof x.artist === 'string' ? x.artist : '' }));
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
    deps.changed();
  }

  function songRow(s: MasterSong): HTMLElement {
    const li = el('li', 'mst-song');
    const b = el('button', 'mst-play') as HTMLButtonElement;
    b.type = 'button';
    b.setAttribute('aria-label', `Play ${s.title}`);
    b.onclick = () => deps.play(s.id);
    const art = el('span', 'mst-art');
    const url = thumb(String(s.id));
    if (url) { const img = document.createElement('img'); img.src = url; img.alt = ''; img.decoding = 'async'; art.append(img); }
    const txt = el('span', 'mst-txt');
    txt.append(el('b', '', s.title), el('small', '', [s.artist, `#${s.id}`].filter(Boolean).join(' · ')));
    const c = counts?.get(s.id);
    const stats = el('span', 'mst-stats');
    if (counts && c) {
      stats.append(el('span', '', c.plays === null ? '▶ –' : `▶ ${c.plays.toLocaleString()}`), el('span', '', c.likes === null ? '♥ –' : `♥ ${c.likes.toLocaleString()}`));
      stats.title = `${c.plays === null ? 'Paid plays unavailable' : count(c.plays, 'paid play')} · ${c.likes === null ? 'likes unavailable' : count(c.likes, 'like')}`;
    } else if (countsFailed || counts) stats.append(el('span', 'mst-mute', 'Plays unavailable'));
    b.append(art, txt, stats);
    li.append(b);
    return li;
  }

  function releaseCard(r: MasterRelease): HTMLElement {
    const li = el('li', 'mst-rel');
    const art = el('span', 'mst-art');
    const artId = r.cover ?? r.tracks[0]?.id;
    const url = artId ? thumb(String(artId)) : '';
    if (url) { const img = document.createElement('img'); img.src = url; img.alt = ''; img.decoding = 'async'; art.append(img); }
    const txt = el('span', 'mst-txt');
    const n = r.tracks.length;
    txt.append(el('b', '', r.title), el('small', '', `${releaseKind(n)} · ${count(n, 'song')}`));
    const facts = el('span', 'mst-facts');
    facts.append(el('span', 'mst-price', priceText(r.price)));
    if (r.price !== '0') facts.append(el('span', '', `${count(r.sold, 'sold', 'sold')}`));
    facts.append(el('span', '', `In ${count(r.added, 'player')}`));
    li.append(art, txt, facts);
    return li;
  }

  function paint() {
    const parts: HTMLElement[] = [];
    parts.push(el('p', 'mst-lead', 'You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.'));
    if (songsFailed && !songs) {
      const again = el('button', 'mst-again', 'Try again') as HTMLButtonElement;
      again.type = 'button'; again.onclick = () => { loadedAt = -Infinity; deps.changed(); };
      const p = el('p', 'mst-warn', 'Your masters could not be read just now. ');
      p.append(again);
      parts.push(p);
    } else if (songs) {
      const list = el('ol', 'mst-songs');
      for (const s of songs) list.append(songRow(s));
      parts.push(el('h3', 'mst-h', `Your masters · ${songs.length.toLocaleString()}`), list);
    }
    parts.push(el('h3', 'mst-h', 'Your releases'));
    if (releasesFailed && !releases) parts.push(el('p', 'mst-warn', 'Your releases could not be read just now.'));
    else if (releases && releases.length) {
      const list = el('ol', 'mst-rels');
      for (const r of releases) list.append(releaseCard(r));
      parts.push(list);
    } else if (releases) {
      parts.push(el('p', 'mst-mute', 'None yet. Soon you will turn your masters into singles, EPs and albums here, as numbered editions with a price, for the Xtrata record shop.'));
    }
    mount.replaceChildren(...parts);
  }

  /** Draw for this player. `a` is the player's own address, or undefined when there is no player to show. */
  function render(a: string | undefined) {
    if (a !== address) {
      address = a; songs = null; releases = null; songsFailed = releasesFailed = false; loadedAt = -Infinity;
      mount.replaceChildren();
    }
    if (!a) { announce(false); return; }
    if (!loading && deps.now() - loadedAt > REFRESH_MS) void load(a);
    // Only a player holding at least one verified song gets the tab. A failed first read keeps it hidden.
    announce(!!songs?.length);
    if (songs?.length) paint();
  }

  return { render };
}
