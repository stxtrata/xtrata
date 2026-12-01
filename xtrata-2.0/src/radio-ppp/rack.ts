/**
 * The rack (claude/radio-album-rack-plan.md): the albums in a player, shown like the record shop's racks
 * (record-shop/src: cdstock.js, models.js, inspector.js, art.js). CDs stand spine-out on a shelf; records lean in a
 * crate. Tap one and it comes out to face you.
 *
 *  - A CD is a jewel case. Open it and the lid swings back on its hinge: inside the lid is the booklet (a tile per
 *    song, each with its own artwork; a tap plays that song, the one playing is marked), and in the tray is the
 *    printed disc (a tap plays the album; it spins while the album plays). Its back is the rear insert: every song in
 *    order (two columns when there are many), a barcode, the Xtrata Music line.
 *  - A record is a sleeve with the record peeking out. Take it out and it slides free (a tap plays the album; it
 *    spins while it plays). The sleeve's back lists the songs.
 *  - Drag it to turn it any way, all the way round; pinch or double-tap to zoom in (then a drag moves it about).
 *    "Front", "Turn over", "Open case" and the rest bring it back to a tidy position.
 *  - "Put away" archives it: still the player's, only off the rack; "Archived" brings it back.
 *
 * The shop tab (shop.ts, claude/radio-shop-tab-plan.md) uses the same rack with `layout: 'shop'`: covers face out on
 * shelves, three or more to a row, so a long list is easy to look through on a phone; one taken out opens in a sheet
 * over the shelves, with the shop's deal card under it.
 *
 * Plain DOM and CSS 3D, no WebGL, light enough for a phone. Like the shop's inspector, the pose (turn, tilt, how far
 * the lid is open, zoom) is driven frame by frame from code, and which face shows is worked out from the angle itself,
 * so a face swaps exactly edge-on: nothing flickers or shows through, on iOS Safari too (which does not honour
 * backface-visibility reliably). The rack draws only when what it shows changes; the pose and the song playing are
 * updated in place, so movement is never restarted.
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
  /** The shop's line under a cover facing out ("1 STX · 4 left"), and a badge over it ("Sold out"). */
  tag?: string;
  badge?: string;
  /** A small mark under a cover facing out ("Human made"). */
  mark?: string;
  /** Words printed in the edition: liner notes, and a note per song (by song id). Shown open, under the album. */
  liner?: string;
  songNotes?: Record<number, string>;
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
  /** 'rack' (the default): spines and a crate, the album out under its shelf. 'shop': covers face out, the album out in a sheet. */
  layout?: 'rack' | 'shop';
  /** The heading over the rack ("Your albums"); null for none. */
  heading?: string | null;
  /** Shown under the album out of the rack: the shop's deal card. Updated in place when `stamp` changes. */
  detail?(a: RackAlbum): HTMLElement | null;
  /** Anything else the detail depends on (prices, copies left, a payment under way). */
  stamp?(): string;
  /** Said when there is nothing on the shelves. */
  empty?(): string;
}

type View = 'front' | 'back' | 'open' | 'out';
type Part = 'book' | 'disc' | 'both';
/** Where the album is: turn and tilt (degrees), lid open (0..1), record out of its sleeve (0..1), shift sideways (case widths), zoom, pan (px). */
interface Pose { yaw: number; pitch: number; lid: number; rec: number; shift: number; zoom: number; panX: number; panY: number }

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
/** Rear insert columns: one for a short list, two from nine songs (fourteen fit as two columns of seven). */
export const rearColumns = (n: number) => (n <= 8 ? 1 : 2);
/** A barcode that is always the same for an album: bar widths from its id. */
export function barcode(id: string): number[] {
  let h = [...id].reduce((x, c) => (x * 33 + c.charCodeAt(0)) >>> 0, 5381);
  const out: number[] = [];
  for (let i = 0; i < 34; i++) { h = (h * 1103515245 + 12345) >>> 0; out.push(1 + (h >>> 16) % 4); }
  return out;
}
const wide = () => { try { return window.matchMedia('(min-width: 700px)').matches; } catch { return false; } };
const still = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** The nearest angle to `from` that shows the front (0) or the back (180). */
export const snapYaw = (from: number, back: boolean) => { const base = back ? 180 : 0; return base + Math.round((from - base) / 360) * 360; };
/** Which way a face points, from its own turn: true when it faces the viewer. */
export const facing = (deg: number) => Math.cos((deg * Math.PI) / 180) > 0;

