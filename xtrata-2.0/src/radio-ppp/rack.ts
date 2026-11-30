/**
 * The rack (claude/radio-album-rack-plan.md): the albums in a player, shown like the record shop's racks
 * (record-shop/src: cdstock.js, models.js, inspector.js, art.js). CDs stand spine-out on a shelf; records lean in a
 * crate. Tap one and it comes out to face you.
 *
 *  - A CD is a jewel case. Open it and the lid swings back on its hinge: inside the lid is the booklet (a tile per
 *    song, each with its own artwork; a tap plays that song, the one playing is marked), and in the tray is the
 *    printed disc (a tap plays the album; it spins while the album plays). Turn it over for the rear insert: the songs
 *    in order, a barcode, the Xtrata Music line.
 *  - A record is a sleeve with the record peeking out. Take it out and it slides free (a tap plays the album; it
 *    spins while it plays). Turn the sleeve over for its back, with the songs.
 *  - "Put away" archives it: still the player's, only off the rack; "Archived" brings it back.
 *
 * Plain DOM and CSS (no WebGL), light enough for a phone. Faces are swapped half-way through each turn (visibility),
 * not left to backface-visibility, which iOS Safari does not honour reliably. The rack draws only when what it shows
 * changes; opening, turning and the song playing are updated in place, so an animation is never restarted.
 */
export interface RackSong { id: number; title: string }
export interface RackAlbum {
  /** Unique on the rack (an album held twice, in two wallets, is two entries). */
  key: string;
  /** The album's id: what is archived. */
  id: string;
  title: string;
  by: string;
  format: 'cd' | 'vinyl';
  songs: RackSong[];
  /** "No. 2 of 50": the number of this player's copy, for an edition. */
  copy?: string;
  /** Can be taken off the player (an album added from a link), not just put away. */
  removable: boolean;
  archived: boolean;
  playing: boolean;
}
export interface RackDeps {
  albums(): RackAlbum[];
  /** The album's cover (or first song's artwork) as an image url; '' until known. */
  art(a: RackAlbum): string;
  /** A song's own artwork; '' when it has none or it is not known yet. */
  songArt(id: number): string;
  /** The song the radio is on now, and whether it is sounding. */
  now(): { id: number | null; playing: boolean };
  play(a: RackAlbum, songId?: number): void;
  /** Stop playing this album: back to the radio. */
  stop(a: RackAlbum): void;
  archive(a: RackAlbum, away: boolean): void;
  remove(a: RackAlbum): void;
  /** A line to show (an error, or "Unlock your player first."), and whether a change is being saved. */
  note(): string;
  busy(): boolean;
}

type View = 'front' | 'back' | 'open' | 'out';
type Part = 'book' | 'disc' | 'both';

