/**
 * "Make an album from your wallets" (claude/listener-umbrella-plan.md, stage 3): an album of songs held across the
 * player, its linked wallet and the wallets joined under it, signed by the player alone. Joining a wallet was its consent
 * to this, so no Xverse or Leather is needed: it works on a phone.
 *
 * First a choice: a free album to share (this walk), or an edition for the shop (CD or vinyl, copies, a price: Masters,
 * which presses from the same wallets and pays per song). Then a walk, one step at a time:
 *   1. Pick the songs, in play order, from every wallet (tap again to take one out).
 *   2. Name it: title, "by" (the player's main name to start with), an optional cover.
 *   3. Confirm in the player's box (page.ts lights it up and brings it into view).
 *   4. Made ✓: its link, to share.
 * The server checks every song is held by one of the player's wallets at that moment and refuses otherwise; it keeps who
 * held each song. Listeners add it like any release. Each play pays whichever wallet holds that song. Free for now.
 * A wallet that cannot be read says "unavailable": its songs are not offered, never shown as none.
 */
import { PLAYER_MAX_TRACKS, validatePlayer, type PlayerDefinition } from '../lib/listening-wallet/gift-players';
import type { SignCompilationResult } from '../lib/listening-wallet/messages';

type Song = { id: number; title: string; artist: string };
export interface WalletSongs { wallet: string; songs: Song[] | null | undefined }
export interface CompileDeps {
  json(url: string, init?: RequestInit): Promise<any>;
  /** The player (the passkey's own wallet), whether it is unlocked, and whether its box can sign an album. */
  player(): { root?: string; unlocked: boolean; canSign: boolean };
  /** Songs per wallet (the player first): `undefined` still being read, `null` could not be read. Null: not known yet. */
  songs(): WalletSongs[] | null;
  /** Read (or read again) the songs across the wallets. */
  readSongs(): void;
  /** The player's main name's wallet, when it has one. */
  mainWallet(): string | undefined;
  sign(definition: PlayerDefinition, wallets: number): Promise<SignCompilationResult>;
  who(address: string): string;
  showBox(): void;
  copy(text: string): Promise<boolean>;
  link(id: string): string;
  /** Open Masters, where editions for the shop are pressed (from the same wallets, paid per song). */
  openMasters(): void;
  busy(): boolean;
  changed(): void;
}