export function createRack(deps: RackDeps) {
  const shop = deps.layout === 'shop';
  const root = el('section', shop ? 'rk rk--shop' : 'rk');
  root.setAttribute('aria-label', shop ? 'Shop' : 'Your albums');
  let stamped = '';
  let pulled: string | null = null; // the key of the album out of the rack
  let view: View = 'front';
  let part: Part = 'book';
  let showArchived = false;
  let drawn = '';
  let entering = false; // the album was just taken out: it slides in (a redraw later does not slide it again)

  // ---------------------------------------------------------------- the album in the hand: its pose, moved frame by frame
  const home = (): Pose => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let pose = home(), target = home();
  let frame = 0, last = 0;
  let parts: { stage: HTMLElement; zoom: HTMLElement; body: HTMLElement; faces: Record<string, HTMLElement | null>; cd: boolean } | null = null;

  /** Put every face where the pose says, and show only the faces turned towards the viewer. */
  function apply() {
    if (!parts) return;
    const p = pose, { body, zoom, faces } = parts;
    zoom.style.transform = `translate(${p.panX.toFixed(1)}px, ${p.panY.toFixed(1)}px) scale(${p.zoom.toFixed(3)})`;
    if (parts.cd) {
      // Open, the case turns about its spine; closed, about its middle.
      body.style.transformOrigin = `${(50 - 50 * p.lid).toFixed(2)}% 50%`;
      body.style.transform = `translateX(${(p.shift * 100).toFixed(2)}%) rotateX(${p.pitch.toFixed(2)}deg) rotateY(${p.yaw.toFixed(2)}deg)`;
      const lidDeg = -178 * p.lid;
      if (faces.lid) faces.lid.style.transform = `translateZ(6px) rotateY(${lidDeg.toFixed(2)}deg)`;
      const front = facing(p.yaw), lidOut = facing(p.yaw + lidDeg);
      show(faces.tray, front);
      show(faces.rear, !front);
      show(faces.out, lidOut && (p.lid > 0.02 || front));
      show(faces.in, !lidOut && p.lid > 0.02);
    } else {
      body.style.transform = `rotateX(${p.pitch.toFixed(2)}deg) rotateY(${p.yaw.toFixed(2)}deg)`;
      const front = facing(p.yaw);
      show(faces.front, front);
      show(faces.back, !front);
      if (faces.rec) faces.rec.style.transform = `translateX(${(p.rec * 100).toFixed(2)}%) translateZ(0)`;
      if (faces.wrap) faces.wrap.style.transform = `translateX(${(-40 * Math.max(0, p.rec - 0.3)).toFixed(2)}%)`;
    }
  }
  const show = (n: HTMLElement | null | undefined, on: boolean) => { if (!n) return; const v = on ? '' : 'hidden'; if (n.style.visibility !== v) n.style.visibility = v; };

  /** Ease the pose towards the target, a frame at a time, until it is there. */
  function tick(t: number) {
    frame = 0;
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
    last = t;
    const k = still() ? 1 : 1 - Math.exp(-dt * 9);
    let moving = false;
    for (const key of Object.keys(pose) as (keyof Pose)[]) {
      const d = target[key] - pose[key];
      if (Math.abs(d) < (key === 'zoom' || key === 'lid' || key === 'rec' || key === 'shift' ? 0.001 : 0.05)) pose[key] = target[key];
      else { pose[key] += d * k; moving = true; }
    }
    apply();
    if (moving) frame = requestAnimationFrame(tick); else last = 0;
  }
  const go = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick); } };
  /** Jump (no easing): while the listener's finger moves it. */
  const jump = () => { pose = { ...target }; apply(); };

  /** Drag to turn (any way round); with two fingers, pinch to zoom; zoomed in, a drag moves it about. Double-tap zooms. */
  function gestures(stage: HTMLElement) {
    const down = new Map<number, { x: number; y: number }>();
    let start: { x: number; y: number; yaw: number; pitch: number; panX: number; panY: number; dist: number; zoom: number } | null = null;
    let moved = false, lastTap = 0;
    const spread = () => { const [a, b] = [...down.values()]; return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0; };
    const begin = () => {
      const [a] = [...down.values()];
      start = { x: a.x, y: a.y, yaw: target.yaw, pitch: target.pitch, panX: target.panX, panY: target.panY, dist: spread(), zoom: target.zoom };
    };
    stage.addEventListener('pointerdown', (e) => {
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (down.size === 1) moved = false;
      begin();
    });
    stage.addEventListener('pointermove', (e) => {
      if (!down.has(e.pointerId) || !start) return;
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (down.size >= 2) {
        const d = spread();
        if (start.dist > 0) { target.zoom = clamp(start.zoom * (d / start.dist), 1, 3); if (target.zoom === 1) { target.panX = 0; target.panY = 0; } moved = true; jump(); }
        return;
      }
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) { moved = true; try { stage.setPointerCapture(e.pointerId); } catch { /* fine */ } }
      if (target.zoom > 1.02) { target.panX = start.panX + dx; target.panY = start.panY + dy; }
      else { target.yaw = start.yaw + dx * 0.6; if (e.pointerType === 'mouse') target.pitch = clamp(start.pitch - dy * 0.3, -35, 35); }
      jump();
    });
    const end = (e: PointerEvent) => {
      down.delete(e.pointerId);
      if (down.size) { begin(); return; }
      start = null;
      if (moved) { syncTurn(); return; }
      // A quick second tap in place: zoom in, or back out.
      if (e.pointerType !== 'mouse') {
        const now = Date.now();
        if (now - lastTap < 320) { zoomTo(target.zoom > 1.02 ? 1 : 2.2); lastTap = 0; moved = true; } else lastTap = now;
      }
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    // A drag never counts as a tap on whatever it started on.
    stage.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    stage.addEventListener('dblclick', (e) => { e.preventDefault(); zoomTo(target.zoom > 1.02 ? 1 : 2.2); });
    // A trackpad pinch (or ctrl + wheel) zooms; a plain wheel still scrolls the page.
    stage.addEventListener('wheel', (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      target.zoom = clamp(target.zoom * Math.exp(-e.deltaY / 200), 1, 3);
      if (target.zoom === 1) { target.panX = 0; target.panY = 0; }
      jump();
    }, { passive: false });
  }
  function zoomTo(z: number) { target.zoom = z; if (z === 1) { target.panX = 0; target.panY = 0; } go(); }
  /** After a drag, the buttons follow which side is towards the viewer. */
  function syncTurn() {
    const a = currentAlbum();
    if (!a) return;
    const backNow = !facing(target.yaw);
    if (backNow && view !== 'back') { view = 'back'; place(a, false); }
    else if (!backNow && view === 'back') { view = 'front'; place(a, false); }
  }

  const paint = (node: HTMLElement, url: string, id: string) => {
    if (url) node.style.backgroundImage = `url("${url.replace(/"/g, '%22')}")`;
    else node.style.backgroundColor = `hsl(${albumHue(id)} 45% 32%)`;
    return node;
  };
  const cover = (a: RackAlbum, cls: string) => paint(el('span', cls), deps.art(a), a.id);
  const currentAlbum = () => (pulled ? deps.albums().find((x) => x.key === pulled) : undefined);

  function spine(a: RackAlbum) {
    const b = btn(`rk-sp${a.playing ? ' is-on' : ''}${pulled === a.key ? ' is-out' : ''}`, '', () => pull(a.key), `${a.title}${a.by ? ', ' + a.by : ''}${a.playing ? ', playing now' : ''}`);
    const band = el('span', 'rk-sp-band');
    band.append(el('span', 'rk-sp-t', a.title), ...(a.by ? [el('span', 'rk-sp-b', a.by)] : []));
    b.append(cover(a, 'rk-sp-art'), band);
    b.setAttribute('aria-expanded', String(pulled === a.key));
    return b;
  }
  function sleeve(a: RackAlbum) {
    const b = btn(`rk-lp${a.playing ? ' is-on' : ''}${pulled === a.key ? ' is-out' : ''}`, '', () => pull(a.key), `${a.title}${a.by ? ', ' + a.by : ''}, vinyl${a.playing ? ', playing now' : ''}`);
    b.append(cover(a, 'rk-lp-art'));
    b.setAttribute('aria-expanded', String(pulled === a.key));
    return b;
  }

  /** A cover facing out on a shop shelf: a case or a sleeve, its title and who made it, and the shop's line. */
  function face(a: RackAlbum) {
    const b = btn(`rk-fc rk-fc--${a.format}${a.playing ? ' is-on' : ''}${pulled === a.key ? ' is-out' : ''}`, '', () => pull(a.key),
      [a.title, a.by, a.format === 'vinyl' ? 'vinyl' : 'CD', a.tag, a.badge].filter(Boolean).join(', '));
    const art = cover(a, 'rk-fc-art');
    if (a.badge) art.append(el('span', 'rk-fc-badge', a.badge));
    b.append(art, el('b', 'rk-fc-t', a.title), ...(a.by ? [el('span', 'rk-fc-b', a.by)] : []), ...(a.tag ? [el('span', 'rk-fc-tag', a.tag)] : []), ...(a.mark ? [el('span', 'rk-fc-mark', a.mark)] : []));
    b.setAttribute('aria-haspopup', 'dialog');
    return b;
  }

  /** Take an album out (or put it back): in the shop it opens in a sheet over the shelves. */
  function pull(key: string | null) {
    if (key === null || pulled === key) { pulled = null; draw(true); return; }
    pulled = key; view = 'front'; showArchived = false; entering = true;
    pose = home(); target = home();
    draw(true);
    if (shop) requestAnimationFrame(() => (root.querySelector('.rk-out .rk-close') as HTMLElement | null)?.focus({ preventScroll: true }));
    else requestAnimationFrame(() => root.querySelector('.rk-out')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }

  /** The rear insert (a CD's back, a sleeve's back): title, what it is, every song in order, a barcode. */
  function rear(a: RackAlbum, cls: string) {
    const r = el('div', `rk-rear ${cls}`);
    r.append(el('b', 'rk-rear-t', a.title), el('span', 'rk-rear-b', [a.by, `${a.songs.length} ${a.songs.length === 1 ? 'song' : 'songs'}`, a.copy].filter(Boolean).join(' · ')));
    const ol = el('ol', 'rk-songs');
    const cols = rearColumns(a.songs.length);
    ol.style.setProperty('--cols', String(cols));
    ol.style.setProperty('--rows', String(Math.ceil(a.songs.length / cols)));
    a.songs.forEach((s, i) => {
      const li = el('li');
      const b = btn('rk-song', '', () => deps.play(a, s.id), `Play ${s.title}`);
      b.dataset.song = String(s.id);
      b.append(el('span', 'rk-n', pad2(i + 1)), el('span', 'rk-st', s.title));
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
    const zoom = el('div', 'rk-zoom');
    const kase = el('div', 'rk-case');
    const tray = el('div', 'rk-face rk-tray');
    tray.append(disc(a));
    const back = rear(a, 'rk-face rk-cd-rear');
    const lid = el('div', 'rk-lid');
    const outside = el('div', 'rk-face rk-lid-out');
    outside.append(cover(a, 'rk-front-art'), el('span', 'rk-hinge'));
    if (a.copy) outside.append(el('span', 'rk-sticker', `${a.copy} · CD`));
    outside.addEventListener('click', () => setView(a, 'open'));
    const inside = el('div', 'rk-face rk-lid-in');
    inside.append(booklet(a));
    lid.append(outside, inside);
    kase.append(tray, back, lid);
    zoom.append(kase);
    stage.append(zoom);
    gestures(stage);
    parts = { stage, zoom, body: kase, faces: { tray, rear: back, lid, out: outside, in: inside }, cd: true };
    return stage;
  }

  function outLp(a: RackAlbum) {
    const stage = el('div', 'rk-stage rk-lpstage');
    const zoom = el('div', 'rk-zoom');
    const wrap = el('div', 'rk-lpwrap');
    const jacket = el('div', 'rk-jacket');
    const rec = btn('rk-rec', '', () => deps.play(a), `Play ${a.title}`);
    const spin = el('span', 'rk-rec-spin');
    spin.append(paint(el('span', 'rk-rec-label'), deps.art(a), a.id), el('span', 'rk-rec-hole'));
    rec.append(spin);
    const front = el('div', 'rk-face rk-jk-front');
    front.append(cover(a, 'rk-front-art'));
    if (a.copy) front.append(el('span', 'rk-sticker', `${a.copy} · Vinyl`));
    front.addEventListener('click', () => setView(a, view === 'out' ? 'front' : 'out'));
    const back = rear(a, 'rk-face rk-jk-back');
    jacket.append(rec, front, back);
    wrap.append(jacket);
    zoom.append(wrap);
    stage.append(zoom);
    gestures(stage);
    parts = { stage, zoom, body: jacket, faces: { front, back, rec, wrap }, cd: false };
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
    if (!shop) {
      const away = btn('rk-btn', 'Put away', () => { pulled = null; deps.archive(a, true); draw(true); });
      away.disabled = deps.busy();
      main.push(away);
    }
    row.append(...main);
    const out: HTMLElement[] = [];
    if (cd && view === 'open') {
      const chips = el('div', 'rk-parts');
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', 'What to look at');
      const opts: [Part, string][] = [['book', 'Booklet'], ['disc', 'Disc'], ...(wide() ? [['both', 'Both'] as [Part, string]] : [])];
      for (const [p, label] of opts) {
        const b = btn('rk-part', label, () => { part = p; aim(); place(a, false); });
        b.setAttribute('aria-pressed', String(part === p));
        chips.append(b);
      }
      out.push(chips);
    }
    out.push(row, el('p', 'rk-tip', 'Drag to turn it · pinch or double-tap to zoom'));
    // Opened (the booklet) or the record out (the inner sleeve): the words printed in it, to read in full.
    const inside = cd ? view === 'open' : view === 'out';
    const notes = a.songs.filter((x) => a.songNotes?.[x.id]);
    if (inside && (a.liner || notes.length)) {
      const w = el('div', 'rk-words');
      w.append(el('h4', 'rk-words-h', cd ? 'In the booklet' : 'On the inner sleeve'));
      if (a.liner) for (const para of a.liner.split(/\n{2,}/)) w.append(el('p', 'rk-liner', para));
      if (notes.length) {
        const ol = el('ol', 'rk-snotes');
        for (const x of notes) {
          const li = el('li');
          li.dataset.song = String(x.id);
          li.append(el('b', '', `${pad2(a.songs.indexOf(x) + 1)} · ${x.title}`), el('p', '', a.songNotes![x.id]));
          ol.append(li);
        }
        w.append(ol);
      }
      out.push(w);
    }
    return out;
  }

  /** The tidy pose for the view: front or back square on, the lid open or shut, the record in or out, zoom back to 1. */
  function aim() {
    const a = currentAlbum();
    target.pitch = 0; target.zoom = 1; target.panX = 0; target.panY = 0;
    target.yaw = snapYaw(target.yaw, view === 'back');
    target.lid = view === 'open' ? 1 : 0;
    target.rec = view === 'out' ? 0.78 : 0.3;
    target.shift = view === 'open' && a?.format === 'cd' ? (part === 'book' ? 1 : part === 'both' ? 0.5 : 0) : 0;
    go();
  }
  /** Move the album to a view (it eases there), and redraw only the buttons. */
  function setView(a: RackAlbum, v: View) {
    if (v === 'open' && view !== 'open') part = wide() ? 'both' : 'book';
    view = v;
    aim();
    place(a, true);
  }
  function place(a: RackAlbum, _moved: boolean) {
    const box = root.querySelector('.rk-out') as HTMLElement | null;
    if (!box) return;
    box.dataset.view = view; box.dataset.part = part;
    box.querySelectorAll('.rk-parts, .rk-acts, .rk-tip, .rk-words').forEach((n) => n.remove());
    const close = box.querySelector('.rk-detail') ?? box.querySelector('.rk-close');
    for (const n of actions(a)) box.insertBefore(n, close);
    syncNow();
  }

  /** The album out of the rack. */
  function out(a: RackAlbum) {
    const box = el('div', `rk-out rk-${a.format}${entering ? ' is-enter' : ''}${shop ? ' rk-sheet' : ''}`);
    entering = false;
    box.dataset.view = view; box.dataset.part = part;
    if (shop) { box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', a.title); }
    const detail = deps.detail?.(a);
    if (detail) detail.classList.add('rk-detail');
    box.append(a.format === 'cd' ? outCd(a) : outLp(a), ...actions(a), ...(detail ? [detail] : []),
      btn('rk-close', '✕', () => { pulled = null; draw(true); }, shop ? 'Back to the shelves' : 'Put it back on the rack'));
    if (shop) box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { pulled = null; draw(true); } });
    return box;
  }

  /** Mark the song playing now, and spin the disc while its album plays (in place: no redraw). */
  function syncNow() {
    const n = deps.now();
    const a = currentAlbum();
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
    const key = JSON.stringify([all.map((a) => [a.key, a.archived, a.playing, a.copy, a.format, a.tag, a.badge, a.mark, !!a.liner, a.songNotes ? Object.keys(a.songNotes).length : 0, !!deps.art(a)]), pulled, out1?.songs.map((x) => !!deps.songArt(x.id)), showArchived, deps.note(), deps.busy(), all.length ? '' : deps.empty?.() ?? '']);
    const stamp = deps.stamp?.() ?? '';
    if (!force && key === drawn) {
      // Only the deal card changed (a price, copies left, a payment under way): swap it, leave the album where it is.
      if (stamp !== stamped && out1) {
        stamped = stamp;
        const old = root.querySelector('.rk-out .rk-detail');
        const next = deps.detail?.(out1);
        if (next) next.classList.add('rk-detail');
        if (old && next) old.replaceWith(next); else if (old) old.remove(); else if (next) root.querySelector('.rk-out .rk-close')?.before(next);
      }
      syncNow(); return;
    }
    drawn = key; stamped = stamp;
    const onRack = all.filter((a) => !a.archived), away = all.filter((a) => a.archived);
    if (pulled && !onRack.some((a) => a.key === pulled)) pulled = null;
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    parts = null;
    const kids: HTMLElement[] = [];
    const head = el('div', 'rk-head');
    const heading = deps.heading === undefined ? 'Your albums' : deps.heading;
    if (heading) head.append(el('h3', 'rk-h', heading));
    if (!shop && (away.length || showArchived)) {
      const t = btn('rk-arc-btn', `Archived (${away.length})`, () => { showArchived = !showArchived; pulled = null; draw(true); });
      t.setAttribute('aria-expanded', String(showArchived));
      head.append(t);
    }
    if (head.childElementCount) kids.push(head);
    const note = deps.note();
    if (note) kids.push(el('p', 'rk-warn', note));
    if (showArchived) kids.push(archivedList(away));
    const cds = onRack.filter((a) => a.format === 'cd'), lps = onRack.filter((a) => a.format === 'vinyl');
    if (!onRack.length) kids.push(el('p', 'rk-mute', deps.empty?.() ?? (away.length ? 'Your rack is empty. The albums you put away are under Archived.' : 'No albums yet.')));
    const shelf = (label: string, list: RackAlbum[], make: (a: RackAlbum) => HTMLElement, cls: string) => {
      if (!list.length) return;
      const row = el('div', `rk-shelf ${cls}`);
      row.setAttribute('role', 'list');
      row.setAttribute('aria-label', label);
      for (const a of list) { const it = make(a); it.setAttribute('role', 'listitem'); row.append(it); }
      kids.push(el('p', 'rk-lab', `${label} · ${list.length.toLocaleString()}`), row);
      const p = list.find((a) => a.key === pulled);
      if (p) kids.push(out(p));
    };
    if (shop) { shelf('CDs', cds, face, 'rk-faces'); shelf('Vinyl', lps, face, 'rk-faces rk-faces--lp'); }
    else { shelf('CDs', cds, spine, 'rk-cds'); shelf('Vinyl', lps, sleeve, 'rk-crate'); }
    // The sheet covers the page: the page underneath stays still while it is open.
    if (shop) document.documentElement.classList.toggle('rk-sheet-open', !!pulled);
    // Keep where each shelf was scrolled to.
    const scroll = [...root.querySelectorAll('.rk-shelf')].map((s) => (s as HTMLElement).scrollLeft);
    root.replaceChildren(...kids);
    [...root.querySelectorAll('.rk-shelf')].forEach((s, i) => { if (scroll[i]) (s as HTMLElement).scrollLeft = scroll[i]; });
    // The album in the hand keeps its pose through a redraw.
    if (parts) { apply(); if (JSON.stringify(pose) !== JSON.stringify(target)) go(); }
    syncNow();
  }

  /** The rack, up to date; null when the player has no albums at all. */
  function render(): HTMLElement | null {
    if (!shop && !deps.albums().length) return null;
    draw();
    return root;
  }

  /** Take this album out (the shop opening on a release from a link), or put whatever is out back (null). */
  const takeOut = (key: string | null) => pull(key);
  /** The key of the album out now, if any. */
  const current = () => pulled;

  return { render, takeOut, current };
}