const el = (tag: string, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const btn = (cls: string, text: string, on: (e: MouseEvent) => void, label?: string) => {
  const b = el('button', cls, text) as HTMLButtonElement;
  b.type = 'button'; b.onclick = (e) => { e.stopPropagation(); on(e); }; if (label) b.setAttribute('aria-label', label);
  return b;
};
/** A colour for an album with no artwork yet: from its id, so it is always the same. */
export const albumHue = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 360;
const pad2 = (n: number) => String(n).padStart(2, '0');
/** Booklet columns, as the shop lays its booklet out. */
export const bookletColumns = (n: number) => (n <= 1 ? 1 : n <= 4 ? 2 : n <= 9 ? 3 : Math.ceil(Math.sqrt(n)));
/** A barcode that is always the same for an album: bar widths from its id. */
export function barcode(id: string): number[] {
  let h = [...id].reduce((x, c) => (x * 33 + c.charCodeAt(0)) >>> 0, 5381);
  const out: number[] = [];
  for (let i = 0; i < 34; i++) { h = (h * 1103515245 + 12345) >>> 0; out.push(1 + (h >>> 16) % 4); }
  return out;
}
const wide = () => { try { return window.matchMedia('(min-width: 700px)').matches; } catch { return false; } };

export function createRack(deps: RackDeps) {
  const root = el('section', 'rk');
  root.setAttribute('aria-label', 'Your albums');
  let pulled: string | null = null; // the key of the album out of the rack
  let view: View = 'front';
  let part: Part = 'book';
  let showArchived = false;
  let drawn = '';
  let entering = false; // the album was just taken out: it slides in (a redraw later does not slide it again)

  const paint = (node: HTMLElement, url: string, id: string) => {
    if (url) node.style.backgroundImage = `url("${url.replace(/"/g, '%22')}")`;
    else node.style.backgroundColor = `hsl(${albumHue(id)} 45% 32%)`;
    return node;
  };
  const cover = (a: RackAlbum, cls: string) => paint(el('span', cls), deps.art(a), a.id);

  function spine(a: RackAlbum) {
    const b = btn(`rk-sp${a.playing ? ' is-on' : ''}${pulled === a.key ? ' is-out' : ''}`, '', () => pull(a.key), `${a.title}${a.by ? ', ' + a.by : ''}${a.playing ? ', playing now' : ''}`);
    b.append(cover(a, 'rk-sp-art'), el('span', 'rk-sp-t', a.title), ...(a.by ? [el('span', 'rk-sp-b', a.by)] : []));
    b.setAttribute('aria-expanded', String(pulled === a.key));
    return b;
  }
  function sleeve(a: RackAlbum) {
    const b = btn(`rk-lp${a.playing ? ' is-on' : ''}${pulled === a.key ? ' is-out' : ''}`, '', () => pull(a.key), `${a.title}${a.by ? ', ' + a.by : ''}, vinyl${a.playing ? ', playing now' : ''}`);
    b.append(cover(a, 'rk-lp-art'));
    b.setAttribute('aria-expanded', String(pulled === a.key));
    return b;
  }

  function pull(key: string) {
    if (pulled === key) { pulled = null; draw(true); return; }
    pulled = key; view = 'front'; showArchived = false; entering = true;
    draw(true);
    requestAnimationFrame(() => root.querySelector('.rk-out')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }

  /** The rear insert (a CD's back, a sleeve's back): title, what it is, the songs in order, a barcode. */
  function rear(a: RackAlbum, cls: string) {
    const r = el('div', `rk-rear ${cls}`);
    r.append(el('b', 'rk-rear-t', a.title), el('span', 'rk-rear-b', [a.by, `${a.songs.length} ${a.songs.length === 1 ? 'song' : 'songs'}`, a.copy].filter(Boolean).join(' · ')));
    const ol = el('ol', 'rk-songs');
    a.songs.forEach((s, i) => {
      const li = el('li');
      const b = btn('rk-song', '', () => deps.play(a, s.id), `Play ${s.title}`);
      b.dataset.song = String(s.id);
      b.append(el('span', 'rk-n', pad2(i + 1)), el('span', 'rk-st', s.title), el('span', 'rk-id', `#${s.id}`));
      li.append(b); ol.append(li);
    });
    const foot = el('div', 'rk-rear-f');
    const bars = el('span', 'rk-bars');
    bars.setAttribute('aria-hidden', 'true');
    for (const w of barcode(a.id)) { const i = el('i'); i.style.width = `${w}px`; bars.append(i); }
    foot.append(el('span', 'rk-mark', a.format === 'vinyl' ? 'XTRATA MUSIC · PERMANENT RECORDS' : 'XTRATA MUSIC · PERMANENT RECORDS & CDS'), bars);
    r.append(ol, foot);
    return r;
  }

  /** The printed disc in the tray: the cover, darkened, with the silver hub and the title. A tap plays the album. */
  function disc(a: RackAlbum) {
    const d = btn('rk-cdisc', '', () => deps.play(a), `Play ${a.title}`);
    const face = paint(el('span', 'rk-cdisc-face'), deps.art(a), a.id);
    face.append(el('b', 'rk-cdisc-t', a.title), el('span', 'rk-cdisc-b', a.by), el('span', 'rk-cdisc-m', 'XTRATA MUSIC · COMPACT DISC'), el('span', 'rk-hub'));
    d.append(face);
    return d;
  }

  /** The booklet inside the lid: a tile per song, its own artwork (or its number over the cover). */
  function booklet(a: RackAlbum) {
    const b = el('div', 'rk-book');
    const head = el('div', 'rk-book-h');
    head.append(el('b', '', a.title), el('span', '', a.by));
    const grid = el('div', 'rk-tiles');
    grid.style.setProperty('--cols', String(bookletColumns(a.songs.length)));
    grid.style.setProperty('--rows', String(Math.ceil(a.songs.length / bookletColumns(a.songs.length))));
    a.songs.forEach((s, i) => {
      const t = btn('rk-tile', '', () => deps.play(a, s.id), `Play ${s.title}`);
      t.dataset.song = String(s.id);
      const art = el('span', 'rk-tile-art');
      const own = deps.songArt(s.id);
      if (own) paint(art, own, a.id); else { paint(art, deps.art(a), a.id); art.append(el('span', 'rk-tile-no', pad2(i + 1))); }
      art.append(el('span', 'rk-tile-now', '▶ PLAYING'));
      t.append(art, el('span', 'rk-tile-t', `${pad2(i + 1)} · ${s.title}`));
      grid.append(t);
    });
    b.append(head, grid);
    return b;
  }

  function outCd(a: RackAlbum) {
    const stage = el('div', 'rk-stage rk-cdstage');
    const kase = el('div', 'rk-case');
    const tray = el('div', 'rk-tray');
    tray.append(disc(a));
    const lid = el('div', 'rk-lid');
    const outside = el('div', 'rk-lid-out');
    outside.append(cover(a, 'rk-front-art'), el('span', 'rk-hinge'));
    if (a.copy) outside.append(el('span', 'rk-sticker', `${a.copy} · CD`));
    outside.addEventListener('click', () => setView(a, 'open'));
    const inside = el('div', 'rk-lid-in');
    inside.append(booklet(a));
    lid.append(outside, inside);
    kase.append(tray, lid, rear(a, 'rk-cd-rear'));
    stage.append(kase);
    return stage;
  }

  function outLp(a: RackAlbum) {
    const stage = el('div', 'rk-stage rk-lpstage');
    const wrap = el('div', 'rk-lpwrap');
    const rec = btn('rk-rec', '', () => deps.play(a), `Play ${a.title}`);
    const spin = el('span', 'rk-rec-spin');
    spin.append(paint(el('span', 'rk-rec-label'), deps.art(a), a.id), el('span', 'rk-rec-hole'));
    rec.append(spin);
    const jacket = el('div', 'rk-jacket');
    const front = el('div', 'rk-jk-front');
    front.append(cover(a, 'rk-front-art'));
    if (a.copy) front.append(el('span', 'rk-sticker', `${a.copy} · Vinyl`));
    front.addEventListener('click', () => setView(a, view === 'out' ? 'front' : 'out'));
    jacket.append(front, rear(a, 'rk-jk-back'));
    wrap.append(rec, jacket);
    stage.append(wrap);
    return stage;
  }

  /** The buttons under the album, for where it is now. */
  function actions(a: RackAlbum) {
    const row = el('div', 'rk-acts');
    const cd = a.format === 'cd';
    const main: HTMLElement[] = [btn('rk-play', a.playing ? '▶ Playing · go to it' : '▶ Play album', () => deps.play(a))];
    if (a.playing) main.push(btn('rk-btn', 'Back to the radio', () => deps.stop(a)));
    const turn = btn('rk-btn', view === 'back' ? 'Front' : 'Turn over', () => setView(a, view === 'back' ? 'front' : 'back'));
    if (cd) main.push(btn('rk-btn', view === 'open' ? 'Close case' : 'Open case', () => setView(a, view === 'open' ? 'front' : 'open')), turn);
    else main.push(btn('rk-btn', view === 'out' ? 'Record back in' : 'Take record out', () => setView(a, view === 'out' ? 'front' : 'out')), turn);
    const away = btn('rk-btn', 'Put away', () => { pulled = null; deps.archive(a, true); draw(true); });
    away.disabled = deps.busy();
    main.push(away);
    row.append(...main);
    if (cd && view === 'open') {
      const parts = el('div', 'rk-parts');
      parts.setAttribute('role', 'group');
      parts.setAttribute('aria-label', 'What to look at');
      const opts: [Part, string][] = [['book', 'Booklet'], ['disc', 'Disc'], ...(wide() ? [['both', 'Both'] as [Part, string]] : [])];
      for (const [p, label] of opts) {
        const b = btn('rk-part', label, () => { part = p; place(a); });
        b.setAttribute('aria-pressed', String(part === p));
        parts.append(b);
      }
      return [parts, row];
    }
    return [row];
  }

  /** Move the album to a view in place (so it animates), and redraw only the buttons. */
  function setView(a: RackAlbum, v: View) {
    if (v === 'open' && view !== 'open') part = wide() ? 'both' : 'book';
    view = v;
    place(a);
  }
  function place(a: RackAlbum) {
    const box = root.querySelector('.rk-out') as HTMLElement | null;
    if (!box) return;
    box.dataset.view = view; box.dataset.part = part;
    box.querySelectorAll('.rk-parts, .rk-acts').forEach((n) => n.remove());
    box.append(...actions(a));
    syncNow();
  }

  /** The album out of the rack. */
  function out(a: RackAlbum) {
    const box = el('div', `rk-out rk-${a.format}${entering ? ' is-enter' : ''}`);
    entering = false;
    box.dataset.view = view; box.dataset.part = part;
    box.append(a.format === 'cd' ? outCd(a) : outLp(a), ...actions(a), btn('rk-close', '✕', () => { pulled = null; draw(true); }, 'Put it back on the rack'));
    return box;
  }

  /** Mark the song playing now, and spin the disc while its album plays (in place: no redraw). */
  function syncNow() {
    const n = deps.now();
    const a = pulled ? deps.albums().find((x) => x.key === pulled) : undefined;
    const sounding = !!a?.playing && n.playing;
    root.querySelectorAll('[data-song]').forEach((t) => t.classList.toggle('is-now', !!a?.playing && Number((t as HTMLElement).dataset.song) === n.id));
    root.querySelectorAll('.rk-cdisc, .rk-rec').forEach((d) => d.classList.toggle('is-spin', sounding));
  }

  function archivedList(list: RackAlbum[]) {
    const box = el('div', 'rk-arc');
    if (!list.length) { box.append(el('p', 'rk-mute', 'Nothing put away.')); return box; }
    for (const a of list) {
      const row = el('div', 'rk-arc-row');
      const t = el('span', 'rk-arc-t');
      t.append(el('b', '', a.title), el('small', '', [a.by, a.format === 'vinyl' ? 'Vinyl' : '', a.copy].filter(Boolean).join(' · ')));
      row.append(cover(a, 'rk-arc-art'), t, btn('rk-btn', 'Back on the rack', () => deps.archive(a, false)));
      if (a.removable) row.append(btn('rk-btn rk-rm', 'Remove', () => deps.remove(a), `Remove ${a.title} from your player`));
      for (const b of row.querySelectorAll('button')) (b as HTMLButtonElement).disabled = deps.busy();
      box.append(row);
    }
    box.append(el('p', 'rk-mute', 'Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.'));
    return box;
  }

  function draw(force = false) {
    const all = deps.albums();
    const out1 = pulled ? all.find((a) => a.key === pulled) : undefined;
    const key = JSON.stringify([all.map((a) => [a.key, a.archived, a.playing, a.copy, !!deps.art(a)]), pulled, out1?.songs.map((x) => !!deps.songArt(x.id)), showArchived, deps.note(), deps.busy()]);
    if (!force && key === drawn) { syncNow(); return; }
    drawn = key;
    const onRack = all.filter((a) => !a.archived), away = all.filter((a) => a.archived);
    if (pulled && !onRack.some((a) => a.key === pulled)) pulled = null;
    const parts: HTMLElement[] = [];
    const head = el('div', 'rk-head');
    head.append(el('h3', 'rk-h', 'Your albums'));
    if (away.length || showArchived) {
      const t = btn('rk-arc-btn', `Archived (${away.length})`, () => { showArchived = !showArchived; pulled = null; draw(true); });
      t.setAttribute('aria-expanded', String(showArchived));
      head.append(t);
    }
    parts.push(head);
    const note = deps.note();
    if (note) parts.push(el('p', 'rk-warn', note));
    if (showArchived) parts.push(archivedList(away));
    const cds = onRack.filter((a) => a.format === 'cd'), lps = onRack.filter((a) => a.format === 'vinyl');
    if (!onRack.length) parts.push(el('p', 'rk-mute', away.length ? 'Your rack is empty. The albums you put away are under Archived.' : 'No albums yet.'));
    const shelf = (label: string, list: RackAlbum[], make: (a: RackAlbum) => HTMLElement, cls: string) => {
      if (!list.length) return;
      const row = el('div', `rk-shelf ${cls}`);
      row.setAttribute('role', 'list');
      row.setAttribute('aria-label', label);
      for (const a of list) { const it = make(a); it.setAttribute('role', 'listitem'); row.append(it); }
      parts.push(el('p', 'rk-lab', `${label} · ${list.length.toLocaleString()}`), row);
      const p = list.find((a) => a.key === pulled);
      if (p) parts.push(out(p));
    };
    shelf('CDs', cds, spine, 'rk-cds');
    shelf('Vinyl', lps, sleeve, 'rk-crate');
    // Keep where each shelf was scrolled to.
    const scroll = [...root.querySelectorAll('.rk-shelf')].map((s) => (s as HTMLElement).scrollLeft);
    root.replaceChildren(...parts);
    [...root.querySelectorAll('.rk-shelf')].forEach((s, i) => { if (scroll[i]) (s as HTMLElement).scrollLeft = scroll[i]; });
    syncNow();
  }

  /** The rack, up to date; null when the player has no albums at all. */
  function render(): HTMLElement | null {
    if (!deps.albums().length) return null;
    draw();
    return root;
  }

  return { render };
}
