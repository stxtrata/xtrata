/**
 * Artists release their own music, and listeners keep the releases they add (docs/music/ARTIST-RELEASES.md,
 * stage 1; server: functions/lib/radio-releases.ts).
 *
 *  - Artist: with a Stacks wallet connected that holds songs, "Release music": tap songs in the order they should
 *    play, name it, choose a cover, sign once. The result is a link. No money is involved.
 *  - Listener: a `?release=<id>` link shows the release with "Add to your player". An added album stays added, on any
 *    device, until the listener hides or removes it. It has no plays of its own: it plays with the player's plays.
 *
 * This module holds no money logic. The shelf is the server's, private to the player: every read and change is
 * signed by the player's own key in the wallet box (`signShelf`); what is kept on this device is only a copy for
 * showing the albums before the player is unlocked.
 */
import { copyButton } from './feedback';
import { connectStacksWallet } from './connect-stacks';
import { isPlayerId, listedTracks, playerHash, validatePlayer, type PlayerView } from '../lib/listening-wallet/gift-players';
import { parseStx, priceData, releaseData, stxText, validPrice, type OrderView, type PriceRequest, type ShelfAction, type SplitView } from '../lib/music-releases/release';
import type { BindSlotResult } from '../lib/listening-wallet/messages';
import type { Audition } from './audition';

export interface ReleaseView extends PlayerView {
  artist: string; added: number; /** microSTX; "0" or absent is free */ price?: string; sold?: number;
  /** An edition: its sale terms (a plays share: part of the price goes into the buyer's player as plays of it). */
  edition?: { terms?: { plays?: string; playsApprox?: number }; content?: { format?: string; size?: number; payout?: 'per-song' } };
  /** Made from the wallets under a player (claude/listener-umbrella-plan.md, stage 3): `primary`, its main name's wallet. */
  compilation?: { listener: string; primary: string | null };
}
/** Who to name as a release's maker: for an album from a player's wallets, the player's main name. */
const maker = (v: ReleaseView) => v.compilation?.primary ?? v.artist;
/** An order being paid, as kept on this device until the album arrives. */
type MyOrder = OrderView & { txid?: string };
/** `copy`: this player's copy number, for an edition; `edition`: the edition's own details (format, size). */
export interface ShelfItem extends ReleaseView { hidden: boolean; copy?: number }
export interface ReleasesDeps {
  json(url: string, init?: RequestInit): Promise<any>;
  /** The connected Stacks wallet, if any. */
  main(): string | undefined;
  /** SIP-018 signature from the connected wallet (one popup). */
  sign(main: string, data: ReturnType<typeof releaseData> | ReturnType<typeof priceData>): Promise<string>;
  /** STX transfer from the connected wallet (one popup); resolves with the txid. Used to pay an artist for an album. */
  pay(main: string, recipient: string, amount: bigint, memo: string): Promise<string>;
  /**
   * An edition with plays included (claude/album-onboarding-sales-plan.md): ONE approval in the connected wallet that pays
   * the artist and the buyer's new album wallet together (the send-many contract). Resolves with the txid.
   */
  /** One send-many approval: plays included (`split`) or paid per song (`shares`). */
  paySplit?(main: string, order: OrderView): Promise<string>;
  /**
   * Paying with the player's own STX (claude/radio-pay-from-player.md): whether its wallet box can (unlocked, new enough),
   * its balance when known, the network fee a purchase takes, and the payment itself (the box shows and signs it).
   */
  playerPay?: { can(): boolean; balance(): bigint | undefined; fee(o: OrderView | boolean): bigint; pay(o: OrderView, title: string): Promise<string> };
  /** A new numbered wallet of this player for an album: the next free number, and both keys' proof that it is theirs. */
  album?: { next(root: string): Promise<number>; bind(slot: number): Promise<BindSlotResult> };
  /** A copy with plays has arrived in its album wallet: read the player's albums again. */
  albumArrived?(): void;
  /** The form for funding copies of a release with plays included (gifts.ts), when that is open. */
  copies?(main: string, release: { id: string; title: string }): HTMLElement[];
  /** The open player signs a shelf request in the wallet box (no panel). Rejects when the player is locked. */
  signShelf(action: ShelfAction, release?: string): Promise<{ request: unknown; signature: string }>;
  /** The player itself (the passkey's own wallet), and whether it is unlocked now. */
  player(): { address?: string; unlocked: boolean };
  /** Start playing this album in the player (with the player's own plays). */
  open(album: PlayerView): void;
  who(address?: string): string;
  /**
   * Small artwork. `song`: a song's own image, '' when it has none, null when not looked at yet (`ask` starts
   * looking, one song at a time in the background). `cover`: an album cover inscription's image, '' until known.
   */
  art: { song(id: number, ask: boolean): string | null; cover(id: number | null | undefined): string };
  /** Hear one of your own songs before releasing it. Nothing is paid or counted. */
  audition: Audition;
  changed(): void;
  store: { get(key: string): string | null; set(key: string, value: string | null): void };
  now(): number;
}

