/**
 * "Move to another player" (claude/player-migration-plan.md): for a player moving what it holds to another player, such
 * as an old player that predates backup words moving to a new one that has them.
 *
 * It lists what this player can hand on, in the order that works:
 *  1. its copies of editions: given to the other player (a signature in the wallet box; no money moves, no fee);
 *  2. the songs, covers and Music Hero record it holds: each sent on chain (the box shows the number and the full
 *     address; the transaction can move that one inscription and nothing else; a small network fee from this player);
 *  3. last, its STX: returns are pointed at the other player, then the listener taps Return all as usual (a gifted
 *     player's unused gift still goes back to whoever gave it).
 *
 * Nothing here moves anything by itself: every item is the listener's own tap, confirmed in the wallet box. A read that
 * fails says so, never "nothing to move". What cannot move (likes, play history, a wall number) is said plainly.
 */
import { isMainnetStandardAddress as isSp } from '../lib/listening-wallet/link';

export interface MoveCopy { id: string; title: string; copy: number; plays: boolean }
export interface MoveDeps {
  json(url: string, init?: RequestInit): Promise<any>;
  /** The open player (the passkey's own wallet), and whether it is unlocked now. */
  player(): { address?: string; unlocked: boolean };
  /** The player's claimed Music Hero record, while it still holds it. */
  record(): number | null;
  /** This player's copies of editions (its shelf). */
  copies(): MoveCopy[];
  sendInscription(id: number, to: string): Promise<void>;
  /** Sent in the last day, by inscription number. */
  sent(): Record<string, { txid: string; at: number; to: string }>;
  signGive(release: string, to: string, shown: { title?: string; copy?: number }): Promise<{ request: unknown; signature: string }>;
  /** The server's answer to a gift: this player's shelf as it now stands. */
  gave(albums: unknown, archived: unknown): void;
  /** Where returns go now when it is an address the listener chose, and setting it. */
  returnTo(): string | undefined;
  /** The main wallet this player is linked to: its returns always go there. */
  linked(): string | undefined;
  setReturnTo(address: string): void;
  busy(): boolean;
  changed(): void;
  explorer(txid: string): string;
  store: { get(key: string): string | null; set(key: string, value: string | null): void };
}