type Step = 'kind' | 'pick' | 'name' | 'sign' | 'done';
type Made = { id: string; title: string; tracks: { id: number }[] };
const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const button = (label: string, run: () => void, cls = 'tiny') => { const b = el('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.onclick = run; return b; };
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const cancelled = (m: string) => /cancel|reject|denied|closed|not now/i.test(m);

export function createCompile(deps: CompileDeps) {
  let step: Step | null = null;
  let picked: number[] = [];
  let title = '', by = '', cover = '';
  let note = '', working = false;
  let result: { id: string; title: string; existing: boolean } | null = null;
  let copied = false;
  let made: { for: string; list: Made[]; at: number } | null = null;
  const inputs: Record<string, HTMLInputElement> = {};

  function input(key: 'title' | 'by' | 'cover', placeholder: string, label: string, max: number, get: () => string, set: (v: string) => void) {
    let i = inputs[key];
    if (!i) {
      i = el('input') as HTMLInputElement;
      i.type = 'text'; i.placeholder = placeholder; i.autocomplete = 'off'; i.maxLength = max;
      i.setAttribute('aria-label', label);
      i.oninput = () => set(i.value);
      inputs[key] = i;
    }
    if (document.activeElement !== i) i.value = get();
    return i;
  }

  function loadMade(root: string, force = false) {
    if (!force && made?.for === root && Date.now() - made.at < 60_000) return;
    made = { for: root, list: made?.for === root ? made.list : [], at: Date.now() };
    deps.json('/radio/release/by?artist=' + encodeURIComponent(root)).then(
      (r) => { if (Array.isArray(r?.releases)) made = { for: root, at: Date.now(), list: r.releases.filter((x: any) => typeof x?.id === 'string' && typeof x?.title === 'string' && x.compilation) }; },
      () => { /* tried again later */ }
    ).finally(deps.changed);
  }

  const start = () => {
    step = 'kind'; picked = []; title = ''; cover = ''; note = ''; result = null; copied = false;
    const main = deps.mainWallet();
    by = main ? deps.who(main) : '';
    for (const k of Object.keys(inputs)) inputs[k].value = '';
    deps.readSongs(); deps.changed();
  };
  const end = () => { step = null; note = ''; deps.changed(); };

  async function make(root: string, all: WalletSongs[]) {
    if (working) return;
    let definition: PlayerDefinition;
    try { definition = validatePlayer({ title: title.trim(), subtitle: by.trim(), tracks: [...picked], cover: /^\d{1,9}$/.test(cover.trim().replace(/^#/, '')) ? Number(cover.trim().replace(/^#/, '')) : null }); }
    catch (e) { note = (e as Error).message; step = 'name'; deps.changed(); return; }
    // How many wallets the songs come from (only shown in the box).
    const from = new Set(picked.map((id) => all.find((w) => w.songs?.some((s) => s.id === id))?.wallet).filter(Boolean)).size;
    working = true; note = ''; deps.changed();
    try {
      const signed = await deps.sign(definition, from);
      const r = await deps.json('/radio/release/create', post({ definition: signed.definition, request: signed.request, signature: signed.signature, compilation: true }));
      result = { id: String(r.id), title: String(r.title ?? definition.title), existing: !!r.existing };
      step = 'done'; loadMade(root, true);
    } catch (e) {
      const m = (e as Error)?.message || '';
      note = cancelled(m) ? 'Stopped. Nothing was made. Confirm again when you are ready.' : (m || 'Nothing was made. Try again.');
    } finally { working = false; deps.changed(); }
  }

  function walk(root: string): HTMLElement {
    const box = el('div', '', 'ppp-walk');
    const all = deps.songs();
    const n = { kind: 0, pick: 1, name: 2, sign: 3, done: 3 }[step!];
    box.append(el('p', step === 'done' ? 'Made ✓' : step === 'kind' ? 'Make an album' : `Free album · step ${n} of 3`, 'ppp-walk-step'));
    const actions = (...b: HTMLElement[]) => { const r = el('div', '', 'ppp-walk-actions'); r.append(...b); return r; };
    const cancel = () => button(step === 'done' ? 'Finished' : 'Cancel', end);
    const songOf = (id: number) => all?.flatMap((w) => w.songs ?? []).find((s) => s.id === id);

    if (step === 'kind') {
      box.append(el('p', 'What are you making?', 'ppp-walk-title'));
      const choice = (title: string, text: string, run: () => void, cls: string) => {
        const b = el('button', '', 'ppp-compile-kind ' + cls) as HTMLButtonElement; b.type = 'button';
        b.append(el('b', title), el('span', text)); b.onclick = run; return b;
      };
      box.append(
        choice('An edition for the shop', 'CD or vinyl, numbered copies, a price, in the record shop. Each sale is split equally by song between the wallets that hold them. Made in Masters.', () => { step = null; deps.changed(); deps.openMasters(); }, 'is-primary'),
        choice('A free album to share', 'A link anyone can add to their player for free. Each play pays whichever wallet holds that song. No price, no copies.', () => { step = 'pick'; note = ''; deps.changed(); }, ''),
        actions(cancel())
      );
      return box;
    }

    if (step === 'pick') {
      box.append(el('p', 'Pick the songs', 'ppp-walk-title'),
        el('p', `Tap songs in the order they should play (up to ${PLAYER_MAX_TRACKS}). Tap one again to take it out.`, 'ppp-mute'));
      if (!all) { box.append(el('p', 'Reading your wallets…', 'ppp-mute'), actions(cancel())); return box; }
      for (const w of all) {
        const label = w.wallet === root ? 'this player' : deps.who(w.wallet);
        if (w.songs === undefined) { box.append(el('p', `${label}: checking…`, 'ppp-mute')); continue; }
        if (w.songs === null) { box.append(el('p', `${label}: unavailable right now (its songs are not offered)`, 'ppp-warn')); continue; }
        if (!w.songs.length) continue;
        const head = el('p', ''); head.append(el('strong', label), ` · ${w.songs.length} song${w.songs.length === 1 ? '' : 's'}`);
        box.append(head);
        const list = el('div', '', 'ppp-compile-songs');
        for (const s of w.songs) {
          const at = picked.indexOf(s.id);
          const b = el('button', '', 'ppp-compile-song' + (at >= 0 ? ' is-on' : '')) as HTMLButtonElement;
          b.type = 'button';
          b.append(el('i', at >= 0 ? String(at + 1) : '+'), el('b', s.title || 'Song'), el('span', `${s.artist ? s.artist + ' · ' : ''}#${s.id}`));
          b.onclick = () => {
            const i = picked.indexOf(s.id);
            if (i >= 0) picked.splice(i, 1);
            else if (picked.length >= PLAYER_MAX_TRACKS) { note = `An album holds up to ${PLAYER_MAX_TRACKS} songs.`; deps.changed(); return; }
            else picked.push(s.id);
            note = ''; deps.changed();
          };
          list.append(b);
        }
        box.append(list);
      }
      if (all.every((w) => w.songs !== undefined) && !all.some((w) => w.songs?.length)) box.append(el('p', 'No songs found in your wallets yet.', 'ppp-mute'));
      if (note) box.append(el('p', note, 'ppp-warn'));
      const next = button(picked.length ? `Next · ${picked.length} song${picked.length === 1 ? '' : 's'}` : 'Next', () => { step = 'name'; note = ''; deps.changed(); }, 'primary');
      next.disabled = !picked.length;
      box.append(actions(next, cancel(), button('Look again', () => deps.readSongs())));
      return box;
    }

    if (step === 'name') {
      box.append(el('p', 'Name it', 'ppp-walk-title'));
      const field = (label: string, i: HTMLInputElement, hint = '') => { const f = el('label', '', 'ppp-compile-field'); f.append(el('span', label), i); if (hint) f.append(el('small', hint, 'ppp-mute')); return f; };
      box.append(
        field('Title', input('title', 'e.g. From the collection', 'Album title', 60, () => title, (v) => { title = v; })),
        field('By', input('by', 'Your name', 'Shown under the title', 80, () => by, (v) => { by = v; }), 'Shown under the title.'),
        field('Cover (optional)', input('cover', '#1234', 'Cover inscription number', 10, () => cover, (v) => { cover = v; }), 'An image’s number. Left empty, the first song’s artwork fronts it.')
      );
      const ol = el('ol', '', 'ppp-compile-order');
      for (const id of picked) { const s = songOf(id); ol.append(el('li', `${s?.title || 'Song'} · #${id}`)); }
      box.append(el('p', 'In this order:', 'ppp-mute'), ol);
      if (note) box.append(el('p', note, 'ppp-warn'));
      box.append(actions(
        button('Next', () => {
          if (!title.trim()) { note = 'Give it a title.'; deps.changed(); return; }
          if (cover.trim() && !/^#?\d{1,9}$/.test(cover.trim())) { note = 'A cover is an inscription number, like #1234. Or leave it empty.'; deps.changed(); return; }
          step = 'sign'; note = ''; deps.changed();
        }, 'primary'),
        button('Back', () => { step = 'pick'; note = ''; deps.changed(); }),
        cancel()));
      return box;
    }

    if (step === 'sign') {
      box.append(el('p', 'Confirm in your player', 'ppp-walk-title'));
      const sum = el('p', ''); sum.append(el('strong', `“${title.trim()}”`), `${by.trim() ? ' · ' + by.trim() : ''} · ${picked.length} song${picked.length === 1 ? '' : 's'}`);
      box.append(sum,
        el('p', 'Tap “Make the album”, then confirm in your player’s box (it lights up). No Xverse or Leather needed: the wallets you joined already agreed to this.', 'ppp-mute'),
        el('p', 'Listeners can add it to their player. Each play pays whichever of your wallets holds that song. It is free to add for now.', 'ppp-mute'));
      if (note) box.append(el('p', note, 'ppp-warn'));
      const go = button(working ? 'Confirm in the box…' : 'Make the album', () => void make(root, all ?? []), 'primary');
      go.disabled = working || deps.busy();
      const show = button('Show me the box', () => deps.showBox());
      box.append(actions(go, ...(working ? [show] : [button('Back', () => { step = 'name'; note = ''; deps.changed(); })]), cancel()));
      return box;
    }

    // done
    const r = result!;
    box.append(el('p', `${r.existing ? 'It was made already' : 'Made'}: “${r.title}”`, 'ppp-walk-title'),
      el('p', 'Share its link. Anyone who opens it can add it to their player.', 'ppp-mute'));
    const url = deps.link(r.id);
    const a = el('a', url, 'ppp-addr-full') as HTMLAnchorElement; a.href = url; a.target = '_blank'; a.rel = 'noopener';
    box.append(a);
    const copy = button(copied ? 'Copied ✓' : 'Copy link', () => { void deps.copy(url).then((ok) => { copied = ok; deps.changed(); }); }, 'primary');
    box.append(actions(copy, button('Make another', start), cancel()));
    return box;
  }

  /** The section's body, or null when there is no player open. */
  function body(open: boolean): HTMLElement[] | null {
    const p = deps.player();
    if (!p.root) return null;
    if (!open) return [];
    const root = p.root;
    if (!p.unlocked) return [el('p', 'Unlock your player first.', 'ppp-warn')];
    if (!p.canSign) return [el('p', 'The listening wallet box needs an update before it can make albums. Try again shortly.', 'ppp-warn')];
    if (step) return [walk(root)];
    loadMade(root);
    const out: HTMLElement[] = [
      el('p', 'Put songs from all your wallets together as one album: the player, your linked wallet and every wallet under it. Sell it as an edition in the shop, or share it free. Your player signs it alone, so it works on your phone too.', 'ppp-mute')
    ];
    const go = button('♫ Make an album', start, 'primary ppp-umbrella-add');
    go.disabled = deps.busy();
    out.push(go);
    if (made?.for === root && made.list.length) {
      out.push(el('p', 'Albums made from your wallets', 'ppp-cyan'));
      for (const m of made.list) {
        const row = el('p', '');
        const a = el('a', m.title) as HTMLAnchorElement; a.href = deps.link(m.id); a.target = '_blank'; a.rel = 'noopener';
        row.append(a, el('span', ` · ${m.tracks.length} song${m.tracks.length === 1 ? '' : 's'}`, 'ppp-mute'));
        out.push(row);
      }
    }
    return out;
  }

  return { body, walking: () => step !== null };
}