const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const button = (label: string, run: () => void, cls = '') => { const b = el('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.onclick = run; return b; };
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const songsLine = (p: PlayerView) => { const n = listedTracks(p).length; return `${n} ${n === 1 ? 'song' : 'songs'}`; };
/** A small square: the image, or what stands in for it (a number, a disc) over the album's cover when there is one. */
function square(url: string, blank: string, under = '', cls = '') {
  const s = el('span', '', 'ppp-rel-art' + (url ? '' : ' is-blank') + (cls ? ' ' + cls : ''));
  const src = url || under;
  if (src) { const img = document.createElement('img'); img.src = src; img.alt = ''; img.decoding = 'async'; s.append(img); }
  if (!url) s.append(el('span', blank));
  return s;
}
const isView = (v: any): v is ReleaseView => !!v && isPlayerId(v.id) && typeof v.title === 'string' && Array.isArray(v.tracks) && v.tracks.length > 0 && typeof v.artist === 'string';

export function createReleases(deps: ReleasesDeps) {
  let enabled: boolean | null = null; // null: not known yet
  let ways = { copies: false, sales: false }; // which ways of distributing a release are open
  let asked = false;
  let working = '';
  let note = '';

  // ---------------------------------------------------------------- a release link
  const fromUrl = (() => { try { const id = new URLSearchParams(location.search).get('release'); return isPlayerId(id) ? id : null; } catch { return null; } })();
  let incoming: { id: string; view?: ReleaseView; error?: string; dismissed?: boolean } | null = fromUrl ? { id: fromUrl } : null;

  // ---------------------------------------------------------------- the shelf
  const shelfKey = (player: string) => 'xtrata.radio.releases.shelf.v1:' + player;
  let shelf: { for: string; albums: ShelfItem[]; fresh: boolean } | null = null;
  // The albums this player has put away that are not on its shelf (the rack's archive: albums it came loaded with, or
  // holds in a numbered wallet). The server's list, with a copy on this device for showing before an unlock.
  const archivedKey = (player: string) => 'xtrata.radio.rack.archived.v1:' + player;
  let archived: { for: string; ids: Set<string> } | null = null;
  const keepArchived = (player: string, ids: unknown, fresh: boolean) => {
    const list = Array.isArray(ids) ? ids.filter(isPlayerId) : [];
    archived = { for: player, ids: new Set(list) };
    if (fresh) deps.store.set(archivedKey(player), list.length ? JSON.stringify(list) : null);
  };
  const archivedNow = (): Set<string> => {
    const p = deps.player().address;
    if (!p) return new Set();
    if (archived?.for !== p) { try { keepArchived(p, JSON.parse(deps.store.get(archivedKey(p)) || '[]'), false); } catch { keepArchived(p, [], false); } }
    return archived!.ids;
  };
  let shelfBusy = false;
  let shelfTriedAt = -Infinity;
  const keep = (player: string, albums: unknown, fresh: boolean) => {
    const list = Array.isArray(albums) ? albums.filter(isView).map((a) => ({ ...a, hidden: !!(a as ShelfItem).hidden })) : [];
    shelf = { for: player, albums: list, fresh };
    if (fresh) deps.store.set(shelfKey(player), JSON.stringify(list));
  };
  const kept = (player: string) => { try { keep(player, JSON.parse(deps.store.get(shelfKey(player)) || '[]'), false); } catch { keep(player, [], false); } };
  const shelfNow = (): ShelfItem[] => { const p = deps.player().address; return p && shelf?.for === p ? shelf.albums : []; };

  async function act(action: ShelfAction, release = '', fund?: BindSlotResult) {
    const p = deps.player();
    if (!p.address || !p.unlocked) { note = 'Unlock your player first.'; deps.changed(); return false; }
    if (shelfBusy) return false;
    shelfBusy = true; note = ''; deps.changed();
    try {
      const signed = await deps.signShelf(action, release);
      const r = await deps.json('/radio/release/shelf', post(fund ? { ...signed, fund } : signed));
      keep(p.address, r?.albums, true);
      if (Array.isArray(r?.archived)) keepArchived(p.address, r.archived, true);
      if (isOrder(r?.pay)) setOrder(p.address, r.pay); // a priced album: not added, an order to pay its artist instead
      else if (action === 'add') setOrder(p.address, null, release);
      return true;
    } catch (e) {
      if (action !== 'list') note = (e as Error).message || 'That did not work. Try again.';
      return false;
    } finally { shelfBusy = false; deps.changed(); }
  }

  // ---------------------------------------------------------------- buying a priced release
  // The listener pays the ARTIST directly (one transfer whose memo names the order); the server only reads the chain
  // and, once the payment has confirmed, puts the album in the player. Orders are kept on this device until then.
  const ordersKey = (player: string) => 'xtrata.radio.releases.orders.v1:' + player;
  const isOrder = (o: any): o is OrderView => !!o && /^[0-9a-f]{16}$/.test(o.order) && isPlayerId(o.release) && typeof o.to === 'string' && /^\d{1,12}$/.test(o.amount) && typeof o.memo === 'string';
  const orders = (player?: string): Record<string, MyOrder> => {
    if (!player) return {};
    try { const v = JSON.parse(deps.store.get(ordersKey(player)) || '{}'); return v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, o]) => isOrder(o))) as Record<string, MyOrder> : {}; } catch { return {}; }
  };
  function setOrder(player: string, o: MyOrder | null, release = o?.release ?? '') {
    const all = orders(player);
    if (o) all[o.release] = { ...all[o.release]?.order === o.order ? all[o.release] : {}, ...o };
    else delete all[release];
    deps.store.set(ordersKey(player), Object.keys(all).length ? JSON.stringify(all) : null);
  }
  const checking = new Set<string>();
  const checkedAt = new Map<string, number>();
  /** Looks for an order's payment. Paid: the album is in the player, so the shelf is read again. */
  async function check(player: string, o: MyOrder, asked = false) {
    if (checking.has(o.order)) return;
    checking.add(o.order); checkedAt.set(o.order, deps.now());
    if (asked) { note = ''; deps.changed(); }
    try {
      const r = await deps.json('/radio/release/paid', post({ order: o.order, ...(o.txid ? { txid: o.txid } : {}) }));
      if (r?.status === 'paid') {
        setOrder(player, null, o.release);
        if (o.split || (o.shares?.plays && o.shares.plays !== '0')) deps.albumArrived?.();
        if (incoming?.view?.id === o.release) incoming.view = { ...incoming.view, added: incoming.view.added + 1 };
        note = '';
        checking.delete(o.order);
        if (shelf?.for === player) shelf.fresh = false;
        if (deps.player().unlocked) await act('list'); // locked: read on the next unlock
      } else {
        if (isOrder(r)) setOrder(player, { ...o, ...r });
        if (asked && r?.status === 'pending') note = 'No payment found yet. If you have just paid, give it a minute and check again.';
      }
    } catch (e) {
      // A payment that failed or does not match is forgotten here so it can be made again; anything else is tried again.
      if (/did not go through|does not pay this order/.test((e as Error).message || '')) setOrder(player, { ...o, txid: undefined, status: 'pending' });
      if (asked || o.txid) note = (e as Error).message || 'The payment could not be checked right now. Nothing is lost.';
    } finally { checking.delete(o.order); deps.changed(); }
  }
  async function payOrder(main: string, player: string, o: MyOrder) {
    if (working) return;
    working = 'Approve the payment in your wallet…'; note = ''; deps.changed();
    try {
      if ((o.split || o.shares) && !deps.paySplit) throw new Error('Paying for this album is not available here.');
      // Plays included, or paid per song: one approval pays every part, all of them or none.
      const txid = o.split || o.shares ? await deps.paySplit!(main, o) : await deps.pay(main, o.to, BigInt(o.amount), o.memo);
      const sent: MyOrder = { ...o, txid: txid || undefined, status: 'confirming' };
      setOrder(player, sent);
      working = '';
      void check(player, sent);
    } catch (e) { note = /cancel/i.test((e as Error).message || '') ? 'Payment cancelled. Nothing was sent.' : ((e as Error).message || 'Not paid. Nothing was sent.'); }
    finally { working = ''; deps.changed(); }
  }
  /** Pay an order with the player's own STX: the wallet box shows the artist's address and the amounts, and signs. */
  async function payFromPlayer(player: string, o: MyOrder, title: string) {
    if (working || !deps.playerPay) return;
    working = 'Confirm in the listening wallet box…'; note = ''; deps.changed();
    try {
      const txid = await deps.playerPay.pay(o, title);
      const sent: MyOrder = { ...o, txid: txid || undefined, status: 'confirming' };
      setOrder(player, sent);
      working = '';
      void check(player, sent);
    } catch (e) { note = /cancel/i.test((e as Error).message || '') ? 'Payment cancelled. Nothing was paid.' : ((e as Error).message || 'Not paid. Nothing was sent.'); }
    finally { working = ''; deps.changed(); }
  }
  /** Buy with the player's own STX: make the order (and, with plays included, the album wallet), then pay it. */
  async function buyFromPlayer(v: ReleaseView) {
    const p = deps.player();
    if (playsOf(v) > 0n) { if (!(await addWithWallet(v)) || !p.address) return; }
    else if (!(await act('add', v.id)) || !p.address) return;
    const o = orders(p.address)[v.id];
    if (o) await payFromPlayer(p.address, o, v.title);
  }
  /** What the player can do about paying `amount` from its own STX: pay, not enough (and how much it has), or nothing to offer. */
  const playerCan = (amount: bigint, how: OrderView | boolean): { ok: true } | { ok: false; has: bigint; needs: bigint } | null => {
    const pp = deps.playerPay;
    if (!pp?.can()) return null;
    const has = pp.balance(), needs = amount + pp.fee(how);
    if (has === undefined) return { ok: true }; // not read yet: the box and the page check again before anything is signed
    return has >= needs ? { ok: true } : { ok: false, has, needs };
  };

  async function buy(v: ReleaseView) {
    const p = deps.player();
    if (playsOf(v) > 0n) { if (!(await addWithWallet(v)) || !p.address) return; }
    else if (!(await act('add', v.id)) || !p.address) return;
    const o = orders(p.address)[v.id], main = deps.main();
    if (o && main) await payOrder(main, p.address, o);
  }

  /** The plays share of an edition: part of its price that goes into the buyer's player as plays of it. */
  const playsOf = (v: ReleaseView) => { const p = v.edition?.terms?.plays; return p && /^\d{1,12}$/.test(p) ? BigInt(p) : 0n; };
  /**
   * An edition with plays included goes into a new numbered wallet of this player (one per album). The next free
   * number, proven theirs by both keys in the wallet box; if someone else's album took it a moment ago, the next.
   */
  async function addWithWallet(v: ReleaseView): Promise<boolean> {
    const p = deps.player();
    if (!p.address || !deps.album) { note = 'Your player needs an update before it can take this album. Try again shortly.'; deps.changed(); return false; }
    let slot: number;
    try { slot = await deps.album.next(p.address); } catch { note = 'Could not pick a wallet for this album right now. Try again.'; deps.changed(); return false; }
    if (!Number.isSafeInteger(slot) || slot < 1) { note = 'Could not pick a wallet for this album right now. Try again.'; deps.changed(); return false; }
    for (let tries = 0; tries < 5; tries++, slot++) {
      let fund: BindSlotResult;
      try { fund = await deps.album.bind(slot); } catch (e) { note = (e as Error).message || 'Your player could not make a wallet for this album.'; deps.changed(); return false; }
      if (await act('add', v.id, fund)) return true;
      if (!/just taken/.test(note)) return false;
    }
    return false;
  }

  /** Called on every render: learns whether releases are open, reads the release in the link, and the player's shelf. */
  function sync() {
    if (!asked) {
      asked = true;
      deps.json('/radio/release/config').then((r) => { enabled = r?.enabled === true; ways = { copies: enabled && r?.copies === true, sales: enabled && r?.sales === true }; }, () => { enabled = false; asked = false; }).finally(deps.changed);
    }
    if (!enabled) return;
    if (incoming && !incoming.view && !incoming.error) {
      const mine = incoming;
      mine.error = '';
      deps.json('/radio/release/view?id=' + mine.id).then((v) => { if (isView(v)) { mine.view = v; delete mine.error; } else mine.error = 'This release could not be read.'; },
        (e) => { mine.error = (e as Error).message || 'This release could not be opened right now.'; }).finally(deps.changed);
    }
    const p = deps.player();
    if (!p.address) return;
    if (shelf?.for !== p.address) kept(p.address);
    // The server's copy, once per unlock (and again a minute after a failed try). Signed in the box, no panel.
    if (p.unlocked && !shelf?.fresh && !shelfBusy && deps.now() - shelfTriedAt > 60_000) { shelfTriedAt = deps.now(); void act('list'); }
    // A payment on its way is looked for again every 20 seconds until it confirms.
    for (const o of Object.values(orders(p.address))) {
      if ((o.txid || o.status === 'confirming') && !checking.has(o.order) && deps.now() - (checkedAt.get(o.order) ?? -Infinity) > 20_000) {
        const player = p.address;
        void check(player, o).then(() => { setTimeout(() => deps.changed(), 20_500); });
      }
    }
  }

  /** The albums this player has added and not hidden, to show with the albums a player comes loaded with. */
  const albums = (): PlayerView[] => (enabled ? shelfNow().filter((a) => !a.hidden) : []);

  /** The songs in play order, each with its own artwork, or its number over the album's cover when it has none. */
  function songList(songs: { id: number; title: string }[], cover: string) {
    const ol = el('ol', '', 'ppp-rel-songs');
    songs.forEach((t, n) => {
      const li = el('li');
      li.append(square(deps.art.song(t.id, true) || '', String(n + 1), cover), el('span', t.title));
      ol.append(li);
    });
    return ol;
  }

  /** The release a link points at: what it is, and one button. Empty when there is none, or it was put away. */
  function banner(): HTMLElement[] {
    if (!enabled || !incoming || incoming.dismissed) return [];
    if (!incoming.view) return incoming.error ? [el('p', `♫ ${incoming.error}`, 'ppp-warn')] : [el('p', '♫ Opening this release…', 'ppp-mute')];
    const v = incoming.view;
    const box = el('div', '', 'ppp-release-in');
    const head = el('p', '', 'ppp-release-in__h');
    const price = BigInt(/^\d{1,12}$/.test(v.price ?? '') ? v.price! : '0');
    head.append(el('b', v.title), el('span', `${v.subtitle || deps.who(maker(v))} · ${songsLine(v)}${price > 0n ? ` · ${stxText(price)} STX` : ''}`));
    const tracks = listedTracks(v);
    const cover = deps.art.cover(v.cover) || (v.cover ? '' : tracks[0] ? deps.art.song(tracks[0].id, true) || '' : '');
    const top = el('div', '', 'ppp-rel-top');
    top.append(square(cover, '💿', '', 'is-cover'), head);
    box.append(top, songList(tracks.map((t) => ({ id: t.id, title: t.title || `#${t.id}` })), deps.art.cover(v.cover)));
    box.append(el('p', `${v.compilation ? `Made by ${deps.who(maker(v))} from their own collection` : `Released by ${deps.who(v.artist)}`}. ${v.added === 1 ? '1 player has' : `${v.added.toLocaleString()} players have`} added it.`, 'ppp-mute'));
    const { lines, row } = purchase(v, 'above');
    box.append(...lines);
    row.append(button('Not now', () => { if (incoming) incoming.dismissed = true; deps.changed(); }, 'quiet'));
    box.append(row);
    if (working) box.append(el('p', working, 'ppp-cyan'));
    if (note) box.append(el('p', note, 'ppp-warn'));
    return [box];
  }

  /**
   * What a listener can do about one release: the lines that say where it stands for them, and the buttons (add it,
   * buy it, pay, check a payment, or play it once it is theirs). Shared by a release link (above) and the shop tab.
   */
  function purchase(v: ReleaseView, where: string): { lines: HTMLElement[]; row: HTMLElement } {
    const box = { lines: [] as HTMLElement[], append(...n: HTMLElement[]) { this.lines.push(...n); } };
    const price = BigInt(/^\d{1,12}$/.test(v.price ?? '') ? v.price! : '0');
    const p = deps.player();
    const have = shelfNow().find((a) => a.id === v.id);
    const row = el('div', '', 'ppp-award__row');
    if (have) {
      box.append(el('p', 'In your player ✓ It stays there until you hide or remove it.', 'ppp-ok'));
      row.append(button('Play it', () => deps.open(v), 'primary'));
    } else if (!p.address) {
      box.append(el('p', `Make your player first (${where}), then add this album to it. It plays with your own plays, and every play pays the artist.`, 'ppp-mute'));
      if (where !== 'above') row.append(button('Make your player', () => window.dispatchEvent(new CustomEvent('xtrata:radio-panel')), 'primary'));
    } else if (!p.unlocked) {
      box.append(el('p', 'Unlock your player to add this album to it.', 'ppp-mute'));
      if (where !== 'above') row.append(button('Unlock your player', () => window.dispatchEvent(new CustomEvent('xtrata:radio-panel')), 'primary'));
    }
    else if (price > 0n) {
      const o = orders(p.address)[v.id], main = deps.main();
      const cost = `${stxText(o?.amount ?? price)} STX`;
      if (o?.txid || o?.status === 'confirming') {
        box.append(el('p', `Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.`, 'ppp-ok'));
        const again = button('Check now', () => void check(p.address!, o, true)); again.disabled = checking.has(o.order);
        row.append(again);
      } else {
        const plays = playsOf(v);
        if (v.edition?.content?.payout === 'per-song') {
          const total = BigInt(o?.amount ?? price);
          box.append(el('p', `This album costs ${cost}, paid in one go${plays > 0n ? `: ${stxText(plays)} STX goes into a new album wallet in your player, as about ${(v.edition?.terms?.playsApprox ?? 0).toLocaleString()} plays of this album, and the rest` : ', and it'} is split equally by song between the wallets that hold its songs (${stxText(total - plays)} STX). Xtrata takes nothing and never holds the money.`, 'ppp-mute'));
        } else if (plays > 0n) {
          const total = BigInt(o?.amount ?? price);
          box.append(el('p', `This album costs ${cost}, paid in one go: ${stxText(total - plays)} STX goes straight to ${deps.who(v.artist)}, and ${stxText(plays)} STX goes into a new album wallet in your player, as about ${(v.edition?.terms?.playsApprox ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, 'ppp-mute'));
        } else box.append(el('p', `This album costs ${cost}. You pay ${deps.who(v.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, 'ppp-mute'));
        const fromPlayer = playerCan(BigInt(o?.amount ?? price), o ?? (plays > 0n || v.edition?.content?.payout === 'per-song'));
        if (fromPlayer && !fromPlayer.ok) box.append(el('p', `Your player has ${stxText(fromPlayer.has)} STX: not enough for ${cost} and the network fee (${stxText(fromPlayer.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, 'ppp-warn'));
        if (!ways.sales && !o) box.append(el('p', 'Buying is paused right now.', 'ppp-warn'));
        else if (!o) {
          if (fromPlayer?.ok) { const b = button(`Buy · ${cost} from my player`, () => void buyFromPlayer(v), 'primary'); b.disabled = shelfBusy || !!working; row.append(b); }
          const b = button(fromPlayer?.ok ? 'Pay from a Stacks wallet' : `Buy · ${cost}`, () => void buy(v), fromPlayer?.ok ? '' : 'primary'); b.disabled = shelfBusy || !!working; row.append(b);
        }
        else {
          if (fromPlayer?.ok) { const b = button(`Pay ${cost} from my player`, () => void payFromPlayer(p.address!, o, v.title), 'primary'); b.disabled = !!working; row.append(b); }
          if (main) { const b = button(`Pay ${cost} from my wallet`, () => void payOrder(main, p.address!, o), fromPlayer?.ok ? '' : 'primary'); b.disabled = !!working; row.append(b); }
          else if (o.split || o.shares) { const who = o.shares ? 'every song holder' : 'the artist'; box.append(el('p', fromPlayer?.ok ? `Or connect a Stacks wallet (Xverse or Leather): one approval pays ${who}${o.split || o.shares?.plays ? ' and your album wallet' : ''} together.` : `Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays ${who}${o.split || o.shares?.plays ? ' and your album wallet' : ''} together.`, 'ppp-mute')); row.append(button('Connect Stacks wallet', connectStacksWallet, fromPlayer?.ok ? '' : 'primary')); }
          else { box.append(el('p', fromPlayer?.ok ? 'Or connect a Stacks wallet, or pay from any wallet exactly like this:' : 'Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:', 'ppp-mute')); row.append(button('Connect Stacks wallet', connectStacksWallet, fromPlayer?.ok ? '' : 'primary')); }
          if (!o.split && !o.shares) {
          const how = el('div', '', 'ppp-rel-pay');
          const line = (label: string, value: string, key: string) => { const l = el('p'); l.append(el('span', label), el('code', value), copyButton(`order-${key}:${o.order}`, 'Copy', () => value, 'tiny', deps.changed)); return l; };
          how.append(line('Send', stxText(o.amount) + ' STX', 'amount'), line('To', o.to, 'to'), line('Memo', o.memo, 'memo'));
          box.append(how, el('p', 'The memo is what ties the payment to your player. Without it the album cannot be added.', 'ppp-mute'));
          }
          const paid = button('Paid? Check now', () => void check(p.address!, o, true)); paid.disabled = checking.has(o.order);
          row.append(paid);
        }
      }
    } else {
      box.append(el('p', 'Add it and it stays in your player. It plays with your own plays, and every play pays the artist.', 'ppp-mute'));
      const add = button('Add to your player', () => { void act('add', v.id).then((ok) => { if (ok && incoming?.view?.id === v.id) incoming.view = { ...incoming.view, added: incoming.view.added + 1 }; }); }, 'primary');
      add.disabled = shelfBusy;
      row.append(add);
    }
    return { lines: box.lines, row };
  }

  /** The shop tab's buying part for one release: where it stands, the buttons, and what is happening now. */
  function buyBox(v: ReleaseView): HTMLElement[] {
    if (!enabled) return [el('p', 'Buying is not open right now.', 'ppp-mute')];
    const { lines, row } = purchase(v, 'under You');
    return [...lines, ...(row.childElementCount ? [row] : []), ...(working ? [el('p', working, 'ppp-cyan')] : []), ...(note ? [el('p', note, 'ppp-warn')] : [])];
  }
  /** Something about buying is under way or was just said (the shop redraws its deal card when this changes). */
  const buyState = () => `${working}|${note}|${shelfBusy}|${deps.playerPay?.can() ? String(deps.playerPay.balance() ?? '?') : '-'}|${JSON.stringify(orders(deps.player().address))}|${shelfNow().map((a) => a.id + ':' + (a.copy ?? '')).join(',')}`;
  /** This player's copy of a release: its number, null when it has the album without a number, undefined when not. */
  const owned = (id: string): number | null | undefined => { const a = shelfNow().find((x) => x.id === id); return a ? (a.copy ?? null) : undefined; };

  /** Hide, show and remove, for the albums this player has added. Null when it has none. */
  let manageOpen = false;
  function manage(): HTMLElement | null {
    const list = enabled ? shelfNow() : [];
    if (!list.length) return null;
    const d = el('details', '', 'ppp-release-manage') as HTMLDetailsElement;
    d.open = manageOpen;
    d.ontoggle = () => { manageOpen = d.open; };
    const hidden = list.filter((a) => a.hidden).length;
    d.append(el('summary', `Albums I added (${list.length}${hidden ? `, ${hidden} hidden` : ''})`));
    const unlocked = deps.player().unlocked;
    if (!unlocked) d.append(el('p', 'Unlock your player to hide or remove an album.', 'ppp-mute'));
    for (const a of list) {
      const li = el('div', '', 'ppp-release-row' + (a.hidden ? ' is-hidden' : ''));
      const t = el('span', '', 'ppp-release-row__t');
      t.append(el('b', a.title), el('span', `${a.subtitle || deps.who(maker(a))}${a.hidden ? ' · hidden' : ''}`));
      const hide = button(a.hidden ? 'Show' : 'Hide', () => void act(a.hidden ? 'show' : 'hide', a.id), 'tiny');
      const remove = button('Remove', () => void act('remove', a.id), 'tiny');
      hide.disabled = remove.disabled = !unlocked || shelfBusy;
      li.append(t, hide, remove);
      d.append(li);
    }
    d.append(el('p', 'Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.', 'ppp-mute'));
    if (note && !incoming) d.append(el('p', note, 'ppp-warn'));
    return d;
  }

  // ---------------------------------------------------------------- the artist
  type Song = { id: number; title: string; artist: string };
  let mine: { for: string; songs?: Song[]; more?: boolean; error?: string; loading?: boolean } | null = null;
  let picked: number[] = [];
  let made: { for: string; list: ReleaseView[]; at: number } | null = null;
  const titleIn = el('input') as HTMLInputElement; titleIn.maxLength = 60; titleIn.placeholder = 'Title of the single, EP or album'; titleIn.setAttribute('aria-label', 'Release title');
  const byIn = el('input') as HTMLInputElement; byIn.maxLength = 80; byIn.placeholder = 'Artist name shown under the title'; byIn.setAttribute('aria-label', 'Artist name');
  const coverIn = el('input') as HTMLInputElement; coverIn.inputMode = 'numeric'; coverIn.placeholder = 'Cover: an inscription number (optional; the first song’s artwork if left empty)'; coverIn.setAttribute('aria-label', 'Cover inscription number');
  const priceIn = el('input') as HTMLInputElement; priceIn.inputMode = 'decimal'; priceIn.placeholder = 'Price in STX, e.g. 2 (0 makes it free)'; priceIn.setAttribute('aria-label', 'Price in STX');
  /** The release whose price or copies form is open in "Your releases". */
  let opened: { id: string; what: 'price' | 'copies' } | null = null;
  const toggle = (id: string, what: 'price' | 'copies', price = '') => { opened = opened?.id === id && opened.what === what ? null : { id, what }; if (opened?.what === 'price') priceIn.value = price; note = ''; deps.changed(); };
  async function setPrice(main: string, r: ReleaseView) {
    if (working) return;
    const price = parseStx(priceIn.value);
    if (price === null || !validPrice(price)) { note = 'A price is 0 (free), or 0.1 to 1,000 STX.'; deps.changed(); return; }
    working = 'Sign in your wallet (nothing is spent)…'; note = ''; deps.changed();
    try {
      const request: PriceRequest = { artist: main, release: r.id, price: price.toString(), issued: deps.now() };
      const signature = await deps.sign(main, priceData(request));
      working = 'Saving the price…'; deps.changed();
      await deps.json('/radio/release/price', post({ request, signature }));
      note = price > 0n ? `Price set ✓ “${r.title}” now costs ${stxText(price)} STX, paid straight to this wallet.` : `“${r.title}” is free again ✓`;
      opened = null;
      loadMade(main, true);
    } catch (e) { note = (e as Error).message || 'The price was not changed.'; }
    finally { working = ''; deps.changed(); }
  }
  const linkOf = (id: string) => `${location.origin}${location.pathname}?release=${id}`;

  function loadSongs(main: string) {
    mine = { for: main, loading: true }; picked = []; deps.changed();
    deps.json('/radio/release/songs?wallet=' + encodeURIComponent(main)).then(
      (r) => { const songs = Array.isArray(r?.songs) ? r.songs.filter((x: any) => Number.isSafeInteger(x?.id) && typeof x.title === 'string') : null; mine = songs ? { for: main, songs, more: !!r.more } : { for: main, error: 'Your songs could not be read right now.' }; },
      (e) => { mine = { for: main, error: (e as Error).message || 'Your songs could not be read right now.' }; }).finally(deps.changed);
  }
  function loadMade(main: string, force = false) {
    if (!force && made?.for === main && deps.now() - made.at < 60_000) return;
    made = { for: main, list: made?.for === main ? made.list : [], at: deps.now() };
    deps.json('/radio/release/by?artist=' + encodeURIComponent(main)).then((r) => { if (Array.isArray(r?.releases)) made = { for: main, list: r.releases.filter(isView), at: deps.now() }; }, () => { /* tried again later */ }).finally(deps.changed);
  }
  async function release(main: string) {
    if (working) return;
    working = 'Checking your release…'; note = ''; deps.changed();
    try {
      const cover = coverIn.value.trim().replace(/^#/, '');
      const definition = validatePlayer({ title: titleIn.value.trim(), subtitle: byIn.value.trim(), tracks: [...picked], cover: cover ? Number(cover) : null });
      working = 'Sign in your wallet (nothing is spent)…'; deps.changed();
      const request = { artist: main, hash: playerHash(definition), issued: deps.now() };
      const signature = await deps.sign(main, releaseData(request));
      working = 'Releasing…'; deps.changed();
      const r = await deps.json('/radio/release/create', post({ definition, request, signature }));
      note = `${r.existing ? 'Already released' : 'Released'} ✓ “${r.title}”. Its link is below.`;
      picked = []; titleIn.value = ''; coverIn.value = ''; deps.audition.stop();
      loadMade(main, true);
    } catch (e) { note = (e as Error).message || 'Not released.'; }
    finally { working = ''; deps.changed(); }
  }

  /** Stop a song that is being listened to, after the current drawing is done (stopping redraws). */
  const later = () => { queueMicrotask(() => deps.audition.stop()); };
  /** The release as listeners will see it: cover, title, and each song with its artwork or its placeholder. */
  const heard = new Set<number>();
  function preview(songs: Song[]) {
    const chosen = picked.map((id) => songs.find((s) => s.id === id)).filter((s): s is Song => !!s);
    const raw = coverIn.value.trim().replace(/^#/, '');
    const coverId = /^\d{1,9}$/.test(raw) ? Number(raw) : null;
    const coverUrl = deps.art.cover(coverId);
    const first = chosen[0] ? deps.art.song(chosen[0].id, true) : null;
    const box = el('div', '', 'ppp-release-preview');
    box.append(el('p', 'How it will look', 'ppp-featured__h'));
    const head = el('p', '', 'ppp-release-in__h');
    const t = el('b', titleIn.value.trim() || 'Untitled');
    const by = el('span', `${byIn.value.trim() || deps.who(deps.main())} · ${chosen.length} ${chosen.length === 1 ? 'song' : 'songs'}`);
    head.append(t, by);
    const top = el('div', '', 'ppp-rel-top');
    top.append(square(coverId ? coverUrl : first || '', '💿', '', 'is-cover'), head);
    box.append(top, songList(chosen.map((s) => ({ id: s.id, title: s.title })), coverUrl));
    const missing = chosen.filter((s) => deps.art.song(s.id, true) === null).length;
    const lines: string[] = [];
    if (coverId && !coverUrl) lines.push(`Looking for an image in #${coverId}… If none appears, that inscription is not a picture.`);
    if (missing) lines.push(`Finding artwork for ${missing} ${missing === 1 ? 'song' : 'songs'}…`);
    if (!missing && chosen.some((s) => deps.art.song(s.id, false) === '')) lines.push(`A numbered square is a song with no artwork of its own${coverUrl ? ': it shows the cover, dimmed' : ''}.`);
    for (const l of lines) box.append(el('p', l, 'ppp-mute'));
    // Typing redraws these two lines only (the whole section is not rebuilt on every key).
    titleIn.oninput = () => { t.textContent = titleIn.value.trim() || 'Untitled'; };
    byIn.oninput = () => { by.textContent = `${byIn.value.trim() || deps.who(deps.main())} · ${chosen.length} ${chosen.length === 1 ? 'song' : 'songs'}`; };
    coverIn.onchange = () => deps.changed();
    return box;
  }

  /** The "Release music" section. Null unless releases are open and a Stacks wallet is connected. */
  function fold(): HTMLElement[] | null {
    const main = deps.main();
    if (!enabled || !main) { if (mine) { mine = null; picked = []; later(); } return null; }
    const parts: HTMLElement[] = [el('p', 'Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.', 'ppp-mute')];
    if (mine && mine.for !== main) { mine = null; picked = []; heard.clear(); later(); }
    if (!mine) parts.push(button('Show the songs in your wallet', () => loadSongs(main), 'primary'));
    else if (mine.loading) parts.push(el('p', 'Reading your wallet…', 'ppp-cyan'));
    else if (mine.error) parts.push(el('p', mine.error, 'ppp-warn'), button('Try again', () => loadSongs(main)));
    else if (!mine.songs!.length) parts.push(el('p', 'No songs found in this wallet. A release is made by the wallet that holds its song masters.', 'ppp-mute'));
    else {
      parts.push(el('p', 'Tap your songs in the order they should play. Tap one again to take it out.', 'ppp-cyan'));
      const list = el('div', '', 'ppp-release-songs');
      for (const s of mine.songs!) {
        const at = picked.indexOf(s.id);
        const row = el('div', '', 'ppp-release-song' + (at >= 0 ? ' is-on' : ''));
        const hear = deps.audition.state(s.id);
        if (hear !== 'idle') heard.add(s.id);
        const play = button(hear === 'playing' ? '❚❚' : hear === 'loading' ? '…' : '▶', () => deps.audition.toggle(s.id), 'ppp-release-hear' + (hear === 'playing' ? ' is-on' : ''));
        play.setAttribute('aria-label', hear === 'playing' ? `Stop ${s.title}` : `Listen to ${s.title}`);
        play.title = hear === 'error' ? 'This song could not be played just now' : hear === 'playing' ? 'Stop' : 'Listen (free: it is your own song)';
        // Artwork is looked up for the songs you pick or listen to (a song is a big file); others show it if already known.
        const art = deps.art.song(s.id, at >= 0 || heard.has(s.id));
        const pick = button('', () => { picked = at >= 0 ? picked.filter((x) => x !== s.id) : [...picked, s.id]; deps.changed(); }, 'ppp-release-pick');
        pick.setAttribute('aria-pressed', String(at >= 0));
        pick.append(el('i', at >= 0 ? String(at + 1) : '+'), el('b', s.title), el('span', hear === 'error' ? 'could not play' : `${s.artist ? s.artist + ' · ' : ''}#${s.id}`, hear === 'error' ? 'ppp-warn' : ''));
        row.append(play, square(art || '', art === '' ? '♪' : '', ''), pick);
        list.append(row);
      }
      parts.push(list);
      if (mine.more) parts.push(el('p', 'This wallet holds a lot: only the first few hundred inscriptions were looked through.', 'ppp-mute'));
      if (!byIn.value && picked.length) byIn.value = mine.songs!.find((s) => s.id === picked[0])?.artist || '';
      const kind = picked.length === 0 ? 'release' : picked.length === 1 ? 'single' : picked.length <= 6 ? 'EP' : 'album';
      const go = button(picked.length ? `Sign and release this ${kind} · ${picked.length} ${picked.length === 1 ? 'song' : 'songs'}` : 'Pick at least one song', () => void release(main), 'primary');
      go.disabled = !picked.length || !!working;
      parts.push(titleIn, byIn, coverIn);
      if (picked.length) parts.push(preview(mine.songs!));
      parts.push(go);
    }
    if (working) parts.push(el('p', working, 'ppp-cyan'));
    if (note && !incoming) parts.push(el('p', note, /✓/.test(note) ? 'ppp-ok' : 'ppp-warn'));
    loadMade(main);
    if (made?.for === main && made.list.length) {
      parts.push(el('p', 'Your releases', 'ppp-featured__h'));
      for (const r of made.list) {
        const row = el('div', '', 'ppp-release-row');
        const t = el('span', '', 'ppp-release-row__t');
        const price = BigInt(/^\d{1,12}$/.test(r.price ?? '') ? r.price! : '0');
        const money = price > 0n ? ` · ${stxText(price)} STX · ${(r.sold ?? 0).toLocaleString()} sold` : ways.sales ? ' · free' : '';
        t.append(el('b', r.title), el('span', `${songsLine(r)} · added by ${r.added.toLocaleString()} ${r.added === 1 ? 'player' : 'players'}${money}`));
        row.append(t, copyButton('release-link:' + r.id, 'Copy link', () => linkOf(r.id), 'tiny', deps.changed));
        if (ways.sales) { const b = button('Price', () => toggle(r.id, 'price', price > 0n ? stxText(price) : ''), 'tiny'); b.setAttribute('aria-expanded', String(opened?.id === r.id && opened.what === 'price')); row.append(b); }
        if (ways.copies && deps.copies) { const b = button('Send copies', () => toggle(r.id, 'copies'), 'tiny'); b.setAttribute('aria-expanded', String(opened?.id === r.id && opened.what === 'copies')); row.append(b); }
        parts.push(row);
        if (opened?.id !== r.id) continue;
        const box = el('div', '', 'ppp-release-way');
        if (opened.what === 'price' && ways.sales) {
          const go = button('Sign this price', () => void setPrice(main, r), 'primary'); go.disabled = !!working;
          box.append(
            el('p', 'Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.', 'ppp-mute'),
            priceIn, go);
        } else if (opened.what === 'copies' && ways.copies && deps.copies) box.append(...deps.copies(main, { id: r.id, title: r.title }));
        if (box.childNodes.length) parts.push(box);
      }
    }
    return parts;
  }

  /** True while a release card, or the artist's picker, is on screen: found artwork should be drawn. */
  const wantsArt = () => enabled === true && ((!!incoming?.view && !incoming.dismissed) || (!!mine?.songs && !!deps.main()));
  // ---------------------------------------------------------------- the rack (rack.ts)
  /** Every album on this player's shelf, put away or not. */
  const all = (): ShelfItem[] => (enabled ? shelfNow() : []);
  /** Put away: an album on the shelf (hidden), or any other the player holds (the archive). Nothing is deleted. */
  const isArchived = (id: string) => archivedNow().has(id) || all().some((a) => a.id === id && a.hidden);
  const putAway = (id: string, away: boolean) => act(away ? 'hide' : 'show', id);
  const removeAlbum = (id: string) => act('remove', id);
  /** The server's answer to a copy given away (move.ts): this player's shelf as it now stands. */
  const gave = (albums: unknown, archivedIds: unknown) => {
    const p = deps.player().address;
    if (!p) return;
    keep(p, albums, true);
    if (Array.isArray(archivedIds)) keepArchived(p, archivedIds, true);
    deps.changed();
  };

  return { sync, albums, banner, manage, fold, wantsArt, enabled: () => enabled === true, all, isArchived, putAway, removeAlbum, gave, buyBox, buyState, owned, note: () => note, busy: () => shelfBusy };
}
