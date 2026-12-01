/**
 * "Your wallets" (claude/listener-umbrella-plan.md, stage 1): other Stacks wallets joined under this player, so their
 * names and songs sit under one holder.
 *
 *  - Adding a wallet takes two signatures: the wallet itself (Xverse or Leather, switched to that wallet) and this player
 *    (the wallet box). Before that, a warning says plainly what joining means, and it has to be ticked.
 *  - The main name: the linked wallet until another is chosen (both sign again), at most once a week, and only for a
 *    wallet that joined at least 7 days ago. The server enforces it; this only says when.
 *  - Either side can take a wallet out: here from the player (the box), or below from the wallet itself (for a wallet
 *    under someone else's player). It is the only veto, and nothing made before is undone.
 *  - Hide or show a wallet on the public list (it still counts as the player's).
 *  - Songs across the wallets: what each holds, read one wallet at a time. A read that fails says "unavailable" for that
 *    wallet, never "no songs".
 * Nothing here moves anything: every change is a signature, shown in full in the box first.
 */
import { isMainnetStandardAddress as isSp } from '../lib/listening-wallet/link';
import {
  asListenerView, LISTENER_COOLING_MS, LISTENER_MAX_WALLETS, listenerData, listenerSigner,
  type ListenerAction, type ListenerStatement, type ListenerView
} from '../lib/listening-wallet/listener';
import type { SignListenerParams, SignListenerResult } from '../lib/listening-wallet/messages';

export interface UmbrellaDeps {
  json(url: string, init?: RequestInit): Promise<any>;
  /** The player (the passkey's own wallet), whether it is unlocked, and whether its box can sign for wallets. */
  player(): { root?: string; unlocked: boolean; canSign: boolean };
  /** The Stacks wallet connected on this page, if any (offered as the first one to add). */
  connected(): string | undefined;
  /** Xverse or Leather is in this browser. */
  hasStacksWallet(): boolean;
  /** The wallet's own signature (Xverse/Leather popup) over a statement. */
  signWallet(wallet: string, data: ReturnType<typeof listenerData>): Promise<string>;
  /** The player's side, in the box. */
  signListener(action: SignListenerParams['action'], wallet: string, name?: string, issued?: number): Promise<SignListenerResult>;
  readOwn(): Promise<SignListenerResult>;
  /** A wallet's .btc name, when known; and how to show any wallet (name, else a short address). */
  nameOf(address: string): string | undefined;
  who(address: string): string;
  busy(): boolean;
  changed(): void;
  now(): number;
}

