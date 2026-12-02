/**
 * "Your wallets" (claude/listener-umbrella-plan.md): other Stacks wallets joined under this player, so their names and
 * songs sit under one holder.
 *
 * The section is short: the main name, the wallets, one "Add a wallet" button, and two folds (songs across the
 * wallets; taking a wallet out of someone else's player). Adding is a guided walk, one step at a time:
 *   1. What joining means (the warning), "I understand, continue".
 *   2. Which wallet: switch accounts in Xverse or Leather (not this page's Switch button), then its SP address or
 *      .btc name. A name is looked up and shown with its full address before going on.
 *   3. Sign in Xverse or Leather. A signature from another account is caught here, before the box is asked, and the
 *      walk offers to add that account instead.
 *   4. Confirm in the player's box. The page brings the box into view and lights it up (page.ts does this for every
 *      request that waits for a tap in the box).
 *   5. Done: the wallet, its songs, when it can be the main name, and "Add another" (switch accounts first).
 * The main name, hiding and taking out work from the list. The server enforces every rule; this only explains them.
 * A read that fails says "unavailable", never "no songs". Nothing here moves anything: every change is a signature.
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
  /** Xverse or Leather is in this browser. */
  hasStacksWallet(): boolean;
  /** The wallet's own signature (Xverse/Leather popup) over a statement. */
  signWallet(wallet: string, data: ReturnType<typeof listenerData>): Promise<string>;
  /** The player's side, in the box. */
  signListener(action: SignListenerParams['action'], wallet: string, name?: string, issued?: number): Promise<SignListenerResult>;
  readOwn(): Promise<SignListenerResult>;
  /** A .btc name's address (null when it has none, or it cannot be looked up). */
  resolveName(name: string): Promise<string | null>;
  /** A wallet's .btc name, when known; and how to show any wallet (name, else a short address). */
  nameOf(address: string): string | undefined;
  who(address: string): string;
  /** Bring the player's box into view (it lives higher up under You). */
  showBox(): void;
  busy(): boolean;
  changed(): void;
  now(): number;
}