type Held = { songs: { id: number; title: string }[]; images: number[]; more: boolean };
const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const button = (label: string, run: () => void, cls = '') => { const b = el('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.onclick = run; return b; };
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

export function createMove(deps: MoveDeps) {
  const toKey = (player: string) => 'xtrata.radio.move.to.v1:' + player;
  let held: { for: string; view: Held | null; error: string; at: number } | null = null;
  let reading = false;
  let giving = '';
  let note = '';
  let draft = '';
  // Kept across redraws, so typing is never interrupted.
  let input: HTMLInputElement | null = null;

  const target = (player: string) => { const v = (deps.store.get(toKey(player)) || '').trim(); return isSp(v) && v !== player ? v : ''; };

  async function read(player: string) {
    if (reading) return;
    reading = true; deps.changed();
    try {
      const w = encodeURIComponent(player);
      const [s, i] = await Promise.all([deps.json('/radio/release/songs?wallet=' + w), deps.json('/radio/release/images?wallet=' + w)]);
      if (!Array.isArray(s?.songs) || !Array.isArray(i?.images)) throw new Error('unreadable');
      held = { for: player, at: Date.now(), error: '', view: {
        songs: s.songs.filter((x: any) => Number.isSafeInteger(x?.id)).map((x: any) => ({ id: x.id, title: String(x.title ?? '') })),
        images: i.images.filter((x: unknown) => Number.isSafeInteger(x)), more: !!s.more || !!i.more } };
    } catch {
      held = { for: player, at: Date.now(), view: null, error: 'Could not read what this player holds right now. Try again shortly.' };
    } finally { reading = false; deps.changed(); }
  }

  async function give(c: MoveCopy, to: string) {
    if (giving) return;
    giving = c.id; note = ''; deps.changed();
    try {
      const signed = await deps.signGive(c.id, to, { title: c.title, copy: c.copy });
      const r = await deps.json('/radio/release/give', post(signed));
      deps.gave(r?.albums, r?.archived);
      note = `Given ✓ ${c.title} No. ${c.copy} is now in that player.`;
    } catch (e) {
      const m = (e as Error)?.message || '';
      note = /cancel/i.test(m) ? '' : m || 'It was not given. Try again.';
    } finally { giving = ''; deps.changed(); }
  }

  /** The fold's body for this player, or null when there is nothing to show (locked, or another wallet open). */
  function body(open: boolean): HTMLElement[] | null {
    const p = deps.player();
    if (!p.address) return null;
    const player = p.address;
    const out: HTMLElement[] = [];
    out.push(el('p', 'For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.', 'ppp-mute'));
    if (!p.unlocked) { out.push(el('p', 'Unlock your player first.', 'ppp-warn')); return out; }

    // Where to: the full address, always shown in full once chosen.
    const to = target(player);
    if (!input) {
      input = el('input') as HTMLInputElement;
      input.type = 'text'; input.placeholder = 'SP… address of your other player'; input.autocomplete = 'off'; input.spellcheck = false;
      input.setAttribute('aria-label', 'Address of the player to move to');
      input.oninput = () => { draft = input!.value; };
    }
    if (!to) {
      input.value = draft;
      const use = button('Move to this player', () => {
        const v = draft.trim();
        if (!isSp(v)) { note = 'Enter a Stacks address starting SP (a .btc name will not work here).'; deps.changed(); return; }
        if (v === player) { note = 'That is this player itself. Enter the other player’s address.'; deps.changed(); return; }
        deps.store.set(toKey(player), v); draft = ''; note = ''; deps.changed();
      }, 'tiny');
      const row = el('div', '', 'ppp-pick'); row.append(input, ' ', use);
      out.push(row);
      if (note) out.push(el('p', note, 'ppp-warn'));
      return out;
    }
    const where = el('p', 'Moving to ', ''); where.append(el('code', to, 'ppp-addr-full'), ' ', button('Change', () => { deps.store.set(toKey(player), null); deps.changed(); }, 'tiny'));
    out.push(where);
    if (!open) return out;

    const busy = deps.busy() || !!giving;
    // 1. Copies of editions.
    const copies = deps.copies();
    out.push(el('p', '1 · Your copies of editions', 'ppp-cyan'));
    if (!copies.length) out.push(el('p', 'This player has no copies of editions.', 'ppp-mute'));
    for (const c of copies) {
      const row = el('p', `${c.title} · No. ${c.copy} `, '');
      if (c.plays) row.append(el('span', 'stays: its plays are in an album wallet of this player', 'ppp-mute'));
      else { const b = button(giving === c.id ? 'Confirm in the box below…' : 'Give to that player', () => void give(c, to), 'tiny'); b.disabled = busy; row.append(b); }
      out.push(row);
    }

    // 2. Songs, covers and the record: on chain, one at a time.
    out.push(el('p', '2 · Songs, covers and your record', 'ppp-cyan'));
    if (held?.for !== player || (held.error && Date.now() - held.at > 30_000)) { if (!reading) void read(player); }
    const sent = deps.sent();
    const record = deps.record();
    const item = (id: number, label: string) => {
      const row = el('p', `#${id} · ${label} `, '');
      const s = sent[String(id)];
      if (s) { row.append(el('span', s.to === to ? 'on its way ✓ ' : `sent to ${s.to} `, 'ppp-ok')); const a = el('a', 'tx') as HTMLAnchorElement; a.href = deps.explorer(s.txid); a.target = '_blank'; a.rel = 'noopener'; row.append(a); }
      else { const b = button('Send', () => void deps.sendInscription(id, to), 'tiny'); b.disabled = busy; row.append(b); }
      return row;
    };
    if (!held || held.for !== player || reading) out.push(el('p', 'Checking what this player holds…', 'ppp-mute'));
    else if (!held.view) out.push(el('p', held.error, 'ppp-warn'), button('Try again', () => void read(player), 'tiny'));
    else {
      const v = held.view;
      if (v.songs.length) out.push(el('p', 'Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.', 'ppp-warn'));
      for (const s of v.songs) out.push(item(s.id, `${s.title || 'Song'} (song)`));
      for (const i of v.images) if (i !== record) out.push(item(i, 'image'));
      if (v.more) out.push(el('p', 'This player holds more than fits here. Send these, then look again.', 'ppp-mute'));
    }
    if (record !== null) out.push(item(record, 'your Music Hero record'));
    if (held?.view && !held.view.songs.length && !held.view.images.length && record === null) out.push(el('p', 'Nothing to send: this player holds no songs, covers or record.', 'ppp-mute'));
    out.push(el('p', 'One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.', 'ppp-mute'));

    // 3. The STX, last.
    out.push(el('p', '3 · Last, the STX', 'ppp-cyan'));
    const linked = deps.linked();
    if (linked) out.push(el('p', `This player is linked to ${linked}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, 'ppp-mute'));
    else if (deps.returnTo() === to) out.push(el('p', 'Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.', 'ppp-ok'));
    else {
      out.push(el('p', 'Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.', 'ppp-mute'));
      const b = button('Send returns to that player', () => deps.setReturnTo(to), 'tiny'); b.disabled = busy; out.push(b);
    }
    out.push(el('p', 'What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.', 'ppp-mute'));
    if (note) out.push(el('p', note, /✓/.test(note) ? 'ppp-ok' : 'ppp-warn'));
    return out;
  }

  return { body };
}