type Song = { id: number; title: string; artist: string };
type Held = { songs: Song[] | null; more: boolean; at: number };
const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const button = (label: string, run: () => void, cls = 'tiny') => { const b = el('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.onclick = run; return b; };
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const date = (ms: number) => new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const cancelled = (m: string) => /cancel|reject|denied|closed/i.test(m);

export function createUmbrella(deps: UmbrellaDeps) {
  let view: ListenerView | null = null, viewFor = '', viewError = '', reading = false, readAt = 0;
  const held = new Map<string, Held>();
  let shelfReading = false;
  let understood = false;
  let working = '', note = '', noteOk = false;
  let addDraft = '', outDraft = '';
  let addInput: HTMLInputElement | null = null, outInput: HTMLInputElement | null = null;

  const say = (text: string, ok = false) => { note = text; noteOk = ok; deps.changed(); };

  async function load(root: string, force = false) {
    if (reading || (!force && viewFor === root && Date.now() - readAt < 60_000 && !viewError)) return;
    reading = true; deps.changed();
    try {
      let raw: any;
      // The player's own read shows its hidden wallets too; without the box (or an old one), the public list.
      if (deps.player().canSign) { const r = await deps.readOwn(); raw = (await deps.json('/radio/listener', post({ request: r.request, listenerSignature: r.signature }))).view; }
      else raw = (await deps.json('/radio/listener?listener=' + encodeURIComponent(root))).view;
      const v = asListenerView(raw);
      if (!v || v.listener !== root) throw new Error('unreadable');
      view = v; viewFor = root; viewError = '';
    } catch {
      viewFor = root; viewError = 'Could not read the wallets under this player right now.';
    } finally { readAt = Date.now(); reading = false; deps.changed(); }
  }

  const wallets = (root: string) => [root, ...(view?.linked ? [view.linked] : []), ...(view?.members.map((m) => m.wallet) ?? [])];
  async function readShelf(root: string) {
    if (shelfReading) return;
    shelfReading = true; deps.changed();
    try {
      await Promise.all(wallets(root).map(async (w) => {
        const h = held.get(w);
        if (h?.songs && Date.now() - h.at < 120_000) return;
        try {
          const r = await deps.json('/radio/release/songs?wallet=' + encodeURIComponent(w));
          if (!Array.isArray(r?.songs)) throw new Error('unreadable');
          held.set(w, { at: Date.now(), more: !!r.more, songs: r.songs.filter((s: any) => Number.isSafeInteger(s?.id)).map((s: any) => ({ id: s.id, title: String(s.title ?? ''), artist: String(s.artist ?? '') })) });
        } catch { held.set(w, { at: Date.now(), more: false, songs: null }); }
      }));
    } finally { shelfReading = false; deps.changed(); }
  }

  /** Apply a statement and take the server's new view. */
  async function submit(body: { request: unknown; walletSignature?: string; listenerSignature?: string }, done: string) {
    const r = await deps.json('/radio/listener', post(body));
    const v = asListenerView(r?.view);
    if (v && v.listener === viewFor) view = v;
    else if (viewFor) await load(viewFor, true);
    say(done, true);
  }

  /** Join or the main name: the wallet signs first (it must be that wallet), then the box signs the very same statement. */
  async function both(action: 'join' | 'primary', wallet: string, done: string) {
    const root = deps.player().root;
    if (!root || working) return;
    working = action + wallet; say('');
    try {
      const statement: ListenerStatement = { action, listener: root, wallet, issued: deps.now() };
      say(`Step 1 of 2: sign in Xverse or Leather as ${deps.who(wallet)}. Switch to that wallet there first.`, true);
      const walletSignature = await deps.signWallet(wallet, listenerData(statement));
      const signer = listenerSigner(statement, walletSignature);
      if (signer !== wallet) throw new Error(signer ? `Your wallet signed as ${signer}, not ${wallet}. Switch to that wallet in Xverse or Leather, then try again.` : 'The wallet did not sign. Nothing changed.');
      say('Step 2 of 2: confirm in the listening wallet box below.', true);
      const r = await deps.signListener(action, wallet, deps.nameOf(wallet), statement.issued);
      if (r.request.issued !== statement.issued || r.request.wallet !== wallet || r.request.listener !== root) throw new Error('The box signed something different. Nothing changed: try again.');
      await submit({ request: r.request, walletSignature, listenerSignature: r.signature }, done);
      if (action === 'join') { addDraft = ''; understood = false; if (addInput) addInput.value = ''; void readShelf(root); }
    } catch (e) {
      const m = (e as Error)?.message || '';
      say(cancelled(m) ? 'Stopped. Nothing changed.' : m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  /** Take out, hide or show: the player alone (the box). */
  async function byPlayer(action: Exclude<ListenerAction, 'join' | 'primary' | 'read'>, wallet: string, done: string) {
    if (working) return;
    working = action + wallet; say('');
    try {
      const r = await deps.signListener(action, wallet, deps.nameOf(wallet));
      await submit({ request: r.request, listenerSignature: r.signature }, done);
      if (action === 'leave') held.delete(wallet);
    } catch (e) {
      const m = (e as Error)?.message || '';
      say(cancelled(m) ? 'Stopped. Nothing changed.' : m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  /** A wallet stepping out of whichever player it is under, signed by the wallet alone. */
  async function walletLeaves(wallet: string) {
    if (working) return;
    working = 'out' + wallet; say('');
    try {
      const statement: ListenerStatement = { action: 'leave', listener: '', wallet, issued: deps.now() };
      say(`Sign in Xverse or Leather as ${deps.who(wallet)}. Switch to that wallet there first.`, true);
      const walletSignature = await deps.signWallet(wallet, listenerData(statement));
      const signer = listenerSigner(statement, walletSignature);
      if (signer !== wallet) throw new Error(signer ? `Your wallet signed as ${signer}, not ${wallet}. Switch to that wallet, then try again.` : 'The wallet did not sign. Nothing changed.');
      const r = await deps.json('/radio/listener', post({ request: statement, walletSignature }));
      outDraft = ''; if (outInput) outInput.value = '';
      if (r?.view?.listener && r.view.listener === viewFor) { const v = asListenerView(r.view); if (v) view = { ...v, own: view?.own ?? false }; await load(viewFor, true); }
      say(`Taken out ✓ ${deps.who(wallet)} is no longer under that player.`, true);
    } catch (e) {
      const m = (e as Error)?.message || '';
      say(cancelled(m) ? 'Stopped. Nothing changed.' : m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  function input(placeholder: string, label: string, value: string, set: (v: string) => void) {
    const i = el('input') as HTMLInputElement;
    i.type = 'text'; i.placeholder = placeholder; i.autocomplete = 'off'; i.spellcheck = false;
    i.setAttribute('aria-label', label); i.value = value;
    i.oninput = () => set(i.value);
    return i;
  }

  /** The fold's body for this player, or null when there is no player open. */
  function body(open: boolean): HTMLElement[] | null {
    const p = deps.player();
    if (!p.root) return null;
    const root = p.root;
    const out: HTMLElement[] = [el('p', 'Bring your other Stacks wallets under this player: their names and songs in one place, as one holder. Either side can take a wallet out again.', 'ppp-mute')];
    if (!p.unlocked) { out.push(el('p', 'Unlock your player first.', 'ppp-warn')); return out; }
    if (!p.canSign) { out.push(el('p', 'The listening wallet box needs an update before wallets can be joined. Try again shortly.', 'ppp-warn')); return out; }
    if (!open) return out;
    if (viewFor !== root || (!reading && viewError && Date.now() - readAt > 30_000)) void load(root);
    if (reading && !view) { out.push(el('p', 'Checking the wallets under this player…', 'ppp-mute')); return out; }
    if (viewError || !view || view.listener !== root) { out.push(el('p', viewError || 'Checking…', 'ppp-warn'), button('Try again', () => void load(root, true))); return out; }
    const v = view, busy = deps.busy() || !!working, now = deps.now();

    // The main name.
    out.push(el('p', 'Main name', 'ppp-cyan'));
    if (v.primary) {
      const line = el('p', '');
      line.append(el('strong', deps.who(v.primary.wallet)), v.primary.source === 'linked' ? ' (your linked wallet)' : '');
      out.push(line);
    } else out.push(el('p', 'None yet: the player shows under its own address. Choose a wallet below once it has been under the player for 7 days.', 'ppp-mute'));
    if (v.previous) out.push(el('p', `Previously ${deps.who(v.previous.wallet)}, shown until ${date(v.previous.until)}.`, 'ppp-mute'));
    if (v.nextPrimaryAt) out.push(el('p', `The main name can change again from ${date(v.nextPrimaryAt)} (once a week).`, 'ppp-mute'));

    // The wallets.
    out.push(el('p', `Wallets under this player (${v.members.length} of ${LISTENER_MAX_WALLETS})`, 'ppp-cyan'));
    const isMain = (w: string) => v.primary?.wallet === w;
    const mainButton = (w: string, since: number | null) => {
      if (isMain(w)) return el('span', 'main name ✓', 'ppp-ok');
      const from = Math.max(since !== null ? since + LISTENER_COOLING_MS : 0, v.nextPrimaryAt ?? 0);
      if (from > now) return el('span', `can be the main name from ${date(from)}`, 'ppp-mute');
      const b = button(working === 'primary' + w ? 'Confirm…' : 'Make main name', () => void both('primary', w, `Main name set ✓ Your player now shows as ${deps.who(w)}.`));
      b.disabled = busy; return b;
    };
    if (v.linked) {
      const row = el('p', '');
      row.append(el('strong', deps.who(v.linked)), ' · linked to this player ', mainButton(v.linked, null));
      out.push(row);
    }
    for (const m of v.members) {
      const row = el('p', '');
      row.append(el('strong', deps.who(m.wallet)), m.hidden ? ' · hidden ' : ' ', mainButton(m.wallet, m.joinedAt), ' ');
      const vis = button(m.hidden ? 'Show' : 'Hide', () => void byPlayer(m.hidden ? 'show' : 'hide', m.wallet, m.hidden ? 'Shown ✓ It is listed with your player again.' : 'Hidden ✓ It is off the public list, and still yours here.'));
      vis.disabled = busy || (!m.hidden && isMain(m.wallet));
      const leave = button(working === 'leave' + m.wallet ? 'Confirm…' : 'Take out', () => void byPlayer('leave', m.wallet, `Taken out ✓ ${deps.who(m.wallet)} is no longer under this player. Anything made before stays.`));
      leave.disabled = busy;
      row.append(vis, ' ', leave);
      const full = el('code', m.wallet, 'ppp-addr-full');
      out.push(row, full);
    }
    if (!v.members.length) out.push(el('p', 'No other wallets yet.', 'ppp-mute'));

    // Adding one: the warning first, ticked.
    if (v.members.length < LISTENER_MAX_WALLETS) {
      out.push(el('p', 'Add a wallet', 'ppp-cyan'));
      const warn = el('div', '', 'ppp-umbrella-warn');
      warn.append(
        el('p', '⚠ Joining wallets ties them together in public', 'ppp-warn'),
        el('p', 'Anyone can see that a joined wallet and this player belong to the same holder. You can hide a wallet from the list later, but this player can still use its songs.', ''),
        el('p', 'This player can sign compilations of the songs a joined wallet holds. Either side can take the wallet out at any time: nothing made before is undone, and its songs stop counting for anything new.', ''),
        el('p', 'Only join a wallet of yours, or of someone you make music with.', '')
      );
      const tick = el('label', '', 'ppp-umbrella-ack');
      const box = el('input') as HTMLInputElement; box.type = 'checkbox'; box.checked = understood;
      box.onchange = () => { understood = box.checked; deps.changed(); };
      tick.append(box, ' I understand');
      warn.append(tick);
      out.push(warn);
      if (!deps.hasStacksWallet()) out.push(el('p', 'Adding a wallet needs Xverse or Leather in this browser, switched to the wallet you add.', 'ppp-mute'));
      const suggestion = deps.connected();
      const taken = new Set(wallets(root));
      if (!addDraft && suggestion && !taken.has(suggestion)) addDraft = suggestion;
      if (!addInput) addInput = input('SP… address of the wallet to add', 'Address of the wallet to add', addDraft, (x) => { addDraft = x; });
      else if (document.activeElement !== addInput) addInput.value = addDraft;
      const add = button(working.startsWith('join') ? 'Signing…' : 'Add this wallet', () => {
        const w = addDraft.trim();
        if (!isSp(w)) { say('Enter a Stacks address starting SP (a .btc name will not work here).'); return; }
        if (taken.has(w)) { say(w === root ? 'That is this player itself.' : 'That wallet is under this player already.'); return; }
        void both('join', w, `Added ✓ ${deps.who(w)} is now under this player.`);
      });
      add.disabled = busy || !understood;
      const row = el('div', '', 'ppp-pick'); row.append(addInput, ' ', add);
      out.push(row, el('p', 'You sign twice: first in Xverse or Leather as that wallet (switch to it there), then in the box below. A player with 24 backup words can join too: open its words in Xverse or Leather.', 'ppp-mute'));
    }

    if (note) out.push(el('p', note, noteOk ? 'ppp-ok' : 'ppp-warn'));

    // Songs across the wallets.
    out.push(el('p', 'Songs across your wallets', 'ppp-cyan'));
    const list = wallets(root);
    if (list.some((w) => !held.has(w)) && !shelfReading) void readShelf(root);
    let total = 0, unknown = 0;
    for (const w of list) {
      const h = held.get(w);
      const label = w === root ? 'this player' : deps.who(w);
      if (!h) { out.push(el('p', `${label}: checking…`, 'ppp-mute')); continue; }
      if (!h.songs) { unknown++; out.push(el('p', `${label}: unavailable right now`, 'ppp-warn')); continue; }
      total += h.songs.length;
      const head = el('p', ''); head.append(el('strong', label), ` · ${h.songs.length}${h.more ? '+' : ''} song${h.songs.length === 1 ? '' : 's'}`);
      out.push(head);
      if (h.songs.length) {
        const ul = el('ul', '', 'ppp-umbrella-songs');
        for (const s of h.songs.slice(0, 40)) ul.append(el('li', `#${s.id} · ${s.title || 'Song'}${s.artist ? ` · ${s.artist}` : ''}`));
        if (h.songs.length > 40) ul.append(el('li', `and ${h.songs.length - 40} more`, 'ppp-mute'));
        out.push(ul);
      }
    }
    if (held.size) out.push(el('p', unknown ? `${total} songs so far; ${unknown} wallet${unknown === 1 ? '' : 's'} could not be read.` : `${total} songs in all, under one holder.`, 'ppp-mute'));
    const again = button('Look again', () => { held.clear(); void readShelf(root); }); again.disabled = shelfReading;
    out.push(again);

    // A wallet of the listener's under someone else's player: it can step out by itself.
    out.push(el('p', 'Take a wallet out of another player', 'ppp-cyan'),
      el('p', 'Is one of your wallets under someone else’s player? The wallet itself can step out: sign in Xverse or Leather as that wallet.', 'ppp-mute'));
    if (!outInput) outInput = input('SP… address of your wallet', 'Address of your wallet to take out', outDraft, (x) => { outDraft = x; });
    else if (document.activeElement !== outInput) outInput.value = outDraft;
    const take = button(working.startsWith('out') ? 'Signing…' : 'Take it out', () => {
      const w = outDraft.trim();
      if (!isSp(w)) { say('Enter a Stacks address starting SP.'); return; }
      void walletLeaves(w);
    });
    take.disabled = busy;
    const row = el('div', '', 'ppp-pick'); row.append(outInput, ' ', take);
    out.push(row);
    return out;
  }

  return { body, refresh: () => { viewFor = ''; held.clear(); deps.changed(); } };
}
