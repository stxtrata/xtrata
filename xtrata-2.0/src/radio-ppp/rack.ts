/**
 * The rack (claude/radio-album-rack-plan.md): the albums in a player, shown like the record shop's racks. CDs stand
 * spine-out on a shelf; records lean in a crate. Tap one and it comes out to face you; turn it over for its songs; a
 * song plays that song, "Play album" plays it from the start, both in Listen. "Put away" archives it: the album is
 * still the player's, it is only off the rack, and "Archived" brings it back.
 *
 * Plain DOM and CSS (3D flip, slide), no WebGL: it has to be light on a phone. Motion is dropped for reduced-motion.
 * The rack draws only when what it shows changes, so the page's frequent redraws never restart an animation.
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
  play(a: RackAlbum, songId?: number): void;
  /** Stop playing this album: back to the radio. */
  stop(a: RackAlbum): void;
  archive(a: RackAlbum, away: boolean): void;
  remove(a: RackAlbum): void;
  /** A line to show (an error, or "Unlock your player first."), and whether a change is being saved. */
  note(): string;
  busy(): boolean;
}

const el = (tag: string, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const btn = (cls: string, text: string, on: (e: MouseEvent) => void, label?: string) => {
  const b = el('button', cls, text) as HTMLButtonElement;
  b.type = 'button'; b.onclick = on; if (label) b.setAttribute('aria-label', label);
  return b;
};
/** A colour for an album with no artwork yet: from its id, so it is always the same. */
export const albumHue = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 360;
const pad2 = (n: number) => String(n).padStart(2, '0');

export function createRack(deps: RackDeps) {
  const root = el('section', 'rk');
  root.setAttribute('aria-label', 'Your albums');
  let pulled: string | null = null; // the key of the album out of the rack
  let flipped = false;
  let showArchived = false;
  let drawn = '';

  const cover = (a: RackAlbum, cls: string) => {
    const c = el('span', cls);
    const url = deps.art(a);
    if (url) c.style.backgroundImage = `url("${url.replace(/"/g, '%22')}")`;
    else c.style.background = `hsl(${albumHue(a.id)} 45% 32%)`;
    return c;
  };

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
    pulled = key; flipped = false; showArchived = false;
    draw(true);
    requestAnimationFrame(() => root.querySelector('.rk-out')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }

  /** The album out of the rack: its front (a CD case, or a sleeve with the record peeking out), and its back. */
  function out(a: RackAlbum) {
    const box = el('div', `rk-out rk-${a.format}`);
    const stage = el('div', 'rk-stage');
    const card = el('div', `rk-card${flipped ? ' is-back' : ''}`);
    const front = el('div', 'rk-face rk-front');
    if (a.format === 'vinyl') front.append(el('span', 'rk-disc'));
    front.append(cover(a, 'rk-front-art'));
    if (a.format === 'cd') front.append(el('span', 'rk-hinge'));
    if (a.copy) front.append(el('span', 'rk-sticker', `${a.copy} · ${a.format === 'vinyl' ? 'Vinyl' : 'CD'}`));
    const back = el('div', 'rk-face rk-back');
    back.append(el('b', 'rk-back-t', a.title), el('span', 'rk-back-b', [a.by, a.copy].filter(Boolean).join(' · ')));
    const ol = el('ol', 'rk-songs');
    a.songs.forEach((s, i) => {
      const li = el('li');
      li.append(btn('rk-song', '', () => deps.play(a, s.id), `Play ${s.title}`));
      (li.firstChild as HTMLElement).append(el('span', 'rk-n', pad2(i + 1)), el('span', 'rk-st', s.title), el('span', 'rk-go', '▶'));
      ol.append(li);
    });
    back.append(ol, el('span', 'rk-mark', 'XTRATA MUSIC'));
    card.append(front, back);
    // Swipe sideways to turn it over (a tap on a song still plays it).
    let x0: number | null = null;
    card.addEventListener('touchstart', (e) => { x0 = e.touches[0]?.clientX ?? null; }, { passive: true });
    card.addEventListener('touchend', (e) => { const x = e.changedTouches[0]?.clientX; if (x0 !== null && x !== undefined && Math.abs(x - x0) > 50) turn(); x0 = null; });
    front.addEventListener('click', () => turn());
    stage.append(card);
    const acts = el('div', 'rk-acts');
    acts.append(
      btn('rk-play', a.playing ? '▶ Playing · go to it' : '▶ Play album', () => deps.play(a)),
      ...(a.playing ? [btn('rk-btn', 'Back to the radio', () => deps.stop(a))] : []),
      btn('rk-btn rk-turn', flipped ? 'Front' : 'Turn over', () => turn()),
      btn('rk-btn', 'Put away', () => { pulled = null; deps.archive(a, true); draw(true); })
    );
    for (const b of acts.querySelectorAll('button')) if (b.textContent === 'Put away') (b as HTMLButtonElement).disabled = deps.busy();
    box.append(stage, acts, btn('rk-close', '✕', () => { pulled = null; draw(true); }, 'Put it back on the rack'));
    return box;
  }

  /** Turn the album over without redrawing, so the turn animates. */
  function turn() {
    flipped = !flipped;
    root.querySelector('.rk-card')?.classList.toggle('is-back', flipped);
    const t = root.querySelector('.rk-turn');
    if (t) t.textContent = flipped ? 'Front' : 'Turn over';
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
    const key = JSON.stringify([all.map((a) => [a.key, a.archived, a.playing, a.copy, !!deps.art(a)]), pulled, showArchived, deps.note(), deps.busy()]);
    if (!force && key === drawn) return;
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
  }

  /** The rack, up to date; null when the player has no albums at all. */
  function render(): HTMLElement | null {
    if (!deps.albums().length) return null;
    draw();
    return root;
  }

  return { render };
}