type Song = { id: number; title: string; artist: string };
type Held = { songs: Song[] | null; more: boolean; at: number };
type Step = 'about' | 'choose' | 'sign' | 'confirm' | 'done';
const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const button = (label: string, run: () => void, cls = 'tiny') => { const b = el('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.onclick = run; return b; };
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const date = (ms: number) => new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const cancelled = (m: string) => /cancel|reject|denied|closed|not now/i.test(m);
const NAME = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;

export function createUmbrella(deps: UmbrellaDeps) {
  let view: ListenerView | null = null, viewFor = '', viewError = '', reading = false, readAt = 0;
  const held = new Map<string, Held>();
  let shelfReading = false;
  // The guided walk for adding a wallet. `step` null: the section's normal view.
  let step: Step | null = null, another = false;
  // Where to go back to once the wallet is in, when the walk was started from somewhere else (Release music).
  let returnTo: { label: string; go: () => void } | null = null;
  let target = '', targetName = '', draft = '', looking = false;
  let walkNote = '', wrongSigner = '';
  let added: string | null = null;
  // The list's own actions (main name, hide, show, take out) and their outcome.
  let working = '', note = '', noteOk = false;
  let outDraft = '';
  let addInput: HTMLInputElement | null = null, outInput: HTMLInputElement | null = null;
  let songsOpen = false, otherOpen = false;

  const say = (text: string, ok = false) => { note = text; noteOk = ok; deps.changed(); };
  const walkSay = (text: string) => { walkNote = text; deps.changed(); };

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
  async function submit(body: { request: unknown; walletSignature?: string; listenerSignature?: string }) {
    const r = await deps.json('/radio/listener', post(body));
    const v = asListenerView(r?.view);
    if (v && v.listener === viewFor) view = v;
    else if (viewFor) await load(viewFor, true);
  }

  /** The wallet signs (it must be that wallet); returns its signature, or null when it signed as another account. */
  async function walletSigns(statement: ListenerStatement): Promise<string | null> {
    const signature = await deps.signWallet(statement.wallet, listenerData(statement));
    const signer = listenerSigner(statement, signature);
    if (signer === statement.wallet) return signature;
    if (!signer) throw new Error('The wallet did not sign. Nothing changed.');
    wrongSigner = signer;
    return null;
  }

  // ---------------------------------------------------------------- the guided walk
  const startWalk = (again = false) => {
    step = again ? 'choose' : 'about'; another = again;
    target = ''; targetName = ''; draft = ''; walkNote = ''; wrongSigner = ''; added = null;
    if (addInput) addInput.value = '';
    note = ''; deps.changed();
  };
  const endWalk = () => { step = null; walkNote = ''; wrongSigner = ''; returnTo = null; deps.changed(); };

  async function choose(root: string) {
    const typed = draft.trim();
    walkNote = '';
    let address = typed, name = '';
    if (NAME.test(typed)) {
      looking = true; deps.changed();
      try { address = (await deps.resolveName(typed.toLowerCase())) ?? ''; } catch { address = ''; } finally { looking = false; }
      if (!address) { walkSay(`Could not find a wallet for ${typed}. Check the name, or paste its SP address instead.`); return; }
      name = typed.toLowerCase();
    }
    if (!isSp(address)) { walkSay('Enter the wallet’s SP address, or its .btc name.'); return; }
    if (address === root) { walkSay('That is this player itself. Enter another wallet.'); return; }
    if (wallets(root).includes(address)) { walkSay(`${deps.who(address)} is under this player already.`); return; }
    target = address; targetName = name || deps.nameOf(address) || '';
    step = 'sign'; walkNote = ''; wrongSigner = ''; deps.changed();
  }

  async function signAndConfirm(root: string) {
    if (working) return;
    working = 'join'; walkNote = ''; wrongSigner = ''; deps.changed();
    try {
      const statement: ListenerStatement = { action: 'join', listener: root, wallet: target, issued: deps.now() };
      const walletSignature = await walletSigns(statement);
      if (!walletSignature) return; // wrongSigner explains, with a way on
      step = 'confirm'; deps.changed();
      const r = await deps.signListener('join', target, targetName || deps.nameOf(target), statement.issued);
      if (r.request.issued !== statement.issued || r.request.wallet !== target || r.request.listener !== root) throw new Error('The box signed something different. Nothing changed: try again.');
      await submit({ request: r.request, walletSignature, listenerSignature: r.signature });
      added = target; step = 'done'; held.delete(target); void readShelf(root);
    } catch (e) {
      const m = (e as Error)?.message || '';
      step = 'sign';
      walkNote = cancelled(m) ? 'Stopped. Nothing changed. Sign again when you are ready.' : (m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  function walk(root: string, v: ListenerView): HTMLElement {
    const box = el('div', '', 'ppp-walk');
    const n = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[step!];
    box.append(el('p', step === 'done' ? 'Added ✓' : `Add a wallet · step ${n} of 4`, 'ppp-walk-step'));
    const busy = deps.busy() || !!working;
    const cancel = () => button(step === 'done' ? 'Finished' : 'Cancel', endWalk, 'tiny');

    if (step === 'about') {
      box.append(
        el('p', 'What joining means', 'ppp-walk-title'),
        el('p', '⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.', 'ppp-warn'),
        el('p', 'This player can sign compilations of the songs a joined wallet holds.'),
        el('p', 'Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new.'),
        el('p', 'Only add a wallet of yours, or of someone you make music with.', 'ppp-mute')
      );
      const row = el('div', '', 'ppp-walk-actions');
      row.append(button('I understand, continue', () => { step = 'choose'; deps.changed(); }, 'primary'), ' ', cancel());
      box.append(row);
      return box;
    }

    if (step === 'choose') {
      box.append(el('p', another ? 'Which wallet next?' : 'Which wallet?', 'ppp-walk-title'));
      const how = el('ol', '', 'ppp-walk-list');
      how.append(
        el('li', 'Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else.'),
        el('li', 'Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.')
      );
      box.append(how);
      if (!deps.hasStacksWallet()) box.append(el('p', 'This browser has no Xverse or Leather. Open the radio in the browser where you use them.', 'ppp-warn'));
      if (!addInput) {
        addInput = el('input') as HTMLInputElement;
        addInput.type = 'text'; addInput.placeholder = 'name.btc or SP… address'; addInput.autocomplete = 'off'; addInput.spellcheck = false;
        addInput.setAttribute('aria-label', 'The .btc name or address of the wallet to add');
        addInput.oninput = () => { draft = addInput!.value; };
        addInput.onkeydown = (e) => { if (e.key === 'Enter') void choose(root); };
      }
      if (document.activeElement !== addInput) addInput.value = draft;
      const next = button(looking ? 'Looking up…' : 'Next', () => void choose(root), 'primary');
      next.disabled = looking;
      const row = el('div', '', 'ppp-pick'); row.append(addInput, ' ', next);
      box.append(row);
      if (walkNote) box.append(el('p', walkNote, 'ppp-warn'));
      const back = el('div', '', 'ppp-walk-actions'); back.append(cancel());
      box.append(back);
      return box;
    }

    const label = `${targetName ? targetName + ' · ' : ''}${target}`;
    if (step === 'sign') {
      box.append(el('p', 'Sign in Xverse or Leather', 'ppp-walk-title'), el('p', 'Adding:'), el('code', label, 'ppp-addr-full'));
      if (wrongSigner) {
        box.append(el('p', `Xverse or Leather signed as ${deps.who(wrongSigner)} (${wrongSigner}), not the wallet above: it was still on that account. Nothing changed.`, 'ppp-warn'));
        const row = el('div', '', 'ppp-walk-actions');
        const instead = button(`Add ${deps.who(wrongSigner)} instead`, () => {
          if (wrongSigner === root || wallets(root).includes(wrongSigner)) { walkSay(`${deps.who(wrongSigner)} is ${wrongSigner === root ? 'this player itself' : 'under this player already'}. Switch the extension to the wallet above, then sign again.`); return; }
          target = wrongSigner; targetName = deps.nameOf(wrongSigner) || ''; wrongSigner = ''; walkNote = ''; deps.changed();
        }, 'tiny');
        row.append(button('I switched: sign again', () => void signAndConfirm(root), 'primary'), ' ', instead, ' ', cancel());
        box.append(row);
        if (walkNote) box.append(el('p', walkNote, 'ppp-warn'));
        return box;
      }
      box.append(el('p', 'Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.', 'ppp-mute'));
      const row = el('div', '', 'ppp-walk-actions');
      const sign = button(working ? 'Waiting for Xverse or Leather…' : 'Sign', () => void signAndConfirm(root), 'primary');
      sign.disabled = busy;
      const change = button('Change wallet', () => { step = 'choose'; walkNote = ''; deps.changed(); }, 'tiny');
      change.disabled = !!working;
      row.append(sign, ' ', change, ' ', cancel());
      box.append(row);
      if (working) box.append(el('p', 'Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.', 'ppp-mute'));
      if (walkNote) box.append(el('p', walkNote, 'ppp-warn'));
      return box;
    }

    if (step === 'confirm') {
      box.append(
        el('p', 'Now confirm in your player', 'ppp-walk-title'),
        el('p', 'Xverse or Leather signed ✓', 'ppp-ok'),
        el('p', 'Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.')
      );
      const row = el('div', '', 'ppp-walk-actions');
      row.append(button('Show me the box', () => deps.showBox(), 'primary'));
      box.append(row);
      return box;
    }

    // done
    const w = added!;
    const member = v.members.find((m) => m.wallet === w);
    const h = held.get(w);
    box.append(el('p', `${deps.who(w)} is under your player`, 'ppp-walk-title'));
    box.append(el('p', !h ? 'Checking its songs…' : !h.songs ? 'Its songs could not be read right now: they show below once they can.' : `${h.songs.length}${h.more ? '+' : ''} song${h.songs.length === 1 ? '' : 's'} now count as this player’s.`, h?.songs ? 'ppp-ok' : 'ppp-mute'));
    if (member) box.append(el('p', `It can be your main name from ${date(Math.max(member.joinedAt + LISTENER_COOLING_MS, v.nextPrimaryAt ?? 0))}.`, 'ppp-mute'));
    const row = el('div', '', 'ppp-walk-actions');
    const back = returnTo;
    if (back) row.append(button(back.label, () => { endWalk(); back.go(); }, 'primary'), ' ');
    if (v.members.length < LISTENER_MAX_WALLETS) row.append(button('Add another wallet', () => { const keep = returnTo; startWalk(true); returnTo = keep; }, back ? undefined : 'primary'), ' ');
    row.append(cancel());
    box.append(row);
    if (v.members.length < LISTENER_MAX_WALLETS) box.append(el('p', 'For another wallet, switch Xverse or Leather to it first.', 'ppp-mute'));
    return box;
  }

  // ---------------------------------------------------------------- the list's own actions
  async function makeMain(root: string, wallet: string) {
    if (working) return;
    working = 'primary' + wallet; wrongSigner = '';
    say(`Step 1 of 2: sign in Xverse or Leather as ${deps.who(wallet)}. Switch to that wallet in the extension first.`, true);
    try {
      const statement: ListenerStatement = { action: 'primary', listener: root, wallet, issued: deps.now() };
      const walletSignature = await walletSigns(statement);
      if (!walletSignature) { say(`Xverse or Leather signed as ${deps.who(wrongSigner)}, not ${deps.who(wallet)}. Switch to ${deps.who(wallet)} in the extension, then tap Make main name again.`); return; }
      say('Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).', true);
      const r = await deps.signListener('primary', wallet, deps.nameOf(wallet), statement.issued);
      await submit({ request: r.request, walletSignature, listenerSignature: r.signature });
      say(`Main name set ✓ Your player now shows as ${deps.who(wallet)}.`, true);
    } catch (e) {
      const m = (e as Error)?.message || '';
      say(cancelled(m) ? 'Stopped. Nothing changed.' : m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  /** Take out, hide or show: the player alone (the box). */
  async function byPlayer(action: Exclude<ListenerAction, 'join' | 'primary' | 'read'>, wallet: string, done: string) {
    if (working) return;
    working = action + wallet;
    say('Tap to confirm in your player’s box (lit up above).', true);
    try {
      const r = await deps.signListener(action, wallet, deps.nameOf(wallet));
      await submit({ request: r.request, listenerSignature: r.signature });
      if (action === 'leave') held.delete(wallet);
      say(done, true);
    } catch (e) {
      const m = (e as Error)?.message || '';
      say(cancelled(m) ? 'Stopped. Nothing changed.' : m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  /** A wallet stepping out of whichever player it is under, signed by the wallet alone. */
  async function walletLeaves(wallet: string) {
    if (working) return;
    working = 'out' + wallet; wrongSigner = '';
    say(`Sign in Xverse or Leather as ${deps.who(wallet)}. Switch to that wallet in the extension first.`, true);
    try {
      const statement: ListenerStatement = { action: 'leave', listener: '', wallet, issued: deps.now() };
      const walletSignature = await walletSigns(statement);
      if (!walletSignature) { say(`Xverse or Leather signed as ${deps.who(wrongSigner)}, not ${deps.who(wallet)}. Switch to it in the extension, then try again.`); return; }
      const r = await deps.json('/radio/listener', post({ request: statement, walletSignature }));
      outDraft = ''; if (outInput) outInput.value = '';
      if (r?.view?.listener && r.view.listener === viewFor) await load(viewFor, true);
      say(`Taken out ✓ ${deps.who(wallet)} is no longer under that player.`, true);
    } catch (e) {
      const m = (e as Error)?.message || '';
      say(cancelled(m) ? 'Stopped. Nothing changed.' : m || 'Nothing changed. Try again.');
    } finally { working = ''; deps.changed(); }
  }

  /** "jim.btc + 2 wallets": the section's summary line, once read. */
  function summary(): string {
    const root = deps.player().root;
    if (!view || view.listener !== root) return '';
    const n = view.members.length;
    const main = view.primary ? deps.who(view.primary.wallet) : '';
    return main ? `${main}${n ? ` + ${n} wallet${n === 1 ? '' : 's'}` : ''}` : n ? `${n} wallet${n === 1 ? '' : 's'}` : '';
  }

  /** The section's body for this player, or null when there is no player open. `open`: the section is open. */
  function body(open: boolean): HTMLElement[] | null {
    const p = deps.player();
    if (!p.root) return null;
    const root = p.root;
    // Read even while closed, so the summary line can say how many wallets there are.
    if (p.canSign && (viewFor !== root || (!reading && viewError && Date.now() - readAt > 30_000) || Date.now() - readAt > 60_000)) void load(root);
    if (!open) return [];
    const out: HTMLElement[] = [];
    if (!p.unlocked) { out.push(el('p', 'Unlock your player first.', 'ppp-warn')); return out; }
    if (!p.canSign) { out.push(el('p', 'The listening wallet box needs an update before wallets can be joined. Try again shortly.', 'ppp-warn')); return out; }
    if (reading && !view) { out.push(el('p', 'Checking the wallets under this player…', 'ppp-mute')); return out; }
    if (viewError || !view || view.listener !== root) { out.push(el('p', viewError || 'Checking…', 'ppp-warn'), button('Try again', () => void load(root, true))); return out; }
    const v = view, busy = deps.busy() || !!working, now = deps.now();

    // The guided walk takes the whole section while it runs.
    if (step) { out.push(walk(root, v)); return out; }

    out.push(el('p', 'Your other Stacks wallets, under this player: their names and songs in one place, as one holder.', 'ppp-mute'));

    // The main name.
    const main = el('p', 'Main name: ');
    if (v.primary) main.append(el('strong', deps.who(v.primary.wallet)), v.primary.source === 'linked' ? ' (your linked wallet)' : '');
    else main.append(el('span', 'none yet (the player shows under its own address)', 'ppp-mute'));
    out.push(main);
    if (v.previous) out.push(el('p', `Previously ${deps.who(v.previous.wallet)}, shown beside it until ${date(v.previous.until)}.`, 'ppp-mute'));
    if (v.nextPrimaryAt) out.push(el('p', `The main name can change again from ${date(v.nextPrimaryAt)} (once a week).`, 'ppp-mute'));

    // The wallets.
    const list = el('div', '', 'ppp-umbrella-list');
    const isMain = (w: string) => v.primary?.wallet === w;
    const mainButton = (w: string, since: number | null) => {
      if (isMain(w)) return el('span', 'main name ✓', 'ppp-ok');
      const from = Math.max(since !== null ? since + LISTENER_COOLING_MS : 0, v.nextPrimaryAt ?? 0);
      if (from > now) return el('span', `main name from ${date(from)}`, 'ppp-mute');
      const b = button(working === 'primary' + w ? 'Signing…' : 'Make main name', () => void makeMain(root, w)); b.disabled = busy; return b;
    };
    const row = (w: string, tag: string, actions: HTMLElement[]) => {
      const r = el('div', '', 'ppp-umbrella-row');
      const who = el('div', '', 'ppp-umbrella-who');
      who.append(el('strong', deps.who(w)), el('span', ' · ' + tag, 'ppp-mute'), el('code', w, 'ppp-addr-full'));
      const act = el('div', '', 'ppp-umbrella-act'); act.append(...actions);
      r.append(who, act);
      return r;
    };
    if (v.linked) list.append(row(v.linked, 'linked to this player', [mainButton(v.linked, null)]));
    for (const m of v.members) {
      const vis = button(m.hidden ? 'Show' : 'Hide', () => void byPlayer(m.hidden ? 'show' : 'hide', m.wallet, m.hidden ? 'Shown ✓ It is listed with your player again.' : 'Hidden ✓ It is off the public list, and still yours here.'));
      vis.disabled = busy || (!m.hidden && isMain(m.wallet));
      if (!m.hidden && isMain(m.wallet)) vis.title = 'The wallet with the main name is always shown.';
      const leave = button(working === 'leave' + m.wallet ? 'Confirm…' : 'Take out', () => void byPlayer('leave', m.wallet, `Taken out ✓ ${deps.who(m.wallet)} is no longer under this player. Anything made before stays.`));
      leave.disabled = busy;
      list.append(row(m.wallet, m.hidden ? 'hidden' : 'joined', [mainButton(m.wallet, m.joinedAt), vis, leave]));
    }
    out.push(list);
    out.push(el('p', `${v.members.length} of ${LISTENER_MAX_WALLETS} wallets joined. Album wallets are part of your player already and never count.`, 'ppp-mute'));
    out.push(el('p', v.primary?.source === 'chosen'
      ? `Your plays, likes and awards are credited to ${deps.who(v.primary.wallet)}, your main name. Returns still go only to ${v.linked ? deps.who(v.linked) : 'where the money came from'}.`
      : 'Choose a main name and your plays, likes and awards are credited to it. Returns never move: they still go only to your linked wallet.', 'ppp-mute'));

    if (v.members.length < LISTENER_MAX_WALLETS) {
      const add = button('＋ Add a wallet', () => startWalk(), 'primary ppp-umbrella-add');
      add.disabled = busy;
      out.push(add);
    }
    if (note) out.push(el('p', note, noteOk ? 'ppp-ok' : 'ppp-warn'));

    // Songs across the wallets: folded.
    const songs = el('details', '', 'ppp-umbrella-fold') as HTMLDetailsElement;
    songs.open = songsOpen;
    songs.ontoggle = () => { if (songsOpen !== songs.open) { songsOpen = songs.open; deps.changed(); } };
    const listAll = wallets(root);
    let total = 0, unknown = 0, read = 0;
    for (const w of listAll) { const h = held.get(w); if (h) { read++; if (h.songs) total += h.songs.length; else unknown++; } }
    songs.append(el('summary', read === listAll.length ? `Songs across your wallets (${total}${unknown ? '+' : ''})` : 'Songs across your wallets'));
    if (songsOpen) {
      if (listAll.some((w) => !held.has(w)) && !shelfReading) void readShelf(root);
      for (const w of listAll) {
        const h = held.get(w);
        const labelW = w === root ? 'this player' : deps.who(w);
        if (!h) { songs.append(el('p', `${labelW}: checking…`, 'ppp-mute')); continue; }
        if (!h.songs) { songs.append(el('p', `${labelW}: unavailable right now`, 'ppp-warn')); continue; }
        const head = el('p', ''); head.append(el('strong', labelW), ` · ${h.songs.length}${h.more ? '+' : ''} song${h.songs.length === 1 ? '' : 's'}`);
        songs.append(head);
        if (h.songs.length) {
          const ul = el('ul', '', 'ppp-umbrella-songs');
          for (const s of h.songs.slice(0, 40)) ul.append(el('li', `#${s.id} · ${s.title || 'Song'}${s.artist ? ` · ${s.artist}` : ''}`));
          if (h.songs.length > 40) ul.append(el('li', `and ${h.songs.length - 40} more`, 'ppp-mute'));
          songs.append(ul);
        }
      }
      if (read === listAll.length) songs.append(el('p', unknown ? `${total} songs so far; ${unknown} wallet${unknown === 1 ? '' : 's'} could not be read.` : `${total} songs in all, under one holder.`, 'ppp-mute'));
      const again = button('Look again', () => { held.clear(); void readShelf(root); }); again.disabled = shelfReading;
      songs.append(again);
    }
    out.push(songs);

    // A wallet of the listener's under someone else's player: it can step out by itself. Folded.
    const other = el('details', '', 'ppp-umbrella-fold') as HTMLDetailsElement;
    other.open = otherOpen;
    other.ontoggle = () => { if (otherOpen !== other.open) { otherOpen = other.open; deps.changed(); } };
    other.append(el('summary', 'A wallet of yours under someone else’s player?'));
    if (otherOpen) {
      other.append(el('p', 'The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.', 'ppp-mute'));
      if (!outInput) {
        outInput = el('input') as HTMLInputElement;
        outInput.type = 'text'; outInput.placeholder = 'SP… address of your wallet'; outInput.autocomplete = 'off'; outInput.spellcheck = false;
        outInput.setAttribute('aria-label', 'Address of your wallet to take out');
        outInput.oninput = () => { outDraft = outInput!.value; };
      }
      if (document.activeElement !== outInput) outInput.value = outDraft;
      const take = button(working.startsWith('out') ? 'Signing…' : 'Take it out', () => {
        const w = outDraft.trim();
        if (!isSp(w)) { say('Enter a Stacks address starting SP.'); return; }
        void walletLeaves(w);
      });
      take.disabled = busy;
      const r = el('div', '', 'ppp-pick'); r.append(outInput, ' ', take);
      other.append(r);
    }
    out.push(other);
    return out;
  }

  /** Songs per wallet for an album from the wallets (compile.ts): `undefined` being read, `null` unreadable. */
  function songsByWallet() {
    const root = deps.player().root;
    if (!root || !view || view.listener !== root) return null;
    return wallets(root).map((w) => ({ wallet: w, songs: held.has(w) ? held.get(w)!.songs : undefined }));
  }
  /** Read the songs across the wallets again (the view first, if it is not read yet). */
  function readSongs() {
    const root = deps.player().root;
    if (!root) return;
    held.clear();
    if (view?.listener === root) void readShelf(root);
    else void load(root).then(() => { if (view?.listener === root) void readShelf(root); });
  }

  return {
    body, summary, songsByWallet, readSongs, mainWallet: () => view?.primary?.wallet,
    /** The main name the player CHOSE (stage 2: plays, likes and awards are credited to it), or undefined. */
    chosenMain: (): string | undefined => { const root = deps.player().root; return root && view?.listener === root && view.primary?.source === 'chosen' ? view.primary.wallet : undefined; },
    /** The player's other wallets (linked, then joined, hidden ones included), or null while not read yet. */
    otherWallets: (): string[] | null => {
      const root = deps.player().root;
      return root && view?.listener === root ? [...(view.linked ? [view.linked] : []), ...view.members.map((m) => m.wallet)] : null;
    },
    walking: () => step !== null,
    /** Start the walk from elsewhere (Release music); once the wallet is in, `back` is offered to return there. */
    addWallet: (back?: { label: string; go: () => void }) => { if (!step) startWalk(); returnTo = back ?? null; },
    refresh: () => { viewFor = ''; held.clear(); deps.changed(); }
  };
}
