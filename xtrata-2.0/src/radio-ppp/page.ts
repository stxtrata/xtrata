/**
 * /radio pay-per-play panel. Mounts the listening wallet frame (its own origin) and walks the
 * listener through: create → link → deposit → approve → first paid play. Holds no key.
 */
import { StacksMainnet } from '@stacks/network';
import { WalletBridgeClient } from '../lib/wallet/passkey/bridge/client';
import { createWalletSessionStore } from '../lib/wallet/session';
import { requestStructuredSignature } from '../lib/wallet/structured-sign';
import { showContractCall, showStxTransfer } from '../lib/wallet/connect';
import { FungibleConditionCode, makeStandardSTXPostCondition, PostConditionMode } from '@stacks/transactions';
import { sharesArgs, splitArgs, type OrderView, type SplitView } from '../lib/music-releases/release';
import { costPerPlay, HOLDER_PAYMENT, RESERVE, stx, TARGET } from '../lib/listening-wallet/policy';
import { account, api, balance, broadcast, owner, transaction, validateSaved, verify } from '../radio-test-wallet/chain';
import { ARRIVAL_GRACE_MS, createPppController, OUT_OF_LIKES, TOP_UP_PLAYS, type GateConfig, type Snapshot } from './controller';
import { showSteps, stagesFor, stageOf, type StageView } from './stages';
import { findFunder } from '../lib/listening-wallet/funder';
import { readHistory } from '../lib/listening-wallet/ledger';
import { asSignedBackup } from '../lib/listening-wallet/backup';
import { hasInstalledStacksWallet } from '../lib/wallet/installed';
import { resolvePrimaryBnsName } from '../lib/bns/primary';
import { resolveBnsAddress } from '../lib/bns/resolver';
import { createNameCache } from '../lib/bns/name-cache';
import { radioArtist, radioTitle } from '../lib/radio/artist-credits.mjs';
import { createGifts } from './gifts';
import { hiddenTrack, listedTracks } from '../lib/listening-wallet/gift-players';
import { createShelf } from './shelf';
import { createAlbumView, type AlbumInput } from './album';
import { coverArt, onArt, peek, thumb } from './art';
import { createAudition } from './audition';
import { createAwardWalk, type AwardScreen } from './award-view';
import { createReleases } from './releases';
import { createReplace } from './replace';
import { createMove } from './move';
import { createUmbrella } from './umbrella';
import { createShop, type ShopEdition } from './shop';
import type { PlayerView } from '../lib/listening-wallet/gift-players';
import { copyButton, copyText } from './feedback';
import { condenseName, playerIdAddress, shortAddress } from './player-id';
import { createMasters } from './masters';
import { createRack, type RackAlbum } from './rack';
import { browserName, inAppBrowser, openInBrowserHref } from './in-app';
import { musicWalletOptions } from './connect-choice';
import { hasBannedWord, markPreviewed, newPreview, PLAIN_CHECKING, PLAIN_LABEL, PLAIN_NUDGE, plainLines, plainStop, previewedAlbums, previewLive, readNovice, stepPreview } from './novice';
import type { GiftStopReason } from './controller';
import { createWelcomeView, type WelcomeMode } from './welcome';
import { createRestockSheet, type RestockInput } from './restock-sheet';
import { buildSongs, createFindBox } from './find';
import { webkitOnly } from '../lib/listening-wallet/webkit';
import { isTierId, tierById, tierOfAmount, type Tier } from '../lib/listening-wallet/tiers';
import { AWARDS_DROP } from '../lib/listening-wallet/tx';
import { awardSeed } from '../lib/music-awards/record';
import { DEFAULT_INTRO_SONG, INTRO_MAX_MS, isSongId } from '../lib/listening-wallet/intro';
import { createInstall } from './install';

const root = document.getElementById('ppp');
if (root) start(root);

function start(root: HTMLElement) {
  const paidHost = document.documentElement.dataset.radioPaidOnly === 'true';
  const paidStatus = document.getElementById('paidRadioStatus');
  const sessionStore = createWalletSessionStore();
  const $ = (sel: string) => root.querySelector(sel) as HTMLElement;
  const frameWrap = $('.ppp-frame');
  /** What the controller says while the box waits for a tap inside it. */
  const BOX_ASKS = /in the listening wallet|One more passkey check|backup words in the box/;
  let lastAsk = '';
  /**
   * Bring the box into view: under You (switching tab if another one is showing), scrolled to the middle of the screen
   * unless it is already in full view, and flashed. `force`: scroll even when it is in view (a "Show me" tap).
   */
  function bringBox(force: boolean) {
    // Not drawn at all (another tab is showing): its home is under You. getClientRects also sees a fixed-position box.
    if (!frameWrap.getClientRects().length) window.dispatchEvent(new CustomEvent('xtrata:radio-panel'));
    requestAnimationFrame(() => {
      const r = frameWrap.getBoundingClientRect();
      const inView = r.height > 0 && r.top >= 0 && r.bottom <= (window.innerHeight || document.documentElement.clientHeight);
      if (force || !inView) frameWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
      frameWrap.classList.remove('ppp-flash'); void frameWrap.offsetWidth; frameWrap.classList.add('ppp-flash');
    });
  }
  let frame: HTMLIFrameElement | null = null;

  const json = async (url: string, init?: RequestInit) => {
    const r = await fetch(url, { cache: 'no-store', ...init, signal: AbortSignal.timeout(15000) });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(body?.error || `Request failed (${r.status}).`);
    return body;
  };

  const ppp = createPppController({
    now: Date.now,
    main: () => { const s = sessionStore.load(); return s.isConnected && s.network === 'mainnet' ? s.address : undefined; },
    config: (main) => json('/radio/listening-wallet/config?main=' + encodeURIComponent(main || '')) as Promise<GateConfig>,
    links: async (main) => (await json('/radio/listening-wallet/link?main=' + encodeURIComponent(main))).links ?? [],
    mainOf: async (listening) => {
      const r = (await json('/radio/listening-wallet/link?listening=' + encodeURIComponent(listening))).links as { listening: string; main: string }[] | undefined;
      return r?.find((l) => l.listening === listening)?.main ?? null;
    },
    saveLink: async (body) => { await json('/radio/listening-wallet/link', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); },
    bridge: async (origin) => {
      frame = document.createElement('iframe');
      frame.title = 'Xtrata listening wallet';
      // Cross-origin frames may use passkeys only when the parent grants it, to that exact origin.
      frame.setAttribute('allow', `publickey-credentials-get ${origin}; publickey-credentials-create ${origin}`);
      frame.referrerPolicy = 'no-referrer';
      const loaded = new Promise<void>((resolve, reject) => {
        frame!.addEventListener('load', () => resolve(), { once: true });
        setTimeout(() => reject(new Error('The listening wallet did not load.')), 15000);
      });
      frame.src = origin + '/';
      frameWrap.replaceChildren(frame);
      await loaded;
      // Interactive requests wait for the listener (up to 30 minutes) so a late confirm in the frame
      // is never signed and then dropped here. Everything else must answer quickly.
      const client = new WalletBridgeClient({ walletOrigin: origin, frame, timeoutMs: 30 * 60_000 });
      // Every request that shows a panel and waits for a tap belongs here: anything else is cut off after 10 seconds.
      const INTERACTIVE = new Set(['listening.unlock', 'listening.link', 'listening.prove', 'listening.backup', 'listening.signAward', 'listening.approveSession', 'listening.prepareReturn', 'listening.signEdition',
        'listening.signSendRecord', 'listening.signGive', 'listening.signEditionStatement', 'listening.signPurchase', 'listening.forget', 'listening.signListener', 'listening.signCompilation']);
      const request = <T,>(method: string, params?: unknown) => INTERACTIVE.has(method)
        ? client.request<T>(method as never, params)
        : Promise.race([
          client.request<T>(method as never, params),
          new Promise<T>((_, reject) => setTimeout(() => reject(new Error('The listening wallet is not answering.')), 10000))
        ]);
      // A frame blocked by its own headers still fires load; prove it answers before relying on it.
      await request('listening.status');
      return { request };
    },
    chain: {
      verify, balance, account, owner, broadcast, transaction,
      confirmedNonce: async (address) => {
        const a = await api(`/v2/accounts/${address}?proof=0`);
        if (!Number.isSafeInteger(a?.nonce) || a.nonce < 0) throw new Error('Malformed account data.');
        return BigInt(a.nonce);
      }
    },
    signWithMain: (main, data) => requestStructuredSignature({ ...data, network: 'mainnet', stxAddress: main }),
    deposit: (main, recipient, amount) => new Promise((resolve, reject) => showStxTransfer({
      recipient, amount: amount.toString(), memo: 'Xtrata listening wallet', stxAddress: main, network: new StacksMainnet(),
      appDetails: { name: 'Xtrata Radio · pay-per-play', icon: '/favicon.svg' },
      onFinish: (r) => resolve(r.txId || ''), onCancel: () => reject(new Error('Deposit cancelled. Nothing was sent.')), onError: reject
    })),
    validate: validateSaved,
    tabLock: (listening) => new Promise<boolean>((resolve) => {
      const locks = (navigator as any).locks;
      if (!locks?.request) { resolve(true); return; }
      void locks.request('xtrata-ppp:' + listening, { ifAvailable: true }, async (lock: unknown) => {
        resolve(!!lock);
        if (lock) await new Promise(() => {}); // held until this tab closes
      });
    }),
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* history is a convenience */ } }
    },
    changed: () => render(ppp.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (listening) => gifts.funder(listening, () => findFunder(listening, api), !!ppp.snapshot().gate?.gifts?.enabled),
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (player) => asSignedBackup((await json('/radio/listening-wallet/backup?player=' + encodeURIComponent(player)))?.backup),
      save: async (proof) => { await json('/radio/listening-wallet/backup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(proof) }); }
    },
    giftInfo: async (listening) => {
      const r = await json('/radio/gift/for?wallet=' + encodeURIComponent(listening));
      const g = r?.gift;
      if (!g) return null;
      if (typeof g.returnTo !== 'string' || typeof g.treasury !== 'string') throw new Error('Unreadable gift record.');
      // `drop` is what gives a player from the giveaway wall its class: carried through as the server said it (absent = not known).
      return { returnTo: g.returnTo, from: typeof g.from === 'string' ? g.from : null, source: String(g.source ?? ''), amount: String(g.amount ?? '0'), treasury: g.treasury, state: g.state === 'sending' ? 'sending' : 'arrived', player: g.player ?? null,
        ...(g.drop === 'players' || g.drop === null ? { drop: g.drop } : {}) };
    },
    // Music Hero awards: a failed request throws (shown as "can't check"), it is never read as "no award" or "no plays".
    awardStatus: async (player) => {
      const r = await json('/radio/awards/status?address=' + encodeURIComponent(player));
      if (typeof r?.state !== 'string') throw new Error('Unreadable award status.');
      return r;
    },
    awardName: async (player) => {
      const r = await json('/radio/awards/name?address=' + encodeURIComponent(player));
      if (r?.name !== null && typeof r?.name !== 'string') throw new Error('Unreadable name.');
      return r.name;
    },
    awardNote: async (player, name) => {
      const r = await json('/radio/awards/note', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ address: player, name }) });
      if (typeof r?.record !== 'string' || typeof r?.signature !== 'string' || !Number.isSafeInteger(r?.cls) || !Number.isSafeInteger(r?.number) || !Number.isSafeInteger(r?.plays)) throw new Error('Unreadable award note.');
      return { cls: r.cls, number: r.number, plays: r.plays, record: r.record, signature: r.signature, name: typeof r.name === 'string' ? r.name : null };
    },
    history: (listening, withOutgoing) => readHistory(listening, (path) => api(path), withOutgoing),
    likesChanged: () => { void (window as any).XtrataRadio?.refreshLikes?.(); },
    likeState: async (main, song) => {
      const r = await json('/radio/chain-likes?' + new URLSearchParams({ wallet: main, ids: String(song) }));
      const row = Array.isArray(r?.rows) ? r.rows.find((x: any) => x?.id === song) : null;
      if (!row || typeof row.liked !== 'boolean') throw new Error('Like state unavailable.');
      return { liked: row.liked, by: Array.isArray(row.by) ? row.by.filter((a: unknown) => typeof a === 'string') : row.liked ? [main] : [] };
    },
    likeSent: (song, liked) => window.dispatchEvent(new CustomEvent('xtrata:radio-like-sent', { detail: { song, liked } })),
    nameOf: (a) => nameOf(a) ?? undefined,
    likeConfirmed: (song, liked) => window.dispatchEvent(new CustomEvent('xtrata:radio-like-confirmed', { detail: { song, liked } })),
    likeFailed: (song) => window.dispatchEvent(new CustomEvent('xtrata:radio-like-failed', { detail: { song } }))
  });

  /** One STX transfer from the connected Stacks wallet (its own popup shows the amount, the recipient and the memo). */
  const payStx = (app: string, cancelled: string, main: string, recipient: string, amount: bigint, memo: string) => new Promise<string>((resolve, reject) => showStxTransfer({
    recipient, amount: amount.toString(), memo, stxAddress: main, network: new StacksMainnet(),
    appDetails: { name: app, icon: '/favicon.svg' },
    onFinish: (r) => resolve(r.txId || ''), onCancel: () => reject(new Error(cancelled)), onError: reject
  }));
  /**
   * An edition with plays included (claude/album-onboarding-sales-plan.md): one approval in the connected wallet calls the
   * public send-many contract, paying the artist their share and the buyer's new album wallet its plays, both or neither.
   * The wallet may send exactly the order's total and nothing else (post-condition, deny mode).
   */
  const paySplit = (main: string, o: OrderView) => new Promise<string>((resolve, reject) => {
    const contract = o.shares?.contract ?? o.split?.contract;
    if (!contract) { reject(new Error('That order is paid in one go to the artist.')); return; }
    const [contractAddress, contractName] = contract.split('.');
    showContractCall({
      contractAddress, contractName, functionName: 'send-many',
      // Paid per song: every holder's part, then the plays; plays included: the artist, then the plays.
      functionArgs: o.shares ? sharesArgs(o.shares, o.memo) : splitArgs({ ...(o.split as SplitView), memo: o.memo }),
      postConditionMode: PostConditionMode.Deny,
      postConditions: [makeStandardSTXPostCondition(main, FungibleConditionCode.Equal, BigInt(o.amount))],
      network: new StacksMainnet(), stxAddress: main,
      appDetails: { name: 'Xtrata Music · album', icon: '/favicon.svg' },
      onFinish: (r) => resolve(r.txId || ''), onCancel: () => reject(new Error('Payment cancelled. Nothing was sent.')), onError: reject
    });
  });
  /**
   * A free player waiting, on a device whose player was made BEFORE the giveaway (it was never a gift itself) and cannot
   * take this one: offer to claim it as a new, separate player. Not for a player that was a gift (one free player each),
   * not while a Stacks wallet is connected (that wallet's own player is the one shown), and only with a wallet box that
   * can do it. Everyone else keeps the one player they have.
   */
  const claimNewFor = (s: Snapshot): (() => void) | null =>
    (gifts.incomingStarter() && s.canAnother && s.hadGift === false && !s.main && !!s.listening && !s.createdHere && !s.brandNew
      && ['locked', 'ready', 'fund', 'over', 'link'].includes(s.step) && !s.busy
      ? () => void ppp.create({ quick: true, another: true }) : null);
  /** Replace the old player instead of keeping both: on offer to the same people, with a wallet box that can remove a player. */
  const replaceFor = (s: Snapshot): (() => void) | null => (claimNewFor(s) && s.canForget ? () => { replace.start(s); render(ppp.snapshot()); } : null);
  const replace = createReplace({
    json,
    unlock: () => void ppp.unlock(),
    returnAll: () => void ppp.returnFunds('all'),
    forget: () => ppp.forget(),
    backup: () => void ppp.backup(),
    keepBoth: (s) => claimNewFor(s),
    who: (address) => who(address),
    changed: () => render(ppp.snapshot()),
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ } }
    },
    dust: (s) => BigInt(s.gate?.limits.returnFee ?? '3000')
  });
  /** How a player is made from the claim screens: quick for a free player, and with a named passkey when it replaces an old one. */
  const createOpts = () => ({ quick: !!gifts.incomingStarter(), ...(replace.claiming() ? { another: true } : {}) });
  const gifts = createGifts({
    json,
    main: () => { const s = sessionStore.load(); return s.isConnected && s.network === 'mainnet' ? s.address : undefined; },
    pay: (main, recipient, amount, memo) => payStx('Xtrata Radio · gift', 'Gift cancelled. Nothing was sent.', main, recipient, amount, memo),
    sign: (main, data) => requestStructuredSignature({ ...data, network: 'mainnet', stxAddress: main }),
    giftSent: (txid, amount) => ppp.giftSent(txid, amount),
    claiming: (on) => ppp.giftClaiming(on),
    batchDays: () => ppp.snapshot().gate?.gifts?.batchDays,
    claimNew: (s) => claimNewFor(s),
    replaceOld: (s) => replaceFor(s),
    album: { bind: (slot) => ppp.bindAlbum(slot), arrived: async (slot, address, txid, amount) => { shelf.invalidate(); await ppp.albumArriving(slot, address, txid, amount); } },
    who: (address) => who(address),
    changed: () => render(ppp.snapshot()),
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ } }
    },
    now: Date.now
  });

  // An album (or Your player, slot 0) picked from the shelf or the search box. If it opened, the new look goes to Listen, where
  // the radio has already started it at its first song, or is still on it if it was open; if it could not (the player is
  // locked, say), the You screen is where the reason and the unlock are.
  const openFromShelf = (slot: number) => {
    void Promise.resolve(ppp.openAlbum(slot)).then(() => {
      if (!shelfInBrowse()) return;   // only the new look's Browse tab sends the listener on; the old panel stays where it is
      const s = ppp.snapshot();
      window.dispatchEvent(new CustomEvent(s.slot === slot && !s.error ? 'xtrata:radio-listen' : 'xtrata:radio-panel'));
    });
  };
  /** Tell the page whether there are albums to show, so Browse can offer "Your albums" (only when it changes). */
  let albumsAnnounced: boolean | undefined;
  const announceAlbums = (has: boolean) => {
    if (has === albumsAnnounced) return;
    albumsAnnounced = has;
    window.dispatchEvent(new CustomEvent('xtrata:radio-albums', { detail: { has } }));
  };
  // Masters (masters.ts): the songs this player holds the master of, on a tab of their own (public/radio.html #mastersBox).
  // Hearing one of your own songs in place (audition.ts), shared by releasing and the album-link screens.
  const audition = createAudition({
    changed: () => render(ppp.snapshot()),
    quiet: () => { const radio = (window as any).XtrataRadio; try { if (radio?.getState?.().playing) radio.playPause(); } catch { /* the radio is not there */ } }
  });
  const mastersMount = document.getElementById('mastersBox');
  const masters = mastersMount ? createMasters(mastersMount, {
    json, now: Date.now, changed: () => render(ppp.snapshot()),
    signEdition: (mode, content, terms) => ppp.signEdition(mode, content, terms),
    signStatement: (kind, content, note) => ppp.signEditionStatement(kind, content, note),
    show: (tab) => window.dispatchEvent(new CustomEvent(tab === 'you' ? 'xtrata:radio-panel' : 'xtrata:radio-masters-open')),
    // The wallets under this player (umbrella.ts, made further down: before then, not known yet).
    others: () => { try { return umbrella.otherWallets(); } catch { return null; } },
    who: (address) => { try { return who(address); } catch { return `${address.slice(0, 6)}…${address.slice(-4)}`; } },
    audition,
    // Release music with no songs under the player: Your wallets' walk, with a way back to Release music once the wallet is in.
    addWallet: () => {
      try {
        umbrella.addWallet({ label: 'Back to Release music', go: () => { window.dispatchEvent(new CustomEvent('xtrata:radio-release', { detail: { mode: 'new' } })); window.dispatchEvent(new CustomEvent('xtrata:radio-masters-open')); } });
      } catch { return; }
      const fold = root.querySelector('.ppp-umbrella') as HTMLDetailsElement | null;
      if (fold) fold.open = true;
      window.dispatchEvent(new CustomEvent('xtrata:radio-panel'));
      render(ppp.snapshot());
      requestAnimationFrame(() => fold?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
    },
    play: (id) => { (window as any).XtrataRadio?.playToken?.(id); window.dispatchEvent(new CustomEvent('xtrata:radio-listen')); }
  }) : null;
  window.addEventListener('xtrata:radio-release', (e) => masters?.open((e as CustomEvent).detail?.mode === 'list' ? 'list' : 'new'));
  { const cards = document.getElementById('youRel'), paid = root.querySelector('.ppp-paid'); if (cards && paid) paid.before(cards); }
  const shelf = createShelf({
    json,
    open: openFromShelf,
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ } }
    },
    now: Date.now,
    changed: () => render(ppp.snapshot()),
    archived: (id) => releases.isArchived(id)
  });

  // Album First (src/radio-ppp/album.ts): a listener who was sent an album sees a player, not this panel.
  // Off by default: an album opens inside the normal player (its tab, its plays left, its song list where Your Station
  // was). Switch the separate page on with `?albumpage=1` or localStorage `xtrata.radio.albumpage` = 1, to keep it
  // available for albums that bring a player of their own.
  // Novice mode (src/radio-ppp/novice.ts, docs/music/HANDBOOK.md): off by default. Plain wording on the main path, the
  // album page for anyone who arrives with an album, and (only with `?novice=preview`) one unpaid first song.
  const flagStore = {
    get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* a convenience */ } }
  };
  const novice = readNovice(location.search, flagStore);
  if (novice.on) document.documentElement.dataset.novice = novice.preview ? 'preview' : '1';
  /** Plain wording applies to a listener with no Stacks wallet in play; anyone who connected one keeps the classic page. */
  const plainFor = (s: Snapshot) => novice.on && s.solo;
  const albumPage = novice.on || (() => { try { return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem('xtrata.radio.albumpage') === '1'; } catch { return false; } })();
  const albumMount = albumPage ? document.getElementById('album') : null;
  const albumDeps = {
    radio: () => (window as any).XtrataRadio ?? null,
    topUp: (plays: number) => void ppp.topUpAlbum(plays),
    openPlayer: () => void ppp.openAlbum(0)
  };
  const albumView = albumMount ? createAlbumView(albumMount, albumDeps) : null;
  // Artists' releases, and the ones this player has added (releases.ts). Off unless the server says releases are open.
  const releases = createReleases({
    json,
    main: () => { const s = sessionStore.load(); return s.isConnected && s.network === 'mainnet' ? s.address : undefined; },
    sign: (main, data) => requestStructuredSignature({ ...data, network: 'mainnet', stxAddress: main }),
    signShelf: (action, release) => ppp.signShelf(action, release),
    pay: (main, recipient, amount, memo) => payStx('Xtrata Music · album', 'Payment cancelled. Nothing was sent.', main, recipient, amount, memo),
    paySplit,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => ppp.canPayFromPlayer(), balance: () => ppp.ownBalance(), fee: (o) => ppp.purchaseFee(o),
      pay: async (o, title) => {
        const fromShop = document.documentElement.getAttribute('data-tab') === 'shop';
        if (fromShop) window.dispatchEvent(new CustomEvent('xtrata:radio-panel'));
        try { return await ppp.payFromPlayer(o, title); }
        finally { if (fromShop) window.dispatchEvent(new CustomEvent('xtrata:radio-shop-open')); }
      }
    },
    album: { next: async (root) => Number((await json('/radio/gift/slots?root=' + encodeURIComponent(root)))?.next), bind: (slot) => ppp.bindAlbum(slot) },
    albumArrived: () => { shelf.invalidate(); render(ppp.snapshot()); },
    copies: (main, release) => gifts.copies(main, release, ppp.snapshot().gate?.radioUrl ?? null),
    player: () => { const s = ppp.snapshot(); const address = s.slot === 0 ? s.listening : s.root; return { address, unlocked: !!address && ['ready', 'fund', 'over', 'link'].includes(s.step) }; },
    open: (album) => openFeatured(album, true),
    who: (address) => who(address),
    art: { song: (id, ask) => (ask ? thumb(String(id)) || peek(String(id)) : peek(String(id))), cover: (id) => coverArt(id) },
    audition,
    changed: () => render(ppp.snapshot()),
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ } }
    },
    now: () => Date.now()
  });
  // Moving what this player holds to another player of the listener's (move.ts, claude/player-migration-plan.md).
  const move = createMove({
    json,
    player: () => { const s = ppp.snapshot(); const address = s.slot === 0 ? s.listening : s.root; return { address, unlocked: !!address && ['ready', 'fund', 'over', 'link'].includes(s.step) }; },
    record: () => { const a = ppp.snapshot().award; return a?.state === 'claimed' && a.holds === true && !a.sendTx && Number.isSafeInteger(a.inscription) ? a.inscription! : null; },
    copies: () => releases.all().filter((a) => Number.isSafeInteger(a.copy) && !!a.edition)
      .map((a) => ({ id: a.id, title: a.title, copy: a.copy!, plays: !!a.edition?.terms?.plays && a.edition.terms.plays !== '0' })),
    sendInscription: (id, to) => ppp.sendInscription(id, to),
    sent: () => ppp.sentInscriptions(),
    signGive: (release, to, shown) => ppp.signGive(release, to, shown),
    gave: (albums, archived) => releases.gave(albums, archived),
    returnTo: () => { const s = ppp.snapshot(); return s.returnToKind === 'chosen' ? s.returnTo : undefined; },
    linked: () => ppp.snapshot().linked,
    setReturnTo: (address) => ppp.setReturnAddress(address),
    busy: () => !!ppp.snapshot().busy,
    changed: () => render(ppp.snapshot()),
    explorer: (txid) => `https://explorer.hiro.so/txid/${txid}?chain=mainnet`,
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ } }
    }
  });
  // Other Stacks wallets under this player (umbrella.ts, claude/listener-umbrella-plan.md).
  const umbrella = createUmbrella({
    json,
    player: () => { const s = ppp.snapshot(); const root = s.slot === 0 ? s.listening : s.root; const unlocked = !!root && ['ready', 'fund', 'over', 'link'].includes(s.step); return { root, unlocked, canSign: unlocked && ppp.canListener() }; },
    hasStacksWallet: () => hasInstalledStacksWallet(),
    signWallet: (wallet, data) => requestStructuredSignature({ ...data, network: 'mainnet', stxAddress: wallet }),
    signListener: (action, wallet, name, issued) => ppp.signListener(action, wallet, name, issued),
    readOwn: () => ppp.listenerRead(),
    resolveName: async (name) => (await resolveBnsAddress({ name, network: 'mainnet' }))?.address ?? null,
    showBox: () => bringBox(true),
    nameOf: (address) => nameOf(address) ?? undefined,
    who: (address) => who(address),
    busy: () => !!ppp.snapshot().busy,
    changed: () => render(ppp.snapshot()),
    now: () => Date.now()
  });
  /** The albums a player shows: the ones every player comes loaded with, then the releases this player has added. */
  const loadedAlbums = (): PlayerView[] => { const seen = new Set(featured.map((p) => p.id)); return [...featured, ...releases.albums().filter((p) => !seen.has(p.id))].filter((p) => !releases.isArchived(p.id)); };
  // ---- the Music Hero award, one screen at a time (award-view.ts) ----
  const awardWalk = albumMount ? createAwardWalk(albumMount) : null;
  const AWARD_LATER = 'xtrata.radio.award.later.v1';
  let awardStage: AwardScreen = 'ready';
  /** The listener pressed Claim in this visit: the walk-through then carries on through "making" to "yours". */
  let awardEngaged = false;
  let awardLater = (() => { try { return Date.now() - Number(localStorage.getItem(AWARD_LATER) || 0) < 24 * 3600_000; } catch { return false; } })();
  let awardLinkedSeen = false;
  // The player's class from the giveaway (tiers.ts): Diamond, Gold, Silver, Bronze, Neon or Classic, decided by the plays
  // a free starter player was given. Shown every time the player loads: a badge on the panel, the page's trim
  // (`html[data-tier]`, public/radio.html) and a coloured record on the welcome screens. Remembered on the device so a
  // locked player still shows its colours before it is unlocked. Looks only: it changes nothing a player can do.
  const TIER_KEY = 'xtrata.radio.tier.v1';
  let tierNow: Tier | null = (() => { const v = flagStore.get(TIER_KEY); return isTierId(v) ? tierById(v) : null; })();
  // A lottery link from the giveaway page (`?mystery=1`): the gift screen does not say what the player holds.
  const mystery = (() => {
    try {
      if (new URLSearchParams(location.search).get('mystery') === '1') sessionStorage.setItem('xtrata.radio.mystery', '1');
      return sessionStorage.getItem('xtrata.radio.mystery') === '1';
    } catch { return false; }
  })();
  function syncTier(s: Snapshot) {
    // Known only while the listener's own player is open. Only a numbered free player from the giveaway wall has a
    // class (the server says so: `gift.drop`); any other player, gifted or not and however many plays it came with,
    // has none. While the server has not said either way (`drop` absent) what was known is kept.
    if (s.listening && s.slot === 0 && ['fund', 'ready', 'over'].includes(s.step) && !(s.gift && s.gift.drop === undefined)) {
      let next: Tier | null = null;
      try { next = s.gift && !s.gift.player && s.gift.drop === 'players' ? tierOfAmount(BigInt(s.gift.amount)) : null; } catch { next = null; }
      // A player that claimed its record and then sent it to someone else goes back to plain: the colours go with the record.
      if (s.award?.state === 'claimed' && s.award.holds === false) next = null;
      if ((next?.id ?? null) !== (tierNow?.id ?? null)) { tierNow = next; flagStore.set(TIER_KEY, next ? next.id : null); }
    }
    const root = document.documentElement;
    if (tierNow) root.dataset.tier = tierNow.id; else delete root.dataset.tier;
    const head = document.querySelector('#ppp .ppp-head h3');
    if (!head) return;
    let badge = head.querySelector('.ppp-tier') as HTMLElement | null;
    if (!tierNow) { badge?.remove(); return; }
    if (!badge) { badge = el('span', '', 'ppp-tier'); head.append(badge); }
    badge.dataset.tier = tierNow.id;
    badge.textContent = `${tierNow.mark} ${tierNow.name.toUpperCase()} PLAYER`;
    badge.title = `A ${tierNow.name} player from the Xtrata Music giveaway`;
  }

  // "Add to Home Screen" (install.ts): the button at the top of the radio. `standalone`: this IS the home-screen app.
  const standalone = (() => { try { return !!window.matchMedia?.('(display-mode: standalone)').matches || (navigator as any).standalone === true; } catch { return false; } })();
  const a2hs = document.getElementById('a2hs') as HTMLButtonElement | null;
  if (a2hs) createInstall({ button: a2hs, icon: '/radio/icons/app-192.png', mount: document.body, target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone }) });

  // ---- the intro song (src/lib/listening-wallet/intro.ts) ----
  // Someone claiming a free player from the wall hears one song from their first tap here, through making the passkey
  // and the minute their plays take to land. Once, as part of claiming: nothing here ever starts a song on a later visit.
  // Which song is the operator's setting; until the server answers, the built-in default stands.
  let introSong: number | null = novice.on ? DEFAULT_INTRO_SONG : null;
  let introOn = false, introAt = 0, introMark = '';
  if (novice.on) void json('/radio/giveaway/players/intro').then((r) => {
    const next = r && r.song === null ? null : isSongId(r?.song) ? r.song as number : introSong;
    if (next !== introSong && !introOn) { introSong = next; render(ppp.snapshot()); }
  }).catch(() => undefined);
  // The disc they picked on the wall (`?n=333`), to greet them with: kept for this tab only.
  const spotPicked = (() => {
    try {
      const n = Number(new URLSearchParams(location.search).get('n'));
      if (Number.isSafeInteger(n) && n >= 1 && n <= 100_000) sessionStorage.setItem('xtrata.radio.spot', String(n));
      const v = Number(sessionStorage.getItem('xtrata.radio.spot'));
      return Number.isSafeInteger(v) && v >= 1 ? v : null;
    } catch { return null; }
  })();
  /** The intro song is what the radio is on (or is still tuning to, for a few seconds after the tap). */
  const introLive = (s: Snapshot): boolean => {
    if (!introOn || introSong === null) return false;
    if (Date.now() - introAt > INTRO_MAX_MS || s.step === 'ready') { if (s.step !== 'ready') introOn = false; return false; }
    const st = (window as any).XtrataRadio?.getState?.();
    const playing = Number(st?.nowPlaying?.tokenId);
    if (Date.now() - introAt < 20_000 && !Number.isSafeInteger(playing)) return true; // still tuning to it
    if (playing !== introSong) { introOn = false; return false; }                    // it ended, or something else was put on
    return true;
  };
  /** The visitor's tap on "Play": the music starts in that same tap, before anything else is asked of them. */
  function startIntro() {
    const radio = (window as any).XtrataRadio;
    if (introSong === null || !radio?.playToken) return;
    introOn = true; introAt = Date.now();
    ppp.holdFirstPlay();
    render(ppp.snapshot());            // lifts "set up your player to listen" for this one song (syncGift), in this tap
    try { radio.playToken(introSong); } catch { introOn = false; }
  }
  /** What is sounding during the claim, for the welcome screens: the song, who it is by and its artwork. */
  const introNow = (): { title: string; artist: string; art: string; playing: boolean } | null => {
    if (!introOn || introSong === null) return null;
    const st = (window as any).XtrataRadio?.getState?.();
    const np = st?.nowPlaying && Number(st.nowPlaying.tokenId) === introSong ? st.nowPlaying : null;
    const known = titles.get(introSong);
    return { title: np?.title || known?.title || '', artist: np?.artist || known?.artist || '', art: `/radio/artwork?id=${introSong}`, playing: !!st?.playing };
  };

  // Novice mode's first screen (welcome.ts): a newcomer with no player and no album sees one short page and one button,
  // not the whole radio. Until the page knows who this is, a quiet holding screen stands in (never the radio flashing by).
  const welcome = novice.on && albumMount ? createWelcomeView(albumMount) : null;
  const welcomeSince = Date.now();
  let welcomeKnown = false;      // the first real answer about this visitor has arrived
  let welcomeLast: WelcomeMode | null = null;
  let welcomeFull = (() => { try { return sessionStorage.getItem('xtrata.radio.novice.full') === '1'; } catch { return false; } })();
  const showFull = () => { welcomeFull = true; try { sessionStorage.setItem('xtrata.radio.novice.full', '1'); } catch { /* this visit only anyway */ } render(ppp.snapshot()); };
  const welcomeMode = (s: Snapshot, albumActive: boolean): WelcomeMode | null => {
    if (!welcome || albumActive || welcomeFull) return null;
    const waiting = !s.gate || s.step === 'loading';
    if (!waiting) welcomeKnown = true;
    // Not known yet: hold, but never for long (a page that cannot reach the server must still show the radio).
    if (!welcomeKnown) return Date.now() - welcomeSince < 10_000 ? 'checking' : null;
    if (!plainFor(s)) return null;
    // Replacing an old player: its steps are in the player panel, so the welcome screens step aside until the claim itself.
    if (replace.active() && s.step !== 'intro') return null;
    if (s.step === 'intro' || s.step === 'unsupported') return gifts.incomingStarter() ? 'gift' : 'new';
    if (s.step === 'locked') return 'back';
    // The listener's own player (not an album), never played from on this device.
    const own = s.slot === 0 && !s.gift?.player;
    const fresh = own && !s.entries.some((e) => e.kind === 'play');
    if (s.step === 'fund' && fresh) return s.depositPending ? 'arriving' : 'empty';
    // The plays this page was waiting for have landed: one screen that says what the player is, then the radio. It
    // stays until the listener moves on, even though the intro song is paid for the moment the plays land.
    if (s.step === 'ready' && own && (welcomeLast === 'landed' || (welcomeLast === 'arriving' && (fresh || introOn)))) return 'landed';
    return s.step === 'loading' && welcomeLast !== 'checking' ? welcomeLast : null; // a check in between: stay where we were
  };
  let autoClaimTried = false;
  // iPhone and Safari cannot make a player inside the secure box: the whole tab goes to the box's own page for that and
  // comes back (frame/passkey.ts). So nothing is gained by a "Play" tap here first (the music would be cut off as the
  // tab leaves): the box is asked straight away, on arrival and again on the way back, and the music starts after.
  const topCreate = (() => { try { return webkitOnly(navigator.userAgent); } catch { return false; } })();
  function syncWelcome(s: Snapshot, albumActive: boolean, lines: HTMLElement[] = [], decided?: WelcomeMode | null) {
    if (!welcome) return;
    const mode = decided !== undefined ? decided : welcomeMode(s, albumActive);
    welcomeLast = mode;
    delete document.documentElement.dataset.noviceBoot; // public/radio.html held the page blank until here
    if (!mode) { welcome.render(null, albumActive); return; }
    const status = [...lines];
    if (mode === 'arriving' && s.arrival) status.push(arrivalBar(s.arrival));
    if (s.step === 'unsupported') status.push(el('p', 'This browser cannot make a player. Open this page in Safari or Chrome.', 'ppp-warn'));
    else if (s.error) status.push(el('p', s.error, 'ppp-warn'));
    const starter = mode === 'gift' ? gifts.incomingStarter() : null;
    // Arriving with a free player to claim: the visitor has already pressed "claim" on the page that sent them, so the
    // secure box is asked to offer its own button straight away instead of after a second, identical press here. Once
    // only: if they close the box, this screen's button is there to ask again. The box's own button and its wait are
    // untouched: making the passkey still takes the visitor's tap inside the box.
    // With an intro song the visitor's first tap here is "Play": it starts the music (a browser only lets sound start
    // from a tap on this page) and asks the box at the same moment, so nothing is asked for before that tap.
    if (starter && (introSong === null || topCreate) && !autoClaimTried && s.step === 'intro' && !s.busy && !s.armed && !s.error && !inApp) {
      autoClaimTried = true;
      void ppp.create({ quick: true, ...(replace.claiming() ? { another: true } : {}) });
    }
    welcome.render({
      mode, status, asking: !!s.busy || s.armed, busy: !!s.busy, canStart: (s.step === 'intro' || s.step === 'locked') && !inApp,
      plays: starter ? starter.plays : mode === 'landed' ? s.playsLeft : null, from: starter?.from ?? null,
      tier: tierNow, mystery, spot: spotPicked, installed: standalone,
      intro: starter && introSong !== null && !topCreate && (s.step === 'intro') ? { ready: true } : null,
      now: introNow(),
      albums: mode === 'landed' ? featured.map((p) => ({ title: p.title, by: p.subtitle, cover: coverArt(p.cover), run: () => { showFull(); openFeatured(p, true); } })) : [],
      claimNew: mode === 'back' ? claimNewFor(s) : null, replaceOld: mode === 'back' ? replaceFor(s) : null,
      start: () => { if (starter && introSong !== null && !topCreate) startIntro(); void ppp.create(createOpts()); }, unlock: () => void ppp.unlock(), returning: () => void ppp.unlock(true), restock: () => openRestock(),
      full: () => {
        // "Start listening" starts the music: it is the listener's own tap, and nothing is playing yet.
        const radio = (window as any).XtrataRadio;
        const begin = mode === 'landed' && !radio?.getState?.()?.playing;
        introOn = false; // the claim is over: from here the player is an ordinary one, and nothing starts by itself again
        showFull();
        if (begin) radio?.playPause?.();
      }
    });
  }
  if (welcome) setTimeout(() => { if (!welcomeKnown) render(ppp.snapshot()); }, 10_100);
  // A cover that was just found: the welcome screen's album rows and the strip above the wallet box draw again.
  onArt(() => { if (welcome?.showing() || document.documentElement.dataset.asking || releases.wantsArt()) render(ppp.snapshot()); });

  // "Add plays" (restock-sheet.ts): where every "out of plays" and "running low" leads. It always restocks the
  // listener's own player (the first wallet), which is also what tops up albums and pays for likes.
  const restockInput = (): RestockInput | null => {
    const s = ppp.snapshot();
    if (!['fund', 'ready', 'over'].includes(s.step)) return null;
    const mine = s.slot === 0 ? { address: s.listening, balance: s.balance } : { address: s.root, balance: s.likeFunds?.balance };
    if (!mine.address) return null;
    const own = s.slot === 0 ? s.entries : [];
    const paid = own.filter((e) => e.kind === 'play' && e.status === 'confirmed');
    return {
      playsLeft: mine.balance === undefined ? null : playsOf(mine.balance), balance: mine.balance, incoming: 0n,
      fee: BigInt(s.gate?.limits.playFee ?? '300'), address: mine.address, switches: s.gate?.restock ?? {}, backedUp: s.backedUp,
      done: paid.length ? { plays: paid.length, artists: new Set(paid.map((e) => e.recipient)).size, likes: own.filter((e) => e.kind === 'like' && e.status === 'confirmed' && e.liked).length } : null,
      arriving: s.slot === 0 ? s.depositPending : !!s.likeFunds?.pending
    };
  };
  const restock = createRestockSheet({
    input: restockInput,
    copyButton: (key, label, text, cls) => copyButton(key, label, text, cls, () => { render(ppp.snapshot()); })
  });
  /**
   * "Add plays" for a starter player whose passkey has had one check: the second check comes first, in the wallet box,
   * so nobody sends their own STX to a player that has not given the same wallet twice. Proven players open at once.
   */
  const openRestock = () => {
    if (!ppp.snapshot().unproven) { restock.open(); return; }
    void ppp.prove().then((ok) => { if (ok) restock.open(); });
  };

  // The open album's songs, with their artwork and the plays left, in the panel where "Your Station" is.
  const albumListMount = document.getElementById('albumList');
  const albumList = albumListMount ? createAlbumView(albumListMount, albumDeps, { list: true }) : null;
  // The album this device last had open, so a locked page (a reload, a new visit) still opens on it.
  const LAST_ALBUM_KEY = 'xtrata.radio.album.last.v1';
  type LastAlbum = { root: string; slot: number; player: PlayerView };
  const readLastAlbum = (): LastAlbum | null => {
    try {
      const v = JSON.parse(localStorage.getItem(LAST_ALBUM_KEY) || 'null');
      return v && typeof v.root === 'string' && Number.isSafeInteger(v.slot) && v.slot > 0 && v.player && Array.isArray(v.player.tracks) ? v : null;
    } catch { return null; }
  };
  let lastAlbumSaved = '';
  const saveLastAlbum = (a: LastAlbum) => {
    const text = JSON.stringify(a);
    if (text === lastAlbumSaved) return;
    lastAlbumSaved = text;
    try { localStorage.setItem(LAST_ALBUM_KEY, text); } catch { /* a convenience */ }
  };
  /** "Continue listening" on a locked album: once unlocked (on the same passkey), go straight back into that album. */
  let resumeAlbum: LastAlbum | null = null;

  // The radio's heart asks here first: the listening wallet signs the like when it can, for the main wallet.
  // Returns true when it takes the tap (any listener with a listening wallet here): it then toggles the
  // like itself and never opens the main-wallet page.
  (window as any).XtrataRadioLikeHandler = (d: { song: number; likedBy?: string[]; title?: string; artist?: string }) => {
    if (!d || !Number.isSafeInteger(d.song) || d.song < 0) return false;
    // The main listener wallet only matters once they use it: tapping the heart is when its funds come into it.
    if (ppp.snapshot().likeFunds?.album) likeTried = true;
    loadCatalogue();
    const n = songName(d.song, { title: d.title, artist: d.artist });
    return ppp.heart({ song: d.song, title: n.title || undefined, artist: n.artist || undefined, likedBy: Array.isArray(d.likedBy) ? d.likedBy : undefined });
  };

  // Passkey-only listeners have no Stacks wallet: the radio lists their likes under the listening address.
  // Only when the controller says it is running solo; a connected, invited wallet is always the identity.
  let identityShown: string | undefined;
  (window as any).XtrataRadioListeningIdentity = () => { const s = ppp.snapshot(); return s.solo && s.step !== 'off' && s.step !== 'elsewhere' ? s.listening : undefined; };
  const syncIdentity = (s: Snapshot) => {
    const now = (window as any).XtrataRadioListeningIdentity() as string | undefined;
    if (now === identityShown) return;
    identityShown = now;
    void (window as any).XtrataRadio?.refreshLikes?.();
  };

  // ---- albums every player comes loaded with (GET /radio/gift/featured, set by RADIO_FEATURED_PLAYERS) ----
  // They are playlists, not wallets: the listener's own player plays them from its own plays, and each play pays the
  // song's holder as any play does. Opening one hands it to the radio as its own band; the rest of the radio (FM,
  // LIKED, CHAIN) stays one tap away, because nothing is locked.
  let featured: PlayerView[] = [];
  let featuredAsked = 0, featuredKnown = false;
  let featuredOpen: PlayerView | null = null;
  const loadFeatured = (s: Snapshot) => {
    if (featuredKnown || !s.gate?.gifts?.enabled || Date.now() - featuredAsked < 60_000) return;
    featuredAsked = Date.now();
    json('/radio/gift/featured').then((r) => {
      featured = (Array.isArray(r?.players) ? r.players : []).filter((p: any) => p && typeof p.id === 'string' && typeof p.title === 'string' && Array.isArray(p.tracks) && p.tracks.length > 0).slice(0, 6);
      featuredKnown = true;
      if (featured.length) render(ppp.snapshot());
    }).catch(() => { /* asked again in a minute: no albums is not an error */ });
  };
  /** The loaded album the radio should be playing from: only in the listener's own player, never over an album wallet. */
  const featuredFor = (s: Snapshot): PlayerView | null =>
    featuredOpen && s.slot === 0 && !s.gift?.player && ['ready', 'fund', 'loading'].includes(s.step) ? featuredOpen : null;
  const openFeatured = (p: PlayerView | null, play = false) => {
    featuredOpen = p;
    render(ppp.snapshot());
    const first = p && play ? listedTracks(p)[0] : null;
    if (first) (window as any).XtrataRadio?.playToken?.(first.id);
  };

  // ---- the rack (rack.ts, claude/radio-album-rack-plan.md): every album in the player, like the shop's racks ----
  const albumById = new Map<string, PlayerView>();
  const rackAlbums = (): RackAlbum[] => {
    const s = ppp.snapshot();
    const out: RackAlbum[] = [];
    const seen = new Set<string>();
    const songs = (p: PlayerView) => listedTracks(p).map((t) => ({ id: t.id, title: t.title }));
    // The words printed in an edition (liner notes, a note per song): read when the case is open or the record out.
    const words = (a: { edition?: unknown } | undefined) => {
      const c = (a?.edition as { content?: { notes?: { liner?: unknown }; songNotes?: unknown } } | undefined)?.content;
      const liner = typeof c?.notes?.liner === 'string' && c.notes.liner ? c.notes.liner : '';
      const notes = Array.isArray(c?.songNotes) ? (c.songNotes as { id?: unknown; note?: unknown }[]).filter((x) => Number.isSafeInteger(x?.id) && typeof x?.note === 'string') : [];
      return { ...(liner ? { liner } : {}), ...(notes.length ? { songNotes: Object.fromEntries(notes.map((x) => [x.id as number, x.note as string])) } : {}) };
    };
    albumById.clear();
    const atHome = s.slot === 0 && !s.gift?.player;
    for (const p of featured) {
      seen.add(p.id); albumById.set(p.id, p);
      out.push({ key: 'f:' + p.id, id: p.id, title: p.title, by: p.subtitle, format: 'cd', songs: songs(p), removable: false, archived: releases.isArchived(p.id), playing: atHome && featuredOpen?.id === p.id });
    }
    // A copy bought with plays included lives in its own album wallet (below): shown there once, with its number and format.
    const inWallets = new Set(shelf.all().map((w) => w.player?.id).filter(Boolean));
    const fromShelf = new Map(releases.all().map((a) => [a.id, a]));
    for (const a of releases.all()) {
      if (seen.has(a.id) || inWallets.has(a.id)) continue;
      seen.add(a.id); albumById.set(a.id, a);
      const size = a.edition?.content?.size;
      out.push({
        key: 'r:' + a.id, id: a.id, title: a.title, by: a.subtitle || who(a.artist), format: a.edition?.content?.format === 'vinyl' ? 'vinyl' : 'cd', songs: songs(a), ...words(a),
        ...(a.copy ? { copy: size ? `No. ${a.copy} of ${size.toLocaleString()}` : `No. ${a.copy}` } : {}),
        removable: true, archived: releases.isArchived(a.id), playing: atHome && featuredOpen?.id === a.id
      });
    }
    for (const w of shelf.all()) {
      const p = w.player;
      if (!p) continue;
      albumById.set('s:' + w.slot, p);
      const bought = fromShelf.get(p.id), size = bought?.edition?.content?.size;
      out.push({
        key: 's:' + w.slot, id: p.id, title: p.title, by: p.subtitle, format: bought?.edition?.content?.format === 'vinyl' ? 'vinyl' : 'cd', songs: songs(p), ...words(bought),
        ...(bought?.copy ? { copy: size ? `No. ${bought.copy} of ${size.toLocaleString()}` : `No. ${bought.copy}` } : {}),
        removable: false, archived: releases.isArchived(p.id), playing: s.slot === w.slot
      });
    }
    return out;
  };
  const toListen = () => window.dispatchEvent(new CustomEvent('xtrata:radio-listen'));
  const playIn = (songId?: number) => { if (songId) (window as any).XtrataRadio?.playToken?.(songId); };
  const rack = createRack({
    albums: rackAlbums,
    songArt: (id) => thumb(String(id)) || peek(String(id)) || '',
    now: () => { const st = (window as any).XtrataRadio?.getState?.(); const id = Number(st?.nowPlaying?.tokenId); return { id: Number.isSafeInteger(id) ? id : null, playing: !!st?.playing }; },
    art: (a) => {
      const p = albumById.get(a.key.startsWith('s:') ? a.key : a.id);
      const first = p ? listedTracks(p)[0]?.id : undefined;
      return (p?.cover != null && coverArt(p.cover)) || (p?.cover != null ? thumb(String(p.cover)) : '') || (first ? thumb(String(first)) : '');
    },
    play: (a, songId) => {
      const s = ppp.snapshot();
      if (a.key.startsWith('s:')) {
        // An album in one of the player's numbered wallets: open that wallet (its own plays), then the song.
        const slot = Number(a.key.slice(2));
        if (s.slot === slot) { playIn(songId); toListen(); return; }
        void Promise.resolve(ppp.openAlbum(slot)).then(() => {
          const now = ppp.snapshot();
          if (now.slot !== slot || now.error) { window.dispatchEvent(new CustomEvent('xtrata:radio-panel')); return; }
          setTimeout(() => playIn(songId), 300);
          toListen();
        });
        return;
      }
      const p = albumById.get(a.id);
      if (!p) return;
      const go = () => {
        if (a.playing && !songId) { toListen(); return; }
        openFeatured(p, !songId);
        playIn(songId);
        toListen();
      };
      if (s.slot > 0) void Promise.resolve(ppp.openAlbum(0)).then(() => { if (ppp.snapshot().slot === 0) go(); });
      else go();
    },
    stop: (a) => { if (a.key.startsWith('s:')) void ppp.openAlbum(0); else openFeatured(null); },
    archive: (a, away) => void releases.putAway(a.id, away),
    remove: (a) => void releases.removeAlbum(a.id),
    note: () => releases.note(),
    busy: () => releases.busy()
  });

  // ---- the Shop tab (shop.ts, claude/radio-shop-tab-plan.md): artists' pressed editions, on shelves, to buy here ----
  const shopMount = document.getElementById('shopBox');
  const tabNow = () => document.documentElement.getAttribute('data-tab');
  let shopAsked = false;
  const shopView = shopMount ? createShop({
    json,
    who: (address) => who(address),
    coverArt: (e) => {
      const first = listedTracks(e)[0]?.id;
      return (e.cover != null && coverArt(e.cover)) || (e.cover != null ? thumb(String(e.cover)) : '') || (first ? thumb(String(first)) : '');
    },
    songArt: (id) => thumb(String(id)) || peek(String(id)) || '',
    now: () => { const st = (window as any).XtrataRadio?.getState?.(); const id = Number(st?.nowPlaying?.tokenId); return { id: Number.isSafeInteger(id) ? id : null, playing: !!st?.playing }; },
    playing: (e) => { const s = ppp.snapshot(); return s.slot === 0 && !s.gift?.player && featuredOpen?.id === e.id; },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (e: ShopEdition, songId?: number) => {
      const go = () => {
        if (!songId && featuredOpen?.id === e.id) { toListen(); return; }
        openFeatured(e, !songId);
        playIn(songId);
      };
      if (ppp.snapshot().slot > 0) void Promise.resolve(ppp.openAlbum(0)).then(() => { if (ppp.snapshot().slot === 0) go(); });
      else go();
    },
    stop: () => openFeatured(null),
    buyBox: (e) => releases.buyBox(e),
    buyState: () => releases.buyState(),
    owned: (id) => releases.owned(id),
    changed: () => render(ppp.snapshot()),
    walkUrl: 'https://xtrata.xyz/music/shop',
    store: {
      get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* best effort */ } }
    }
  }) : null;
  const renderShop = () => {
    if (!shopView || !shopMount) return;
    const r = shopView.render(tabNow() === 'shop');
    if (shopMount.firstChild !== r) shopMount.replaceChildren(r);
    // A link from the 3D shop opens straight onto its edition, on the Shop tab.
    if (shopView.wants() && tabNow() !== 'shop' && !shopAsked) { shopAsked = true; window.dispatchEvent(new CustomEvent('xtrata:radio-shop-open')); }
  };
  window.addEventListener('xtrata:radio-tab', () => render(ppp.snapshot()));
  // The Shop tab is there only where the shop can be bought from: here, with the player panel.
  if (shopView) document.querySelector('#browseSeg [data-t=shop]')?.removeAttribute('hidden');

  // ---- the free first song (only with `?novice=preview`) ----
  let preview = newPreview();
  /** The shared album the radio may play right now as a preview, worked out once per render. */
  let previewNow: PlayerView | null = null;
  const readPreview = (s: Snapshot): PlayerView | null => {
    const inc = novice.preview && !inApp && s.step === 'intro' ? gifts.incomingAlbum() : null;
    if (!inc) { preview = stepPreview(preview, { kind: 'withdraw' }); return null; }
    preview = stepPreview(preview, { kind: 'offer', album: inc.player.id, already: previewedAlbums(flagStore).includes(inc.player.id) });
    return previewLive(preview) ? inc.player : null;
  };
  /** Feed the preview what the radio reports; when it ends, remember that on this device and redraw. */
  const advancePreview = (ev: Parameters<typeof stepPreview>[1]) => {
    const before = preview.phase;
    preview = stepPreview(preview, ev);
    if (preview.phase === before) return;
    // Remembered from the moment it starts: a reload part-way through does not start the free song again.
    if (preview.album && (preview.phase === 'playing' || preview.phase === 'done')) markPreviewed(flagStore, preview.album);
    render(ppp.snapshot());
  };
  setInterval(() => { if (preview.phase === 'playing') advancePreview({ kind: 'tick', at: Date.now() }); }, 5000);

  // A gifted wallet's album becomes a band on the radio; when its paid plays run out the radio stops (no free mode).
  let giftPushed = '', stopPushed: string | null | undefined, lockPushed = false, waitPushed = false, samplePushed: boolean | undefined;
  const syncGift = (raw: Snapshot, s: Snapshot) => {
    const radio = (window as any).XtrataRadio;
    if (!radio?.setGiftPlayer || !radio?.setGiftStop) return; // pushed again at the next render, once the radio is there
    const gs = s.depositPending && raw.step === 'fund' && raw.giftStop?.reason === 'out' ? { reason: 'arriving', text: 'YOUR PLAYS ARE ARRIVING' } : raw.giftStop;
    // The free first song (novice preview): the shared album is handed to the radio before a player exists, and
    // nothing else may play. It is unpaid, once per album per device, and ends by itself (novice.ts, stepPreview).
    const pre = previewNow;
    // The intro song of someone claiming a new player: it may play before the player has its plays (its play is
    // queued and paid when they land), and only while it is that song.
    const intro = introLive(raw);
    const said = gs ? (plainFor(raw) ? plainStop(gs.reason as GiftStopReason, gs.text) : gs.text) : null;
    const reason = pre || intro ? null : said ?? (paidHost && (!raw.gate?.here || raw.step === 'off') ? 'PAID RADIO IS UNAVAILABLE' : null);
    // Whatever would have stopped the music now plays samples instead: the opening of every song (src/home/radio.js),
    // which is the sign that this player cannot pay right now. Two things still stop it outright: plays on their way
    // (they are seconds off, and the first song waits for them) and this player already playing in another tab.
    // The one-button welcome screens (welcome.ts) cover the radio and have music of their own to offer, so nothing
    // plays underneath them: there the radio is stopped outright, as before.
    const freshOwn = raw.slot === 0 && !raw.gift?.player && !raw.entries.some((e) => e.kind === 'play');
    const covered = !!welcome && !welcomeFull && plainFor(raw)
      && (raw.step === 'intro' || raw.step === 'unsupported' || raw.step === 'locked' || (raw.step === 'fund' && freshOwn));
    const hard = gs?.reason === 'arriving' || gs?.reason === 'tab' || covered;
    const sample = !!reason && !hard;
    const stop = sample ? null : reason;
    if (sample !== samplePushed) { radio.setSample?.(sample); samplePushed = sample; }
    if (stop && stop !== stopPushed) { radio.setGiftStop(stop); stopPushed = stop; }
    const p = raw.step === 'off' || raw.step === 'elsewhere' ? null : raw.gift?.player ?? pre ?? featuredFor(raw) ?? null;
    const id = p ? p.id + ':' + p.cover + ':' + p.tracks.map((t) => t.id).join(',') : '';
    if (id !== giftPushed) {
      radio.setGiftPlayer(p ? { id: p.id, title: p.title, subtitle: p.subtitle, tracks: listedTracks(p).map((t) => t.id), hidden: hiddenTrack(p)?.id ?? null, cover: p.cover } : null);
      giftPushed = id;
    }
    // Plays on their way (as the panel sees it): the radio says so, never "out of plays".
    if (stop !== stopPushed) { radio.setGiftStop(stop); stopPushed = stop; }
    // Plays on their way: the radio greys its controls and says so, instead of looking broken.
    const wait = !intro && gs?.reason === 'arriving';
    if (wait !== waitPushed) { radio.setGiftWait?.(wait); waitPushed = wait; }
    const lock = !!p && (!!pre || !!raw.albumLock?.locked);
    if (lock !== lockPushed) { radio.setGiftLock?.(lock); lockPushed = lock; }
    // Per-wallet song memory lasts only while this passkey stays unlocked on this page.
    if (['locked', 'intro', 'wrong-wallet', 'unsupported', 'connect', 'not-invited', 'off', 'elsewhere'].includes(raw.step)) radio.forgetWallets?.();
  };

  /** The listener has tapped a heart while an album is open: only then does the main listener wallet's balance matter. */
  let likeTried = false;
  /**
   * A new album wallet that holds nothing yet and has never played, just after it opened: its plays are on their way, not
   * missing. For ARRIVAL_GRACE_MS from the first time it is seen like this it reads as "arriving" (amber), never as
   * "out of plays" (red). Only if nothing has landed after that is it a real problem.
   */
  const firstEmpty = new Map<string, number>();
  const settling = (s: Snapshot): number | null => {
    // Never funded: empty, nothing played from it here, and either unused on-chain or made on this device just now.
    const fresh = s.step === 'fund' && !s.depositPending && !!s.gift && !!s.listening && s.balance === 0n
      && !s.entries.some((e) => e.kind === 'play') && (s.brandNew || s.createdHere);
    if (!fresh) return null;
    let since = firstEmpty.get(s.listening!);
    if (since === undefined) { since = Date.now(); firstEmpty.set(s.listening!, since); }
    return Date.now() - since < ARRIVAL_GRACE_MS ? since : null;
  };
  /** Never-played album wallet, past the grace, still empty: the plays really have not arrived. */
  const neverArrived = (s: Snapshot) => s.step === 'fund' && !s.depositPending && !!s.gift && s.balance === 0n
    && !s.entries.some((e) => e.kind === 'play') && !!s.listening && firstEmpty.has(s.listening);

  const short = (a?: string) => (a ? a.slice(0, 6) + '…' + a.slice(-4) : '');
  /** A balance as plays at today's play cost (after the return reserve). */
  const playsOf = (bal: bigint) => { const c = ppp.snapshot().playCost || 350n; return bal > RESERVE ? Number((bal - RESERVE) / c) : 0; };
  // Balances at a glance: 4 decimals (0.9924 STX); tiny amounts keep all 6 (0.000350).
  const stxShort = (v: bigint) => (Number(v) / 1e6).toFixed(v < 1000n ? 6 : 4);
  const ago = (t: number) => {
    const m = Math.round((Date.now() - t) / 60_000);
    return m < 1 ? 'now' : m < 60 ? `${m}m` : m < 1440 ? `${Math.round(m / 60)}h` : `${Math.round(m / 1440)}d`;
  };
  const explorer = (txid: string) => `https://explorer.hiro.so/txid/${txid}?chain=mainnet`;
  const el = (tag: string, text = '', cls = '') => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const button = (label: string, run: () => void, cls = '') => { const b = el('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.onclick = run; return b; };
  const link = (label: string, href: string) => { const a = el('a', label) as HTMLAnchorElement; a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };

  // The new look's You screen: who this player has paid lately, a receipt on each row. Plain words, no amounts.
  const PAID_FIRST = 6, PAID_MAX = 20;
  let paidMore = false, paidShowing = false;
  /** "just now", "5 min ago", "3 h ago", "2 days ago" (the old log says 5m, 3h, 2d). */
  const whenPlain = (t: number) => {
    const m = Math.round((Date.now() - t) / 60_000);
    return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} ${Math.round(m / 1440) === 1 ? 'day' : 'days'} ago`;
  };
  // Song artwork turns up in the background, one at a time: draw the list again when it does.
  onArt(() => { if (paidShowing) render(ppp.snapshot()); });

  let lastStage: StageView | null = null;
  // radio.xtrata.xyz/radio#give (the homepage's "Send someone a wallet") opens the gift section once it is there.
  let wantGive = location.hash === '#give';
  if (wantGive) history.replaceState(null, '', location.pathname + location.search);
  let walletShown = false; // the listener opened the resting wallet box
  // BNS names (e.g. jim.btc), looked up once per address per page view. A wallet with a name is shown by that
  // name wherever its address would be; without one (or while the lookup runs) the short address stands in.
  const names = createNameCache((address) => resolvePrimaryBnsName({ address, network: 'mainnet' }), () => render(ppp.snapshot()));
  const nameOf = (address?: string) => names.get(address);
  const inApp = inAppBrowser(navigator.userAgent);
  /** "Open in Safari" for a visitor inside an app's built-in browser, carrying a waiting gift code with them. */
  const openElsewhere = (app: string, code: string | null): HTMLElement[] => {
    const ua = navigator.userAgent, browser = browserName(ua);
    const url = `${location.origin}${location.pathname}${code ? `#gift=${code}` : ''}`;
    const out: HTMLElement[] = [el('p', `You are in ${app}'s built-in browser, where passkeys often do not work. Open this page in ${browser} to make your ${novice.on ? 'player' : 'listening wallet'}${code ? (novice.on ? ' and open your gift' : ' and claim your gift') : ''}.`, 'ppp-warn')];
    const row = el('div', '', 'ppp-open-row'); // not .ppp-actions: the panel refills the first element with that class
    const href = openInBrowserHref(url, ua);
    if (href) { const a = el('a', `Open in ${browser}`, 'primary ppp-open-in') as HTMLAnchorElement; a.href = href; a.dataset.homeAction = 'radio:open-in-browser'; row.append(a); }
    row.append(copyButton('copy-page-link', 'Copy link', () => url, href ? '' : 'primary', () => render(ppp.snapshot())));
    out.push(row, el('p', `If that does not open ${browser}, use ${app}'s menu (••• or ⋮) and choose "Open in ${browser === 'your browser' ? 'browser' : browser}", or paste the copied link there.`, 'ppp-mute'));
    return out;
  };
  const who = (address?: string) => nameOf(address) ?? short(address);
  /** Up to two wallets, then "and N more". */
  const whoList = (addresses: string[]) => addresses.slice(0, 2).map(who).join(' and ') + (addresses.length > 2 ? ` and ${addresses.length - 2} more` : '');
  type Shown = Snapshot['entries'][number] & { title?: string; artist?: string };
  // Song names exactly as the radio shows them: its catalogue, then the radio's own title and artist
  // overrides (artist-credits), then what was playing when the entry was made.
  const catalogue = new Map<number, { title?: string; artist?: string }>();
  let catalogueAsked = false;
  const placeholder = (t?: string) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
  const loadCatalogue = () => {
    if (catalogueAsked) return;
    catalogueAsked = true;
    fetch('/radio/counts?range=all&chainLikes=0', { cache: 'no-store', signal: AbortSignal.timeout(20000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        for (const t of Array.isArray(data?.tracks) ? data.tracks : []) {
          const id = Number(t?.id);
          if (Number.isSafeInteger(id)) catalogue.set(id, { title: typeof t.title === 'string' ? t.title : undefined, artist: typeof t.artist === 'string' ? t.artist : undefined });
        }
        render(ppp.snapshot());
      })
      .catch(() => { catalogueAsked = false; /* names fall back to what was stored; try again later */ });
  };
  const songName = (id: number, stored?: { title?: string; artist?: string }) => {
    const c = catalogue.get(id);
    const title = radioTitle(id, [c?.title, stored?.title].find((t) => !placeholder(t)) || '');
    const artist = radioArtist(id, c?.artist || stored?.artist || '');
    return { title, artist };
  };
  const songLabel = (e: Shown) => {
    const { title, artist } = songName(e.song, e);
    return title ? `“${title}”${artist ? ` — ${artist}` : ''}` : `Song #${e.song}${artist ? ` — ${artist}` : ''}`;
  };
  const STATUS_CLASS: Record<string, string> = { confirmed: 'ppp-ok', pending: 'ppp-warn', signed: 'ppp-warn', unknown: 'ppp-warn', prepared: 'ppp-warn', failed: 'ppp-bad', cancelled: 'ppp-mute' };
  const STATUS_TEXT: Record<string, string> = { confirmed: 'confirmed', pending: 'confirming', signed: 'sending', unknown: 'checking', prepared: 'preparing', failed: 'failed', cancelled: 'cancelled' };

  /** One-word state for the header pill, coloured by how things stand. */
  function statePill(s: Snapshot): [string, string] {
    if (['elsewhere', 'connect', 'not-invited', 'unsupported', 'loading'].includes(s.step)) return ['', ''];
    if (s.step === 'wrong-wallet') return ['WRONG WALLET', 'warn'];
    if (s.step === 'over') return ['TOO MUCH', 'bad'];
    if (s.step === 'locked') return ['LOCKED', 'mute'];
    if (s.step === 'intro' || s.step === 'link') return ['', '']; // the SETUP HELPER badge says it
    if (s.step === 'fund') return s.depositPending ? ['ON ITS WAY', 'warn'] : s.entries.length ? ['NO PLAYS', 'bad'] : ['ADD PLAYS', 'warn'];
    return s.payingOn && s.session && s.session.playsLeft > 0 ? ['ON', 'ok'] : ['OFF', 'mute'];
  }

  function fact(label: string, value: string, cls = '', extra?: HTMLElement) {
    const dt = el('dt', label), dd = el('dd', value, cls);
    if (extra) dd.append(' ', extra);
    return [dt, dd];
  }

  // The top bar button: pay-per-play's next step or live state, always in reach. Browsers only allow
  // the passkey from a tap inside the wallet box, so it brings that box into view, ready to tap.
  const top = document.getElementById('ppp-top') as HTMLButtonElement | null;
  const focusPanel = () => {
    // The radio page's tabs (public/radio.html) show the panel first: it lives under "You".
    window.dispatchEvent(new CustomEvent('xtrata:radio-panel'));
    const target = frameWrap.hidden || frameWrap.classList.contains('ppp-frame--rest') ? root : frameWrap;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    root.classList.remove('ppp-flash'); void root.offsetWidth; root.classList.add('ppp-flash');
  };
  /** Straight to the Stacks wallet chooser (Xverse, Leather), skipping the Xtrata Music Wallet pop-up. */
  const connectStacks = () => {
    const direct = (window as any).XtrataRadioConnectStacks as (() => void) | undefined;
    if (direct) direct(); else (document.getElementById('radio-wallet-connect') as HTMLButtonElement | null)?.click();
  };
  /** The next step, from the top bar or a nudge: connect, open the pay-per-play radio, or unlock. */
  const go = () => {
    const s = ppp.snapshot();
    if (s.step === 'connect' || s.step === 'wrong-wallet') { connectStacks(); return; }
    if (s.step === 'elsewhere' && s.gate?.radioUrl) { location.href = s.gate.radioUrl; return; }
    if (s.step === 'locked' && !s.armed && !s.busy) void ppp.unlock();
    if (s.step === 'ready' && s.giftStop?.reason === 'off' && !s.busy) void ppp.switchOn();
    // Out of plays with no Stacks wallet to deposit from: straight to "Add plays".
    if (s.step === 'fund' && s.solo && !s.depositPending && !s.busy) { openRestock(); return; }
    focusPanel();
  };
  if (top) top.onclick = go;

  /**
   * A button that pays from the main wallet. While a linked listening wallet runs on its own (no Stacks wallet
   * connected) there is nothing to pay from yet, so the button connects that wallet first.
   */
  const fromMain = (s: Snapshot, label: string, run: () => void, cls = '') =>
    s.standIn && !s.mainConnected ? button(`Connect ${who(s.standIn)} to add STX`, connectStacks, cls) : button(label, run, cls);
  /** Open the device's listening wallet for `main` without its Stacks wallet, then bring the passkey tap into view. */
  const openLinked = (main: string) => { void ppp.useLinked(main).then(() => focusPanel()); };
  /**
   * The connect pop-up (src/radio-likes/wallet.ts asks for it before opening the Stacks wallet chooser):
   * Xtrata Music Wallet rows first (connect-choice.ts), then Xverse or Leather. Resolves 'stacks' to carry on to the
   * Stacks chooser, 'music' once an Xtrata Music Wallet has been started here, or null if the visitor closed it.
   * Where no Xtrata Music Wallet can be offered it resolves 'stacks' straight away, so nothing changes there.
   */
  let chooserOpen: Promise<'stacks' | 'music' | null> | null = null;
  const chooseConnect = (): Promise<'stacks' | 'music' | null> => {
    const options = musicWalletOptions(ppp.snapshot(), who);
    if (!options.length) return Promise.resolve('stacks');
    if (chooserOpen) return chooserOpen;
    chooserOpen = new Promise((resolve) => {
      const dialog = el('dialog', '', 'ppp-connect') as HTMLDialogElement;
      dialog.setAttribute('aria-labelledby', 'ppp-connect-title');
      let picked: 'stacks' | 'music' | null = null;
      const close = (choice: 'stacks' | 'music' | null) => { picked = choice; dialog.close(); };
      dialog.addEventListener('close', () => { dialog.remove(); chooserOpen = null; resolve(picked); });
      dialog.addEventListener('click', (e) => { if (e.target === dialog) close(null); }); // tap outside the card
      const row = (title: string, detail: string, cls: string, run: () => void, disabled = false) => {
        const b = el('button', '', 'ppp-connect__opt ' + cls) as HTMLButtonElement;
        b.type = 'button'; b.disabled = disabled; b.onclick = run;
        b.append(el('b', title), el('span', detail));
        return b;
      };
      const head = el('h2', 'Connect to Xtrata Music', 'ppp-connect__title'); head.id = 'ppp-connect-title';
      const rows = options.map((option) => row(option.label, option.detail, 'is-music', () => {
        close('music');
        if (option.action === 'linked' && option.main) { openLinked(option.main); return; }
        // Ask again at the tap: the wallet box may have answered since the pop-up opened.
        const now = musicWalletOptions(ppp.snapshot(), who).find((o) => o.action !== 'linked');
        if (now?.action === 'create') void ppp.create();
        else if (now?.action === 'unlock') void ppp.unlock();
        // The passkey prompt is a tap inside the wallet box, so bring it into view.
        focusPanel();
      }, !!option.disabled));
      const stacks = row('Xverse or Leather', 'If you already use one.', 'is-stacks', () => close('stacks'));
      const cancel = button('Cancel', () => close(null), 'quiet ppp-connect__cancel');
      dialog.append(head, ...rows, stacks, cancel);
      document.body.appendChild(dialog);
      dialog.showModal();
      rows.find((b) => !b.disabled)?.focus();
    });
    return chooserOpen;
  };
  (window as any).XtrataRadioConnectChooser = chooseConnect;
  // The player's own address at the top of every screen, by its BNS name when it has one. A tap copies the full
  // address. Hidden until there is a player on this device (and on the free radio, where there is none to show).
  const idChip = document.getElementById('playerId') as HTMLButtonElement | null;
  let idCopied = 0, idShown = '';
  if (idChip) idChip.onclick = async () => {
    const address = idChip.dataset.address;
    if (!address) return;
    const ok = await copyText(address);
    idCopied = Date.now();
    idChip.classList.toggle('is-copied', ok);
    idChip.querySelector('.who-t')!.textContent = ok ? 'Copied ✓' : 'Copy failed';
    setTimeout(() => { if (Date.now() - idCopied >= 1400) { idChip.classList.remove('is-copied'); idShown = ''; renderId(ppp.snapshot()); } }, 1500);
  };
  function renderId(s: Snapshot) {
    if (!idChip) return;
    const address = playerIdAddress(s);
    idChip.hidden = !address;
    if (!address) { delete idChip.dataset.address; idShown = ''; return; }
    if (Date.now() - idCopied < 1400) return; // "Copied ✓" stays up for a moment
    const name = nameOf(address);
    const label = name ? condenseName(name) : shortAddress(address);
    if (label + address === idShown) return;
    idShown = label + address;
    idChip.dataset.address = address;
    idChip.classList.toggle('is-name', !!name);
    idChip.querySelector('.who-t')!.textContent = label;
    const about = `Your player${name ? ` · ${name}` : ''} · ${address}. Tap to copy the address.`;
    idChip.title = about;
    idChip.setAttribute('aria-label', about);
  }
  function renderTop(s: Snapshot) {
    renderId(s);
    if (!top) return;
    const set = (text: string, tone: string, title: string) => {
      top.hidden = false;
      top.className = 'ppp-top' + (tone ? ' is-' + tone : '');
      top.replaceChildren(el('span', '', 'dot'), document.createTextNode(text));
      top.title = title;
    };
    // "left" is dropped on a narrow screen (CSS), so the address beside it has room.
    const setPlays = (n: number) => {
      set('', 'on', 'Every play counts for the song’s owner');
      const t = el('span'); t.append(`${n.toLocaleString()} plays`, el('span', ' left', 'ppp-top-left'));
      top.append(t);
    };
    const left = s.session ? Math.min(s.session.playsLeft, s.playsLeft) : 0;
    switch (s.step) {
      case 'off': case 'not-invited': case 'unsupported': top.hidden = true; return;
      case 'elsewhere': return set('Xtrata Music', 'quiet', 'Open Xtrata Music');
      case 'connect': top.hidden = true; return; // "Connect wallet" sits right beside it
      case 'intro': return set('Set up your player', '', 'Create a passkey listening wallet');
      case 'wrong-wallet': return set(`Connect ${who(s.linked)}`, 'warn', `This device's listening wallet belongs to ${who(s.linked)}. Connect that wallet to pay artists or like songs.`);
      case 'locked': return set('Unlock', '', 'One tap with your face or fingerprint');
      case 'link': return set('Finish setup', 'warn', 'Link the listening wallet to your main wallet');
      case 'fund': return s.depositPending ? set('Plays on their way', 'quiet', 'Plays start by themselves when they land')
        : set(s.entries.some((e) => e.kind === 'play') ? 'No plays left · add plays' : 'Add plays', 'warn', 'Add plays to keep listening');
      // Over 1 STX: a player with backup words is asked to back up first (that lifts the limit); an older one to return the extra.
      case 'over': return s.phrase ? set('Back up your player', 'warn', 'Write down your 24 backup words to hold more than 1 STX and keep playing')
        : set('Too much in your player', 'warn', 'Return the extra to keep counting plays');
      case 'loading': return set('Xtrata Music', 'quiet', 'Checking your player');
      case 'ready':
        return s.payingOn && left > 0 && !s.giftStop
          ? setPlays(left)
          : set('Plays off · switch on', 'off', 'Plays are switched off');
    }
  }

  // The whole radio dresses for it (public/radio.html): gold trim and a lit ON AIR lamp while it
  // pays artists, drab with small orange nudges while it does not. Pages without the hooks ignore it.
  const nudge = document.getElementById('pppNudge');
  const onair = document.getElementById('onair');
  nudge?.querySelector('button')?.addEventListener('click', () => go());
  const NOT_PAYING: Partial<Record<Snapshot['step'], string>> = {
    connect: 'Connect your player to hear whole songs',
    intro: 'Set up your player to hear whole songs',
    locked: 'Unlock your player to hear whole songs',
    'wrong-wallet': 'Switch wallets to hear whole songs',
    link: 'Finish setup to hear whole songs',
    fund: 'Previews only: no plays left',
    over: 'Return the excess to hear whole songs',
    ready: 'Music support is paused'
  };
  const NUDGE_ACTION: Partial<Record<Snapshot['step'], string>> = {
    elsewhere: 'Open', connect: 'Connect', 'wrong-wallet': 'Switch wallet', intro: 'Set up', locked: 'Unlock',
    link: 'Finish setup', fund: 'Add plays', over: 'Fix it', ready: 'Switch on'
  };
  // Someone here with no player at all (they followed a link to the radio): while free players are being given
  // away, one card leads straight to them (public/players.html). Asked once; if the answer cannot be read the card
  // stays hidden rather than promise players that may not be there.
  const claim = document.getElementById('claimCard');
  let wallAsked = false, wallFree = 0, wallTotal = 0;
  function renderClaim(s: Snapshot) {
    if (!claim) return;
    const cold = (s.step === 'intro' || s.step === 'connect' || s.step === 'elsewhere') && !s.gift;
    if (cold && !wallAsked) {
      wallAsked = true;
      void json('/radio/giveaway/players').then((w) => {
        if (w?.state !== 'open' || typeof w.free !== 'number' || typeof w.total !== 'number' || w.free <= 0) return;
        wallFree = w.free; wallTotal = w.total; renderClaim(ppp.snapshot());
      }).catch(() => undefined);
    }
    claim.hidden = !(cold && wallFree > 0);
    const count = claim.querySelector('.claim-n');
    if (count && wallFree > 0) count.textContent = `${wallFree.toLocaleString()} of ${wallTotal.toLocaleString()} left`;
  }
  // The "You" screen of the radio page: one line on whether this player is connected to Xtrata Music right now.
  const youStatus = document.getElementById('youStatus');
  function renderYou(s: Snapshot) {
    if (!youStatus || s.step === 'loading') return;
    const left = s.session ? Math.min(s.session.playsLeft, s.playsLeft) : 0;
    const on = s.step === 'ready' && s.payingOn && left > 0 && !s.giftStop;
    const none = s.step === 'intro' || s.step === 'connect' || s.step === 'elsewhere';
    youStatus.dataset.on = on ? '1' : '0';
    // (The two lines are a <b> and a <span> side by side: never a span that wraps the <b>, which this would wipe.)
    const line1 = youStatus.querySelector('b'), line2 = youStatus.querySelector('.you-status__t > span');
    if (!line1 || !line2) return;
    line1.textContent = on ? 'Connected to Xtrata Music' : none ? 'No player connected' : 'Your player is not connected';
    line2.textContent = on ? 'Every play goes to the artist, and your likes are saved.'
      : none ? 'Connect a player to play songs and pay the artists you listen to.'
      : s.step === 'locked' ? 'Unlock it below to carry on listening.' : 'See below for what it needs.';
  }
  function renderMode(s: Snapshot) {
    if (s.step === 'loading') return; // keep the last look while it checks
    const left = s.session ? Math.min(s.session.playsLeft, s.playsLeft) : 0;
    const paying = s.step === 'ready' && s.payingOn && left > 0 && !s.giftStop;
    // Funds already on their way (a deposit or a gift): nothing has gone wrong, so no "artists unpaid" warning.
    const waiting = s.step === 'fund' && s.depositPending;
    // The free player (this page on the main site, where nothing is paid): not a warning, an invitation, so no drab
    // "artists unpaid" look and no orange: the radio keeps its normal look and a friendly note says what this is.
    const free = s.step === 'elsewhere' && !paidHost;
    const warning = paying || waiting || free ? '' : NOT_PAYING[s.step] ?? '';
    const mode = paying ? 'on' : free ? 'free' : warning ? 'off' : '';
    if (mode) document.documentElement.dataset.ppp = mode;
    else delete document.documentElement.dataset.ppp;
    if (onair) {
      onair.hidden = !mode || mode === 'free';
      onair.querySelector('.onair-sub')!.textContent = paying ? `${left.toLocaleString()} plays left` : 'Plays off';
    }
    if (nudge) {
      nudge.hidden = mode !== 'off' && mode !== 'free';
      nudge.classList.toggle('is-free', mode === 'free');
      if (mode === 'free') {
        nudge.querySelector('.nudge-t')!.textContent = 'You’re on the free player';
        nudge.querySelector('.nudge-s')!.textContent = 'This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.';
        nudge.querySelector('button')!.textContent = 'Get a player';
      } else if (mode === 'off') {
        nudge.querySelector('.nudge-t')!.textContent = warning;
        nudge.querySelector('.nudge-s')!.textContent = plainFor(s) && s.step === 'intro' ? PLAIN_NUDGE : 'Until then you hear the first 30 seconds of each song.';
        nudge.querySelector('button')!.textContent = NUDGE_ACTION[s.step] ?? 'Start';
      }
    }
  }

  /**
   * Passkey-only: where returns go. Defaults to the address that funded the wallet; this lets the
   * listener name a different one (an exchange funder, a wrong sender, their own wallet). The wallet
   * box shows the full address again and asks for confirmation before anything is sent.
   */
  let pickDraft = ''; // survives the panel re-rendering while the listener types
  /**
   * "Move to another player" (move.ts): a fold of its own under "This device", for the open player only. Its body is
   * drawn only while it is open (it reads what the player holds), and its address field is kept across redraws.
   */
  function renderMove(s: Snapshot) {
    let fold = root.querySelector('.ppp-move') as HTMLDetailsElement | null;
    if (!fold) {
      const wallets = root.querySelector('.ppp-wallets');
      if (!wallets) return;
      fold = document.createElement('details');
      fold.className = 'ppp-fold ppp-move';
      fold.append(el('summary', '⇄ Move to another player'), el('div', '', 'ppp-move-body'));
      wallets.after(fold);
    }
    fold.ontoggle ??= () => render(ppp.snapshot());
    const shown = s.slot === 0 && !!s.listening && ['ready', 'fund', 'over', 'link'].includes(s.step);
    fold.hidden = !shown;
    if (!shown) return;
    const body = fold.querySelector('.ppp-move-body') as HTMLElement;
    const out = move.body(fold.open);
    // Never pull the address field out from under someone typing in it.
    if (body.contains(document.activeElement) && document.activeElement?.tagName === 'INPUT') return;
    body.replaceChildren(...(out ?? []));
  }
  /** "Your wallets" (umbrella.ts): its own section right under "This device", before "Move to another player". */
  function renderUmbrella(s: Snapshot) {
    let fold = root.querySelector('.ppp-umbrella') as HTMLDetailsElement | null;
    if (!fold) {
      const folds = root.querySelector('.ppp-folds');
      if (!folds) return;
      fold = document.createElement('details');
      fold.className = 'ppp-fold ppp-umbrella';
      fold.append(el('summary', '👥 Your wallets'), el('div', '', 'ppp-umbrella-body'));
      // Management first: Your wallets (then Collaborations) lead the folds; device and help folds follow.
      folds.prepend(fold);
    }
    // The walk stays open while it runs, even across a redraw of the page.
    if (umbrella.walking()) fold.open = true;
    fold.ontoggle ??= () => render(ppp.snapshot());
    const shown = s.slot === 0 && !!s.listening && ['ready', 'fund', 'over', 'link'].includes(s.step);
    fold.hidden = !shown;
    if (!shown) return;
    const body = fold.querySelector('.ppp-umbrella-body') as HTMLElement;
    const out = umbrella.body(fold.open);
    const sum = umbrella.summary();
    (fold.querySelector('summary') as HTMLElement).textContent = '👥 Your wallets' + (sum ? ' · ' + sum : '');
    // Never pull an address field out from under someone typing in it.
    const a = document.activeElement as HTMLInputElement | null;
    if (a && body.contains(a) && a.tagName === 'INPUT' && a.type === 'text') return;
    body.replaceChildren(...(out ?? []));
  }
  /**
   * Collaborations (claude/listener-umbrella-plan.md, stage 4b): releases made with other artists, each song's holder
   * signing their own permission. Not built yet: its place in You is kept, so the layout does not change when it comes.
   */
  function renderCollab(s: Snapshot) {
    let fold = root.querySelector('.ppp-collab') as HTMLDetailsElement | null;
    if (!fold) {
      const after = root.querySelector('.ppp-umbrella');
      if (!after) return;
      fold = document.createElement('details');
      fold.className = 'ppp-fold ppp-collab';
      const body = el('div', '', 'ppp-umbrella-body');
      body.append(
        el('p', 'Coming soon: invite other artists to a release with you. You set it all up (songs, format, copies, price), each artist signs to let their songs in, and it goes on sale once everyone has. Each sale is split equally by song.', 'ppp-mute'),
        el('p', 'Proposals other artists send you will wait here for you to accept or decline.', 'ppp-mute')
      );
      fold.append(el('summary', '🤝 Collaborations · coming soon'), body);
      after.after(fold);
    }
    fold.hidden = !(s.slot === 0 && !!s.listening && ['ready', 'fund', 'over', 'link'].includes(s.step));
  }
  function returnPicker(s: Snapshot): HTMLElement {
    const box = el('div', '', 'ppp-pick');
    if (s.funderMultiple && s.returnToKind === 'funder')
      box.append(el('p', 'More than one address has sent funds. Returns go to the first. Choose another below if that is not right.', 'ppp-warn'));
    if (s.returnToKind === 'funder')
      box.append(el('p', 'If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.', 'ppp-mute'));
    const input = el('input') as HTMLInputElement;
    input.type = 'text'; input.placeholder = 'SP… address to send returns to'; input.autocomplete = 'off'; input.spellcheck = false;
    input.setAttribute('aria-label', 'Address to return funds to');
    input.value = pickDraft;
    input.oninput = () => { pickDraft = input.value; };
    const set = button(s.returnToKind === 'chosen' ? 'Change address' : 'Use this address', () => { ppp.setReturnAddress(input.value); pickDraft = ''; }, 'tiny');
    box.append(input, ' ', set);
    if (s.returnToKind === 'chosen') box.append(' ', button('Back to the funder', () => ppp.clearReturnAddress(), 'tiny'));
    return box;
  }
  const WALLET_TIP = 'Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.';
  function walletTip(): HTMLElement {
    const p = el('p', WALLET_TIP + ' ', 'ppp-mute');
    p.append(link('Xverse', 'https://www.xverse.app/download'), ' · ', link('Leather', 'https://leather.io/install-extension'));
    return p;
  }

  // The header's wallet bar says "Wallet not connected / Connect wallet". For a visitor using a passkey
  // listening wallet with no Stacks wallet, that contradicts what they just made, so it is told to say
  // what they have and offer a Stacks wallet as an optional extra (src/radio-likes/wallet.ts).
  // Extensions can inject late, so ask again a few times.
  let headerMark = '';
  const syncHeader = (s: Snapshot) => {
    const root = document.documentElement;
    const mark = s.solo && !s.main ? (s.listening ? short(s.listening) : 'new') : '';
    const installed = hasInstalledStacksWallet() ? '1' : '';
    // A linked listening wallet used without its Stacks wallet: the top bar says whose it is.
    const as = s.standIn && !s.mainConnected ? who(s.standIn) : '';
    if (`${mark}|${installed}|${as}` === headerMark) return;
    headerMark = `${mark}|${installed}|${as}`;
    if (mark) root.dataset.pppSolo = mark; else delete root.dataset.pppSolo;
    if (as) root.dataset.pppAs = as; else delete root.dataset.pppAs;
    if (installed) root.dataset.pppWalletInstalled = installed; else delete root.dataset.pppWalletInstalled;
    window.dispatchEvent(new Event('xtrata:ppp-header'));
  };
  for (const ms of [1500, 4000, 9000]) setTimeout(() => render(ppp.snapshot()), ms);

  /** Add plays to the open album from Your player: one tap per amount, greyed out when Your player cannot cover it. */
  function topUpAlbumRow(s: Snapshot, cls = ''): HTMLElement {
    const box = el('div', '', 'ppp-topup');
    const mine = myPlays(s);
    box.append(el('span', 'Add plays from Your player: ', 'ppp-mute'));
    for (const plays of TOP_UP_PLAYS) {
      const b = button(`+${plays.toLocaleString()}`, () => void ppp.topUpAlbum(plays), cls) as HTMLButtonElement;
      b.disabled = mine === undefined || mine < plays || s.depositPending || !!s.busy;
      box.append(b);
    }
    if (mine !== undefined && mine < TOP_UP_PLAYS[0]) box.append(el('p', 'Your player needs plays first (switch to Your player above).', 'ppp-mute'));
    return box;
  }
  /** Plays Your player (the first wallet) can move into an album: it keeps its reserve and the move's network fee. */
  const myPlays = (s: Snapshot): number | undefined => {
    const bal = s.likeFunds?.balance;
    if (bal === undefined || !s.playCost) return undefined;
    const room = bal - RESERVE - 6_000n;
    return room > 0n ? Number(room / s.playCost) : 0;
  };

  /**
   * An album wallet is open and the main listener wallet that signs likes is empty. That is normal for someone who was
   * sent an album: the album plays without it. So nothing is said until they tap a heart; then a calm amber note with the
   * address, a copy button and (with a main wallet connected) a one-tap top-up. It sits under everything else.
   */
  function likeFundsBanner(s: Snapshot): HTMLElement[] {
    const f = s.likeFunds;
    if (!f || !f.album || (!f.low && !f.pending)) return [];
    if (!f.low) likeTried = false; // funded: the next time it runs dry it waits for a heart again
    if (f.low && !likeTried) return [];
    const box = el('div', '', 'ppp-pick ppp-lowbox');
    if (!f.low) {
      if (!f.txid) return [];
      const p = el('p', 'Top-up for liking songs is on its way. ', 'ppp-warn');
      if (f.txid) p.append(link('View', explorer(f.txid)));
      box.append(p);
      return [box];
    }
    box.append(el('p', '♥ Liking songs needs a little STX', 'ppp-warn ppp-lowtitle'));
    box.append(el('p', 'Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.'));
    box.append(el('p', f.address, 'ppp-addr-full'));
    const row = el('div', '', 'ppp-open-row'); // not .ppp-actions: the panel refills the first element with that class
    row.append(copyButton('copy-likes-address', 'Copy address', () => f.address, 'primary', () => render(ppp.snapshot())));
    if (f.main && !s.solo) {
      const room = TARGET - (f.balance ?? 0n);
      if (room > 0n) row.append(fromMain(s, `Pay ${stx(room)} STX from my wallet`, () => void ppp.topUpLikes(), 'primary'));
    }
    box.append(row);
    box.append(el('p', 'Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.', 'ppp-mute'));
    return [box];
  }

  /**
   * "Something is happening, just wait": a progress bar over the usual minute, then a calm moving bar. Never red,
   * never a warning. The bar and its seconds are kept fresh by `tickArrival` without redrawing the panel.
   */
  const arrivalBar = (a: NonNullable<Snapshot['arrival']>): HTMLElement => {
    const box = el('div', '', 'ppp-wait');
    box.dataset.since = String(a.since);
    box.dataset.grace = String(a.graceMs);
    box.setAttribute('role', 'progressbar');
    box.setAttribute('aria-label', 'Your plays are arriving');
    const text = el('p', '', 'ppp-wait-t'), track = el('div', '', 'ppp-wait-track');
    track.append(el('div', '', 'ppp-wait-fill'));
    box.append(text, track);
    paintArrival(box);
    return box;
  };
  function paintArrival(box: HTMLElement) {
    const since = Number(box.dataset.since), grace = Number(box.dataset.grace) || 60_000;
    const elapsed = Math.max(0, Date.now() - since);
    const fill = box.querySelector('.ppp-wait-fill') as HTMLElement, text = box.querySelector('.ppp-wait-t') as HTMLElement;
    if (elapsed < grace) {
      const left = Math.ceil((grace - elapsed) / 1000);
      fill.style.width = Math.max(4, Math.min(95, (elapsed / grace) * 100)).toFixed(0) + '%';
      text.textContent = `Loading your plays · ${left}s`;
      box.classList.remove('is-long');
      box.setAttribute('aria-valuenow', String(Math.round((elapsed / grace) * 100)));
    } else {
      fill.style.width = '';
      text.textContent = 'Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.';
      box.classList.add('is-long');
      box.removeAttribute('aria-valuenow');
    }
  }
  // Keeps the countdown moving, and re-reads the state now and then so the wait ends by itself once the plays land.
  let arrivalTicks = 0;
  setInterval(() => {
    const bars = document.querySelectorAll<HTMLElement>('.ppp-wait');
    if (!bars.length) { arrivalTicks = 0; return; }
    bars.forEach(paintArrival);
    if (++arrivalTicks % 10 === 0) render(ppp.snapshot());
  }, 1000);

  /**
   * Phones show one column. While there is something to set up (make or unlock the passkey, link, a gift link waiting)
   * the panel goes to the top, where the tap is. Once there is music (playing, or plays on their way) the player comes
   * first and the panel sits under it. CSS order only (public/radio.html): the wallet box never moves, so never reloads.
   */
  let firstShown: boolean | null = null;
  function syncOrder(s: Snapshot) {
    if (s.step === 'loading' && firstShown !== null) return; // keep the last layout while it checks
    const setup = ['intro', 'locked', 'link', 'connect', 'wrong-wallet', 'unsupported'].includes(s.step);
    const first = setup || !!s.busy || s.armed || (!!gifts.pendingCode() && !['ready', 'fund', 'over'].includes(s.step));
    if (first === firstShown) return;
    firstShown = first;
    if (first) document.documentElement.dataset.pppFirst = '1';
    else delete document.documentElement.dataset.pppFirst;
  }

  function render(raw: Snapshot) {
    releases.sync();
    // "Continue listening" unlocked the same passkey: go back into the album it had open. Another passkey: stay put.
    if (resumeAlbum && ['ready', 'fund', 'over'].includes(raw.step) && !raw.busy) {
      const back = resumeAlbum;
      resumeAlbum = null;
      if (raw.root === back.root && raw.slot !== back.slot) void ppp.openAlbum(back.slot);
    }
    // A gift being claimed or sent to this wallet is money on its way: the panel and the radio say "on its way",
    // never "no funds · artists unpaid" (which reads as if something went wrong). The gift code sees the real state.
    const giftWait = gifts.inProgress(raw);
    const settleSince = settling(raw);
    const s: Snapshot = giftWait && raw.step === 'fund' ? { ...raw, depositPending: true }
      : settleSince !== null ? { ...raw, depositPending: true, arrival: { since: settleSince, graceMs: ARRIVAL_GRACE_MS } }
      : raw;
    // A like refused only because the main listener wallet is empty is a note, not an error: the album is still playing.
    const softError = s.error === OUT_OF_LIKES;
    syncIdentity(s);
    loadFeatured(raw);
    syncTier(raw);
    previewNow = readPreview(raw);
    syncGift(raw, s);
    syncOrder(s);
    syncHeader(s);
    // The gift banner can start the claim while it draws, and the claim redraws everything as "on its way". Stop here
    // rather than paint this older, not-yet-waiting picture over it.
    if (!giftWait && gifts.inProgress(raw)) return;
    renderTop(s);
    masters?.render(playerIdAddress(s));
    renderShop();
    renderMode(s);
    renderClaim(s);
    renderYou(s);
    if (paidHost && paidStatus) {
      paidStatus.hidden = !['off', 'elsewhere', 'loading'].includes(s.step);
      paidStatus.textContent = s.step === 'loading' || !s.gate ? (novice.on ? PLAIN_CHECKING : 'Checking your listening wallet…') : novice.on ? 'Xtrata Music is unavailable here. Reload to check again.' : 'Paid radio is unavailable. Reload to check again.';
    }
    root.hidden = s.step === 'off';
    if (root.hidden) { syncWelcome(s, false); return; }
    const [pill, tone] = statePill(s);
    const pillEl = $('.ppp-state');
    pillEl.textContent = pill;
    pillEl.className = 'ppp-state' + (tone ? ' ppp-state--' + tone : '');
    pillEl.hidden = !pill;
    // The wallet box sits right under the current step. It opens while it is asking for a tap
    // (an approval or the one-tap unlock) and otherwise rests closed, with a toggle to look inside.
    const asking = !!s.busy || s.armed;
    // Nothing to look at in a resting box before a wallet exists (or while it loads).
    const showFrame = !['elsewhere', 'connect', 'wrong-wallet', 'not-invited', 'unsupported', 'off'].includes(s.step)
      && (asking || !['intro', 'loading'].includes(s.step));
    frameWrap.hidden = !showFrame;
    frameWrap.classList.toggle('ppp-frame--rest', !asking && !walletShown);
    // A request that waits for a tap in the box (confirm, check, backup words): light the box up, and the first time
    // each one asks, bring it into view. It can sit far from the button that started it (claude/listener-umbrella-plan.md).
    const ask = s.busy && BOX_ASKS.test(s.busy) ? s.busy : '';
    frameWrap.classList.toggle('ppp-frame--ask', !!ask);
    if (ask && ask !== lastAsk) requestAnimationFrame(() => bringBox(false));
    lastAsk = ask;
    // The label only shows while the box is open; "Show listening wallet box" lives in the fold.
    const label = $('.ppp-frame-label');
    label.hidden = true; // the wallet box speaks for itself

    // Four steps, shown only during first-time setup. Once set up the panel is one line and a button.
    const stage = stageOf(s) ?? lastStage; // loading keeps the last known stage
    lastStage = stage;
    // Once any wallet on this device has played, a further one (an album) is not first-time setup: no steps.
    const HEARD_KEY = 'xtrata.radio.ppp.heard.v1';
    const deviceHeard = (() => { try { return localStorage.getItem(HEARD_KEY) === '1'; } catch { return false; } })();
    if (!deviceHeard && s.entries.some((e) => e.kind === 'play')) { try { localStorage.setItem(HEARD_KEY, '1'); } catch { /* a convenience */ } }
    const heard = deviceHeard || (s.slot > 0 && ((s.likeFunds?.balance ?? 0n) > 0n || shelf.count() > 1));
    const plain = plainFor(s);
    // Novice mode has no setup track: its steps name things a newcomer does not need (a wallet, 1 STX).
    const setup = !plain && showSteps({ ...s, heard }, stage);
    $('.ppp-badge').hidden = !setup;
    const progress = $('.ppp-steps'), caption = $('.ppp-stage');
    progress.hidden = caption.hidden = !setup;
    if (stage && setup) {
      progress.replaceChildren(...stagesFor(s.solo).map((label, i) => {
        const li = el('li', '', i < stage.at ? 'done' : i === stage.at ? (stage.blocked ? 'now blocked' : 'now') : '');
        li.append(el('span', i < stage.at ? '✓' : String(i + 1), 'n'), label);
        if (i === stage.at) li.setAttribute('aria-current', 'step');
        return li;
      }));
      caption.textContent = stage.caption;
      caption.className = 'ppp-stage ' + (stage.at >= stagesFor(s.solo).length ? 'ppp-ok' : stage.blocked ? 'ppp-bad' : 'ppp-cyan');
    }

    // Labelled facts: who is who, and what the wallet holds.
    const facts = $('.ppp-facts');
    const rows: HTMLElement[] = [];
    if (s.main && s.gate?.here && !s.solo) rows.push(...fact('Your wallet', who(s.main), 'ppp-addr-short'));
    // The listening address is the identity only for a passkey-only listener. For anyone linked to a main
    // wallet it is plumbing (needed to fund it), so it comes after who they are and is labelled as technical.
    const listeningRow = () => {
      if (!s.listening) return;
      const copy = copyButton('copy-listening', 'Copy', () => s.listening || '', 'tiny', () => render(ppp.snapshot()));
      rows.push(...fact(s.slot > 0 ? 'Album wallet' : s.linked ? 'Your player (technical)' : 'Your player wallet', short(s.listening), 'ppp-addr-short', copy));
    };
    if (!s.linked) listeningRow();
    // Which main wallet this listening wallet serves: its likes and paid plays count for that wallet.
    if (s.listening && s.step !== 'intro') {
      // A main name chosen under "Your wallets" takes the credit (stage 2); returns still go only to the linked wallet.
      const chosen = (() => { try { return umbrella.chosenMain(); } catch { return undefined; } })();
      if (s.linked && chosen && chosen !== s.linked) {
        rows.push(...fact('Credited to', `${who(chosen)} · plays, likes and awards (your main name)`, 'ppp-ok'));
        rows.push(...fact('Returns go to', `${who(s.linked)} · your linked wallet`, s.linked === s.main || s.solo ? 'ppp-ok' : 'ppp-warn'));
        listeningRow();
      } else if (s.linked) {
        rows.push(...fact('Credited to', `${who(s.linked)} · plays, likes and returns`, s.linked === s.main || s.solo ? 'ppp-ok' : 'ppp-warn'));
        listeningRow();
      } else if (s.solo) {
        if (s.creditedTo) rows.push(...fact('Credited to', `${who(s.creditedTo)} · plays and likes`, 'ppp-ok'));
        // Passkey-only: returns go back where the money came from, unless the listener chose another address.
        const where = s.gift ? 'to whoever it came from: the unused gift to the sender, your own top-ups to you'
          : s.returnTo
          ? `${who(s.returnTo)} · ${s.returnToKind === 'chosen' ? 'chosen by you' : 'sent the first funds'}`
          : s.funderState === 'failed' ? 'could not check who funded it right now' : 'set when it is funded';
        rows.push(...fact('Returns go to', s.gift ? where : s.returnTo && !nameOf(s.returnTo) ? where.replace(short(s.returnTo), s.returnTo) : where, s.returnTo && !s.gift ? 'ppp-addr-full' : 'ppp-mute'));
      } else rows.push(...fact('Linked to', 'not linked yet', 'ppp-warn'));
    }
    if (s.linkedListening.length && s.gate?.here) {
      const list = s.linkedListening.map((a) => short(a) + (a === s.listening ? ' (this one)' : '')).join(', ');
      rows.push(...fact(s.linkedListening.length === 1 ? 'Listening wallet linked to you' : 'Listening wallets linked to you', list, 'ppp-addr-short'));
    }
    if (s.balance !== undefined && ['fund', 'ready', 'over'].includes(s.step)) {
      const tone = s.step === 'fund' && s.depositPending ? 'ppp-mute' : s.balanceState === 'ok' ? 'ppp-ok' : s.balanceState === 'low' ? 'ppp-warn' : 'ppp-bad';
      rows.push(...fact('Balance', `${stx(s.balance)} STX · about ${s.playsLeft.toLocaleString()} plays`, tone));
    }
    const last = (s.entries as Shown[]).find((e) => e.kind === 'play');
    if (last) loadCatalogue();
    if (last) rows.push(...fact('Last paid song', `${songLabel(last)} → ${who(last.recipient)}`, STATUS_CLASS[last.status] || ''));
    facts.replaceChildren(...rows);
    facts.hidden = !rows.length;

    // `key`: the one or two lines a newcomer needs now, shown at the top. `lines`: everything else,
    // folded under "More about this step".
    const key: HTMLElement[] = [];
    const lines: HTMLElement[] = [];
    const actions: HTMLElement[] = [];
    const more: HTMLElement[] = []; // quieter buttons, in the fold
    const cost = costPerPlay(BigInt(s.gate?.limits.playFee ?? '300'));
    const payLine = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${stx(HOLDER_PAYMENT)} STX to the song holder, plus a ${stx(cost - HOLDER_PAYMENT)} STX network fee.`;
    const busy = !!s.busy;

    switch (s.step) {
      case 'elsewhere': {
        key.push(el('p', 'Pay artists as you listen.'));
        if (s.gate?.radioUrl) { const p = el('p'); p.append(link('Open the pay-per-play radio →', s.gate.radioUrl)); key.push(p); }
        lines.push(el('p', 'Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet.'));
        break;
      }
      case 'connect':
        if (s.linked) {
          // This device has a listening wallet for a Stacks wallet: connect it to keep paying. Any other wallet gets its own.
          const mine = [s.linked, ...s.others];
          key.push(el('p', mine.length > 1
            ? `This device has listening wallets for ${whoList(mine)}.`
            : `This device has a listening wallet for ${who(s.linked)}.`));
          lines.push(el('p', 'Open it with your passkey, or connect a different Stacks wallet to set up a separate player.'));
          mine.slice(0, 3).forEach((m, i) => actions.push(button(`Open ${who(m)}`, () => openLinked(m), i === 0 ? 'primary' : '')));
        } else {
          key.push(el('p', 'Connect your wallet to pay artists as you listen.'));
          lines.push(el('p', 'Every payment is recorded on-chain.'));
        }
        break;
      case 'wrong-wallet':
        // Only with a wallet box older than one-listening-wallet-per-address (it cannot offer this address its own).
        key.push(el('p', `This device's listening wallet belongs to ${who(s.linked)}. Connect that wallet to pay artists or like songs.`, 'ppp-warn'));
        lines.push(el('p', `You are connected as ${who(s.main)}. Switch to the linked wallet to continue listening.`));
        lines.push(el('p', 'The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.', 'ppp-mute'));
        actions.push(button('Switch wallet', connectStacks, 'primary'));
        break;
      case 'not-invited':
        key.push(el('p', 'Paid radio access is unavailable for this wallet.', 'ppp-mute'));
        break;
      case 'unsupported':
        key.push(el('p', 'Needs a passkey this browser cannot make. Try Chrome or Safari.', 'ppp-warn'));
        break;
      case 'intro':
        key.push(el('p', 'Every play counts for the song’s owner, on-chain.'));
        lines.push(el('p', payLine));
        lines.push(el('p', 'Once your wallet is funded and music support is on, eligible plays pay automatically.', 'ppp-ok'));
        lines.push(el('p', s.solo
          ? 'You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it.'
          : 'You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.', 'ppp-warn'));
        // Two clear doors for a visitor with no wallet connected: a new passkey-only wallet, or their Stacks wallet.
        // One listening wallet per wallet address. If this device already has one for another address, say so first:
        // a mistake (wrong wallet connected) is one tap away, and otherwise this address is set up as a new account.
        if (!s.solo && s.main && s.others.length) {
          key.push(el('p', `This device already has a listening wallet for ${whoList(s.others)}. If you meant to use that one, switch to that wallet.`, 'ppp-warn'));
          lines.push(el('p', `Otherwise, set up a new listening wallet for ${who(s.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`));
        } else if (!s.solo && s.main) lines.push(el('p', `This is the listening wallet for ${who(s.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, 'ppp-mute'));
        if (s.solo) lines.push(el('p', 'Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.', 'ppp-mute'));
        // A live gift link is for a brand-new wallet, so claiming it leads. Someone who already has a listening
        // wallet (e.g. synced from another device) can still unlock it, or put the gift aside for now.
        const gift = gifts.liveGift();
        actions.push(button(gift ? 'Claim your gift · no wallet needed' : s.solo ? 'Start listening · no wallet needed' : s.others.length && s.main ? `Set up for ${who(s.main)}` : 'Start listening', () => void ppp.create(replace.claiming() ? { another: true } : undefined), 'primary'));
        if (!gift && !s.solo && s.main && s.others.length) actions.push(button('Switch wallet', connectStacks));
        if (!gift && s.solo) actions.push(button('Use a Stacks wallet', connectStacks));
        actions.push(button('Already have a listening wallet', () => void ppp.unlock(true)));
        if (gift) actions.push(button('Not now', () => gifts.setAside(), 'quiet'));
        break;
      case 'locked':
        if (s.armed) {
          // The unlock confirm is already open in the frame: one tap there goes straight to the passkey.
          // The unlock is waiting in the wallet box right below: nothing to read.
        } else {
          key.push(el('p', 'Locked.', 'ppp-mute'));
          actions.push(button('Unlock', () => void ppp.unlock(), 'primary'));
        }
        // Standing in for a Stacks wallet: another of the device's wallets is picked from the connect pop-up (by name).
        if (s.standIn) more.push(button('Use a different listening wallet', () => void chooseConnect().then((c) => { if (c === 'stacks') connectStacks(); }), 'quiet'));
        else more.push(button('Use a different listening wallet', () => void ppp.unlock(true), 'quiet'));
        break;
      case 'link':
        key.push(el('p', `Link to ${who(s.main)} · free`));
        lines.push(el('p', 'Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.'));
        lines.push(el('p', 'The listening wallet will show the full address. Check it is yours before confirming.', 'ppp-warn'));
        actions.push(button(s.serverLinked ? 'Confirm your wallet' : 'Link to your wallet', () => void ppp.link(), 'primary'));
        break;
      case 'loading':
        key.push(el('p', 'Checking the listening wallet balance…', 'ppp-mute'));
        break;
      case 'fund': {
        if (s.depositPending) { if (s.arrival) key.push(arrivalBar(s.arrival)); /* the "on their way" line below says the rest */ }
        else if (neverArrived(s)) key.push(el('p', 'Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.', 'ppp-bad'));
        else if (s.gift?.player) key.push(el('p', 'Out of plays · add more to keep listening', 'ppp-bad'));
        else if (s.entries.length) key.push(el('p', 'No plays left · add plays to keep counting', 'ppp-bad'));
        else key.push(el('p', `Add plays · 1 STX ≈ ${Math.floor(Number(1_000_000n / cost)).toLocaleString()} plays`));
        if (s.entries.length) lines.push(el('p', 'Playback is paused until your top-up confirms.'));
        if (s.payingOn && !s.entries.length) lines.push(el('p', 'Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.', 'ppp-ok'));
        if (giftWait) lines.push(el('p', 'Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.', 'ppp-mute'));
        else if (s.depositPending) lines.push(el('p', 'Nothing to add: your plays are on their way. Add STX only once they are used up.', 'ppp-mute'));
        else if (s.solo) {
          // No wallet to deposit from: the address is the whole interface. Anyone can send to it.
          lines.push(el('p', 'Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.'));
          lines.push(el('p', s.listening || '', 'ppp-addr-full'));
          if (s.listening && !s.depositPending) actions.push(copyButton('copy-address', 'Copy your address', () => s.listening || '', 'primary', () => render(ppp.snapshot())));
        } else lines.push(el('p', `Or send STX from an exchange to the listening wallet address (Copy above).`, 'ppp-mute'));
        if (s.depositPending && s.depositTxid) { const p = el('p', 'Funds on their way · paying starts by itself when they land. ', 'ppp-warn'); p.append(link('View', explorer(s.depositTxid))); key.push(p); }
        // No deposit button while plays (a gift, or a deposit) are on their way: a button that cannot be pressed only confuses, so there is none.
        else if (s.allowance > 0n && !s.solo && !s.depositPending) actions.push(fromMain(s, `Deposit ${stx(s.allowance)} STX from my wallet`, () => void ppp.deposit(), 'primary'));
        break;
      }
      case 'over':
        // Over 1 STX, and not backed up. A player with backup words: back up first. Once its 24 words are written down
        // the limit is gone for good (a lost passkey is no longer lost money). Returning the extra stays as the other way.
        if (s.phrase) {
          key.push(el('p', 'Over 1 STX · back up your player to keep playing', 'ppp-bad'));
          key.push(el('p', 'Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.', 'ppp-mute'));
          actions.push(button('Back up your player · 24 words', () => void ppp.backup(), 'primary'));
        } else {
          key.push(el('p', 'Over 1 STX · return the excess to keep paying', 'ppp-bad'));
          key.push(el('p', 'This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.', 'ppp-mute'));
        }
        if (s.solo && !s.returnTo) {
          key.push(el('p', s.funderState === 'failed' ? 'Could not check who funded this wallet. Enter an address to send the excess to.' : 'Enter an address to send the excess to.'));
          key.push(returnPicker(s));
        }
        if (!s.solo || s.returnTo) actions.push(button('Return excess', () => void ppp.returnFunds('excess'), s.phrase ? '' : 'primary'), button('Return all', () => void ppp.returnFunds('all')));
        break;
      case 'ready':
        if (s.payingOn && s.session && s.session.playsLeft > 0 && s.giftStop?.reason !== 'off') {
          // Whichever runs out first: the approval or the balance. A new approval brings the same figures back.
          const left = Math.min(s.session.playsLeft, s.playsLeft);
          key.push(el('p', `${left.toLocaleString()} plays left`, 'ppp-ok'));
          lines.push(el('p', payLine + ' The heart likes or unlikes from this wallet for 0.0003 STX.'));
          actions.push(button('Switch off', () => void ppp.switchOff()));
        } else {
          key.push(el('p', 'Switch on music support to listen.', 'ppp-mute'));
          actions.push(button('Switch plays on', () => void ppp.switchOn(), 'primary'));
        }
        if (s.queued) key.push(el('p', s.queued === 1 ? '1 song waiting to be paid · sends as soon as the last transaction confirms' : `${s.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, 'ppp-warn'));
        if (s.balanceState === 'low') key.push(el('p', 'Running low on plays', 'ppp-warn'));
        // Softened, not gone: a backed-up player may hold more than 1 STX, and is reminded what kind of wallet this is.
        if (s.aboveTarget) key.push(el('p', 'More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.', 'ppp-mute'));
        if (s.depositPending) key.push(el('p', 'Plays on their way…', 'ppp-warn'));
        else if (s.allowance > 0n && s.balanceState !== 'ok' && !s.solo) actions.push(fromMain(s, `Top up ${stx(s.allowance)} STX`, () => void ppp.deposit()));
        break;
    }
    // A passkey-only listener has no wallet to deposit from: "Add plays" is the way to restock, at every stage.
    if (s.solo && s.listening && !s.depositPending) {
      const playedOut = s.step === 'fund';
      const low = s.step === 'ready' && (s.balanceState === 'low' || (!!s.gift && s.giftPlays <= 20));
      if (playedOut) actions.unshift(button('Add plays', () => openRestock(), 'primary'));
      else if (low) actions.push(button('Add plays', () => openRestock(), 'primary'));
      else if (s.step === 'ready') more.push(button('Add plays', () => openRestock(), 'quiet'));
    }
    if (s.solo && s.walletCannotSolo)
      lines.push(el('p', 'The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.', 'ppp-warn'));
    if (s.solo && ['fund', 'ready'].includes(s.step)) {
      if ((s.balance ?? 0n) > 0n && s.slot === 0) lines.push(returnPicker(s));
      lines.push(walletTip());
      // Once a paid play has landed, a single quiet pointer outside the fold. Never a blocker.
      if (s.slot === 0 && s.step === 'ready' && (s.entries as Shown[]).some((e) => e.kind === 'play' && e.status === 'confirmed')) {
        const tip = el('p', 'New to Stacks? ', 'ppp-mute');
        tip.append(link('Get Xverse or Leather', 'https://www.xverse.app/download'), ' (free) to keep your plays and likes under a wallet of your own.');
        key.push(tip);
      }
    }
    if (s.walletOutdated)
      lines.push(el('p', 'The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.', 'ppp-warn'));
    if (s.stuck) {
      key.push(el('p', s.stuck === 1 ? '1 payment has not appeared on-chain after 30 minutes.' : `${s.stuck} payments have not appeared on-chain after 30 minutes.`, 'ppp-warn'));
      actions.push(button('Clear stuck payments', () => void ppp.clearStuck()));
    }
    // Quieter actions live in the "Wallet & history" fold.
    if (['ready', 'fund'].includes(s.step) && (s.returnTo || s.gift) && (s.balance ?? 0n) > 0n)
      more.push(button(s.linked ? 'Return all to your wallet' : s.gift ? 'Return what is left…' : `Return all to ${who(s.returnTo)}`, () => void ppp.returnFunds('all'), 'quiet'));
    if (s.slot > 0 && s.gift?.player && ['ready', 'fund'].includes(s.step) && s.giftPlays > 20) more.push(topUpAlbumRow(s, 'quiet'));
    // A player with backup words: write them down (in the wallet box, never on this page) so a lost passkey is not a lost player.
    if (s.phrase && ['ready', 'fund', 'over'].includes(s.step)) more.push(button(s.backedUp ? 'Show your 24 backup words again' : 'Back up your player · 24 words', () => void ppp.backup(), 'quiet'));
    if (['ready', 'fund', 'link', 'over'].includes(s.step)) more.push(button('Lock', () => void ppp.lock(), 'quiet'));
    if (showFrame && !asking) more.push(button(walletShown ? 'Hide listening wallet box' : 'Show listening wallet box', () => { walletShown = !walletShown; render(ppp.snapshot()); }, 'quiet'));

    [...actions, ...more].forEach((a) => ((a as HTMLButtonElement).disabled = busy));
    // While the wallet box is asking for a tap it is the only thing to press: page buttons step aside.
    if (busy) actions.length = 0;
    // The balance is the one wallet detail a listener needs at a glance: on the same line once set up.
    if (!plain && s.balance !== undefined && ['fund', 'ready', 'over'].includes(s.step) && !(s.step === 'fund' && s.depositPending && s.balance === 0n) && !s.gift?.player) {
      const tone = s.balanceState === 'ok' ? 'ppp-ok' : s.balanceState === 'low' ? 'ppp-warn' : 'ppp-bad';
      const first = key.at(0);
      if (s.step === 'ready' && first) first.append(el('span', ` · ${stxShort(s.balance)} STX`, tone));
      else key.push(el('p', `Balance ${stxShort(s.balance)} STX`, tone));
    }
    // Novice mode: the main path (the lines and buttons outside the folds) never says STX, wallet, address, seed or
    // sign. Nothing is removed: a line or button that does is moved into its fold ("How plays work", "This device").
    if (plain) {
      for (const a of [...actions, ...more]) { const t = PLAIN_LABEL[a.textContent ?? '']; if (t) a.textContent = t; }
      for (let i = key.length - 1; i >= 0; i--) if (hasBannedWord(key[i].textContent)) lines.unshift(...key.splice(i, 1));
      for (let i = actions.length - 1; i >= 0; i--) if (hasBannedWord(actions[i].textContent)) more.unshift(...actions.splice(i, 1));
      const played = s.entries.some((e) => e.kind === 'play');
      const said = plainLines(s.step, { played, arriving: s.depositPending });
      if (said.length && key.length) said.shift(); // the classic line that stayed already says where things stand
      key.push(...said.map((t) => el('p', t, 'ppp-mute')));
    }
    // Gift edition: the interface speaks in plays, not STX. Whatever the radio is doing, the meter says how many are left.
    if (s.gift?.player && ['fund', 'ready', 'over', 'locked', 'link', 'loading'].includes(s.step)) {
      const head = el('p', '', 'ppp-gift');
      head.append(`💿 Album · ${s.gift.player.title}`);
      if (s.gift.player.subtitle) head.append(' · ', s.gift.player.subtitle);
      const meter = ['ready', 'fund', 'over'].includes(s.step) && s.balance !== undefined
        ? s.giftPlays === 0 && s.depositPending ? el('span', ' · plays on their way', 'ppp-warn')
        : el('span', s.giftPlays === 0 ? ' · no plays left' : ` · ${s.giftPlays.toLocaleString()} ${s.giftPlays === 1 ? 'play' : 'plays'} left`, s.giftPlays === 0 ? 'ppp-bad' : s.giftPlays <= 20 ? 'ppp-warn' : 'ppp-ok')
        : null;
      if (meter) head.append(meter);
      // The STX line the ordinary panel adds is replaced by the meter above.
      const stxSpan = key.at(0)?.querySelector(':scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad');
      if (s.step === 'ready' && stxSpan && /STX/.test(stxSpan.textContent ?? '')) stxSpan.remove();
      key.unshift(head);
      // Running out is the moment a wallet of their own helps; quiet, never in the way, never a popup.
      if (s.giftPlays <= 20 && ['ready', 'fund'].includes(s.step) && !s.depositPending) {
        if (s.slot > 0) {
          key.splice(1, 0, el('p', s.giftPlays === 0 ? 'This album is out of plays.' : 'Running low on plays for this album.', 'ppp-mute'), topUpAlbumRow(s, 'primary'));
        } else {
        const tip = el('p', s.giftPlays === 0 ? 'Your gift plays are all used. ' : 'Running low. ', 'ppp-mute');
        tip.append('To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. ');
        tip.append(link('Xverse', 'https://www.xverse.app/download'), ' and ', link('Leather', 'https://leather.io/install-extension'), ' are free and make it one tap.');
        key.splice(1, 0, tip);
        }
      }
    }
    // A gifted wallet returns each part to whoever it came from: show the split before anything is sent.
    if (s.gift && !s.linked && ['fund', 'ready', 'over'].includes(s.step) && s.returnPlan.state === 'ready') {
      const plan = s.returnPlan;
      const box = el('div', '', 'ppp-pick');
      box.append(el('p', plan.steps.length > 1 ? 'This goes back in parts, each to whoever it came from:' : 'This goes back to whoever it came from:', 'ppp-cyan'));
      const list = el('ul', '', 'ppp-gift-list');
      plan.steps.forEach((x, i) => {
        const what = x.kind === 'gift' ? 'the unused gift' : x.kind === 'deposit' ? 'what was added to it' : 'the rest';
        const li = el('li');
        li.append(el('span', `${i + 1}. ${stx(BigInt(x.send))} STX · ${what}`, 't'), el('span', x.to ? ` → ${who(x.to)}` : ' → choose an address below', x.to ? 'ppp-mute' : 'ppp-warn'));
        list.append(li);
      });
      box.append(list);
      if (plan.kept) box.append(el('p', 'A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.', 'ppp-mute'));
      if (plan.steps.some((x) => !x.to)) box.append(returnPicker(s));
      box.append(button(plan.steps.length > 1 ? `Confirm part 1 of ${plan.steps.length}` : 'Confirm and return', () => void ppp.returnFunds('all'), 'primary'));
      key.push(box);
    }
    // Album First: a listener with an album (arriving by link, open, or the one this device had open) sees the album
    // view; this panel stays underneath, reached from its "More" and "Your music" sheets.
    const albumNow = albumState(s);
    const album = albumPage ? albumNow : null;
    // A gift link in play goes first: it is why this visitor is here. In the album view only its progress shows.
    // Novice screens are decided here, before the gift lines are drawn: on the gift and arriving screens only the
    // gift's progress (the human check, "sending…", real errors) is wanted, as on the album view.
    const wMode = welcomeMode(s, !!album);
    const giftScreen = wMode === 'gift' || wMode === 'arriving' || wMode === 'new';
    // While an old player is being replaced its steps stand where the gift line would: one thing to do at a time.
    const replaceLines = !album ? replace.lines(raw) : null;
    const giftLines = replaceLines && !replace.claiming() ? replaceLines : [...(replaceLines ?? []), ...gifts.banner(raw, { bare: !!album || wMode === 'gift' || wMode === 'arriving' })];
    const elsewhereLines = inApp && (gifts.pendingCode() || ['intro', 'locked', 'unsupported'].includes(s.step)) ? openElsewhere(inApp, gifts.pendingCode()) : [];
    if (!album) {
      key.unshift(...giftLines);
      // Anything about the main listener wallet goes last: the album is what matters here.
      key.push(...likeFundsBanner(s));
      // Inside an app's own browser (Instagram, X, ...) passkeys often fail: before anything else, offer the real one.
      key.unshift(...elsewhereLines);
    }
    // A passkey synced to this device opened someone's existing wallet: say whose, first.
    if (s.solo && s.creditedTo && s.listening && !['intro', 'off', 'elsewhere', 'loading'].includes(s.step))
      key.unshift(el('p', `This is ${who(s.creditedTo)}'s listening wallet. Plays and likes count for ${who(s.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, 'ppp-ok'));
    $('.ppp-key').replaceChildren(...key);
    // The two places a listener can be: the open-world player (wallet 0), and the album that is open (or was last). Every
    // other album is picked from "Your albums", which then takes the second tab's place.
    const switcher = document.querySelector('.ppp-switch') as HTMLElement | null;
    if (switcher) {
      const latestAlbum = shelf.latest();
      const inAlbum = s.slot > 0;
      const show = ['fund', 'ready', 'over'].includes(s.step) && (inAlbum || !!latestAlbum);
      switcher.hidden = !show;
      if (show) {
        const tab = (title: string, bal: bigint | undefined, active: boolean, run: () => void) => {
          const b = button('', run, 'ppp-tab') as HTMLButtonElement;
          b.setAttribute('aria-pressed', String(active));
          b.append(el('span', title, 'tt'), el('span', bal === undefined ? '…' : `${playsOf(bal).toLocaleString()} plays`, 'ts'));
          b.disabled = !!s.busy;
          return b;
        };
        const albumTitle = inAlbum ? s.gift?.player?.title ?? 'Album' : latestAlbum!.title;
        // "View all albums" opens the "Your albums" fold: every album on this device, one tap to open.
        const all = button('View all albums' + (shelf.count() > 1 ? ` (${shelf.count()})` : ''), () => {
          // The new look keeps the albums on Browse.
          if (shelfInBrowse()) { window.dispatchEvent(new CustomEvent('xtrata:radio-browse', { detail: { tab: 'albums' } })); return; }
          const fold = document.querySelector('.ppp-shelf') as HTMLDetailsElement | null;
          if (!fold) return;
          fold.hidden = false;
          fold.open = !fold.open; // the button is the toggle: the list opens right under it
          all.setAttribute('aria-expanded', String(fold.open));
          if (fold.open) requestAnimationFrame(() => fold.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
        }, 'ppp-all-albums');
        all.setAttribute('aria-expanded', String(!!(document.querySelector('.ppp-shelf') as HTMLDetailsElement | null)?.open));
        switcher.replaceChildren(
          tab('🎧 Your player', inAlbum ? s.likeFunds?.balance : s.balance, !inAlbum, () => { if (inAlbum) void ppp.openAlbum(0); }),
          tab('💿 ' + albumTitle, inAlbum ? s.balance : undefined, inAlbum, () => { if (!inAlbum && latestAlbum) void ppp.openAlbum(latestAlbum.slot); }),
          all
        );
      }
    }
    const shelfBox = shelf.render(s);
    const shelfFold = document.querySelector('.ppp-shelf') as HTMLDetailsElement | null;
    const browseMount = shelfInBrowse() ? document.getElementById('shelfBox') : null;
    if (browseMount) {
      // The new look: the albums are a section of Browse, "In your player". (The album page's own sheet keeps the fold
      // below.) Search, sort and pinning only appear once there are more albums than fit at a glance.
      if (shelf.count() > 6) browseMount.dataset.many = '1'; else delete browseMount.dataset.many;
      if (shelfBox) { if (browseMount.firstChild !== shelfBox) browseMount.replaceChildren(shelfBox); } else browseMount.replaceChildren();
      if (shelfFold) shelfFold.hidden = true;
      announceAlbums(!!shelfBox);
    } else if (shelfFold) {
      shelfFold.hidden = !shelfBox;
      const shelfSummary = shelfFold.querySelector('summary');
      if (shelfSummary) shelfSummary.textContent = shelf.count() > 0 ? `♪ Your albums (${shelf.count()})` : '♪ Your albums';
      const shelfBody = shelfFold.querySelector('.ppp-shelf-body');
      if (shelfBox && shelfBody && !shelfBody.contains(shelfBox)) shelfBody.replaceChildren(shelfBox);
    }
    const giftFold = gifts.renderFold(raw);
    $('.ppp-gifts').hidden = !giftFold;
    if (giftFold && !$('.ppp-gift-body').contains(giftFold)) $('.ppp-gift-body').replaceChildren(giftFold);
    if (giftFold && wantGive) {
      wantGive = false;
      const fold = $('.ppp-gifts') as HTMLDetailsElement;
      fold.open = true;
      requestAnimationFrame(() => fold.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    }
    // The rack (rack.ts): every album in the player, CDs spine-out and records in a crate. Tap one to take it out.
    // The new look opens You on the rack (#rackBox, above the player panel); the old one keeps it in the panel.
    const feat = document.querySelector('#ppp .ppp-featured') as HTMLElement | null;
    const rackTop = shelfInBrowse() ? document.getElementById('rackBox') : null;
    const rackBox = s.step === 'ready' ? rack.render() : null;
    if (rackTop) {
      if (rackBox) { if (rackTop.firstChild !== rackBox) rackTop.replaceChildren(rackBox); } else rackTop.replaceChildren();
      if (feat) { feat.hidden = true; if (feat.firstChild) feat.replaceChildren(); }
    } else if (feat) {
      feat.hidden = !rackBox;
      if (rackBox && feat.firstChild !== rackBox) feat.replaceChildren(rackBox);
    }
    // A release someone sent, and (for an artist) the section to release their own.
    const relIn = document.querySelector('#ppp .ppp-release-in-slot') as HTMLElement | null;
    if (relIn) { const lines = ['off', 'elsewhere', 'unsupported'].includes(s.step) ? [] : releases.banner(); relIn.hidden = !lines.length; relIn.replaceChildren(...lines); }
    // The older "Release music" fold (a connected Stacks wallet's own songs) is retired: "Release music" in You takes
    // songs from every wallet under the player and needs no Stacks wallet. Kept off unless that is unavailable.
    const relFold = document.querySelector('#ppp .ppp-release') as HTMLDetailsElement | null;
    if (relFold) {
      const parts = ['off', 'elsewhere', 'unsupported'].includes(s.step) || masters ? null : releases.fold();
      relFold.hidden = !parts;
      if (parts) {
        // Redrawing must not throw away where the artist is: the field being typed in, and how far the song list is scrolled.
        const typing = document.activeElement instanceof HTMLElement && relFold.contains(document.activeElement) ? document.activeElement : null;
        const scrolled = relFold.querySelector('.ppp-release-songs')?.scrollTop ?? 0;
        relFold.querySelector('.ppp-release-body')?.replaceChildren(...parts);
        const list = relFold.querySelector('.ppp-release-songs');
        if (list && scrolled) list.scrollTop = scrolled;
        if (typing && typing.isConnected && document.activeElement !== typing) typing.focus({ preventScroll: true });
      }
    }
    renderAward(s);
    // "Make it yours": found, not pushed. Each item is closed until the listener opens it. Only for a passkey-only
    // listener whose player is open; a player already linked to a Stacks wallet has done this.
    const yours = document.querySelector('#ppp .ppp-yours') as HTMLDetailsElement | null;
    if (yours) {
      const show = s.solo && !!s.listening && s.slot === 0 && ['fund', 'ready'].includes(s.step);
      yours.hidden = !show;
      const body = yours.querySelector('.ppp-yours-body');
      if (show && body && body.getAttribute('data-for') !== s.listening) {
        body.setAttribute('data-for', s.listening!);
        const item = (title: string, ...kids: (HTMLElement | string)[]) => { const d = el('details', '', 'ppp-yours-item'); d.append(el('summary', title), ...kids); return d; };
        const name = el('p', 'Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ');
        name.append(el('b', '.btc name'), ' (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.');
        const how = el('p', 'Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.', 'ppp-mute');
        const go = el('p'); go.append(link('Find a name at BNS One →', 'https://bns.one'));
        const linkUp = el('p', 'Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account.');
        const friend = el('p', 'Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own.');
        const fl = el('p'); fl.append(link('See the giveaway →', 'https://xtrata.xyz/giveaway'));
        body.replaceChildren(
          item('Give your player a name', name, how, el('p', s.listening!, 'ppp-addr-full'), copyButton('copy-yours-address', 'Copy your player’s code', () => ppp.snapshot().listening || '', 'tiny', () => render(ppp.snapshot())), go),
          item('Link it to a wallet you already have', linkUp),
          item('Bring a friend in', friend, fl));
      }
    }
    $('.ppp-body').replaceChildren(...lines);
    $('.ppp-actions').replaceChildren(...actions);
    $('.ppp-actions2').replaceChildren(...more);
    // Say it once: a message that repeats the line already shown stays quiet.
    const msg = s.busy || s.message || '';
    const msgEl = $('.ppp-msg');
    const shownMsg = msg && key.some((k) => (k.textContent ?? '').startsWith(msg.replace(/[.✓\s]+$/, ''))) ? '' : msg;
    // A check that has not answered yet is an amber "still trying", never an error, and only when nothing else is said.
    const notice = !shownMsg && !s.error ? s.notice : softError && !shownMsg ? s.error : '';
    msgEl.textContent = shownMsg || notice;
    msgEl.classList.toggle('is-warn', !!notice);
    $('.ppp-err').textContent = softError ? '' : s.error;

    // Three small folds: recently played (with the full log inside), wallet, how it works.
    const plays = (s.entries as Shown[]).filter((e) => e.kind === 'play');
    $('.ppp-recent').hidden = !s.entries.length;
    $('.ppp-recent-list').replaceChildren(...plays.slice(0, 5).map((e) => {
      const li = el('li');
      const tone = e.status === 'confirmed' ? 'ok' : e.status === 'failed' ? 'bad' : 'warn';
      li.append(el('span', '', 'd ' + tone), el('span', songLabel(e), 't'), el('span', ago(e.created), 'ppp-mute'));
      if (e.txid) li.append(link('tx', explorer(e.txid)));
      return li;
    }));
    renderPaid(s);
    $('.ppp-wallets').hidden = !(facts.childElementCount || more.length);
    renderUmbrella(s);
    renderCollab(s);
    renderMove(s);
    $('.ppp-more').hidden = !lines.length;
    const history = $('.ppp-history');
    history.hidden = !s.entries.length;
    if (s.entries.length) loadCatalogue();
    history.replaceChildren(el('summary', `All activity (${s.entries.length})`), ...(s.entries as Shown[]).slice(0, 20).map((e) => {
      const row = el('div', '', 'ppp-row');
      const what = e.kind === 'play'
        ? [el('span', songLabel(e), 'ppp-song'), el('span', ` · ${stx(BigInt(e.amount))} STX to ${who(e.recipient)}`, 'ppp-mute')]
        : e.kind === 'like'
          ? [el('span', `${e.liked ? '♥ Liked' : 'Unliked'} ${songLabel(e)}`, 'ppp-song'), el('span', ` · for ${s.linked ? who(s.linked) : 'this listening wallet'}`, 'ppp-mute')]
          : [el('span', `Returned ${stx(BigInt(e.amount))} STX`, 'ppp-song'), el('span', ` to ${who(e.recipient)}`, 'ppp-mute')];
      row.append(el('span', STATUS_TEXT[e.status] || e.status, 'ppp-status ' + (STATUS_CLASS[e.status] || '')), ...what,
        el('span', ` · ${new Date(e.created).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} `, 'ppp-mute'));
      if (e.txid) row.append(link('tx ↗', explorer(e.txid)));
      return row;
    }));
    albumView?.render(album ? albumInput(s, album, [...elsewhereLines, ...giftLines]) : null);
    syncWelcome(s, !!album, giftScreen ? [...elsewhereLines, ...giftLines] : elsewhereLines, wMode);
    syncAwardWalk(s, !!album || !!welcome?.showing());
    syncSkin(s, album);
    if (restock.isOpen()) restock.refresh();
    syncFind();
    // A loaded album's songs stand in for "Your Station" too, counted against the player's own plays.
    const loaded = albumNow?.mode === 'open' ? null : featuredFor(s);
    albumList?.render(albumNow?.mode === 'open' ? albumInput(s, albumNow, [])
      : loaded ? { ...albumInput(s, { mode: 'open', player: loaded }, []), plays: s.balance === undefined ? null : s.playsLeft } : null);
  }

  /** Is the new look on, with a place for the albums on Browse? (Not in the arcade dock, ?classic=1 or the album page.) */
  function shelfInBrowse() {
    const root = document.documentElement;
    return root.hasAttribute('data-skin') && !root.hasAttribute('data-view') && !!document.getElementById('shelfBox');
  }

  type AlbumState = { mode: 'arrive' | 'locked' | 'open'; player: PlayerView; from?: string | null; offered?: number };
  /** Which album view, if any: the open album wallet, a gift link with an album, or the album this device had open. */
  function albumState(s: Snapshot): AlbumState | null {
    if (['off', 'elsewhere', 'not-invited'].includes(s.step)) return null;
    if (s.slot > 0 && s.gift?.player && ['fund', 'ready', 'over', 'link', 'loading'].includes(s.step)) {
      if (s.root) saveLastAlbum({ root: s.root, slot: s.slot, player: s.gift.player });
      return { mode: 'open', player: s.gift.player };
    }
    const incoming = gifts.incomingAlbum();
    if (incoming) return { mode: 'arrive', player: incoming.player, from: incoming.from, offered: incoming.plays };
    const last = readLastAlbum();
    if (last && (s.step === 'locked' || (resumeAlbum && s.step === 'loading'))) return { mode: 'locked', player: last.player };
    return null;
  }

  const awardPreview = (tier: Tier, number: number, player: string, need: number, name: string | null) =>
    `/awards/${tier.id}#${new URLSearchParams({ n: String(number), a: player, ...(name ? { b: name } : {}), p: String(need), s: awardSeed(AWARDS_DROP, number, player) })}`;
  function awardScreenFor(s: Snapshot): AwardScreen | null {
    const a = s.award;
    if (!a || !['ready', 'fund', 'over', 'link'].includes(s.step)) return null;
    if (a.claimTx) return awardEngaged ? 'making' : null;
    if (a.state === 'claimed') return awardEngaged && a.inscription !== undefined ? 'yours' : null;
    if (a.state !== 'ready' || awardLater) return null;
    // Linking the player (the "have" screen) moves the panel to its link step: stay on the walk-through for that.
    if (s.step === 'link' && awardStage !== 'have') return null;
    return awardStage === 'making' || awardStage === 'yours' ? 'ready' : awardStage;
  }
  function syncAwardWalk(s: Snapshot, otherActive: boolean) {
    if (!awardWalk) return;
    const a = s.award;
    const tier = a?.cls && isTierId(a.cls) ? tierById(a.cls) : null;
    const player = s.slot === 0 ? s.listening : s.root;
    const screen = otherActive || !a || !tier || !player || a.number === undefined ? null : awardScreenFor(s);
    if (!screen || !a || !tier || !player) { awardWalk.render(null, otherActive); return; }
    // Just linked from the "have" screen: look for the name once, without another press.
    if (screen === 'have' && s.linked && !awardLinkedSeen) { awardLinkedSeen = true; void ppp.awardRefresh(); }
    const named = typeof a.name === 'string' && a.name ? a.name : null;
    const status: HTMLElement[] = [];
    if (s.error) status.push(el('p', s.error, 'ppp-warn'));
    const go = (next: AwardScreen) => { awardStage = next; if (next === 'name') awardEngaged = true; render(ppp.snapshot()); };
    awardWalk.render({
      screen, tier, number: a.number!, need: a.need ?? 0, player, name: a.name, inscription: a.inscription,
      art: screen === 'yours' && a.inscription !== undefined ? `/i/${a.inscription}` : awardPreview(tier, a.number!, player, a.need ?? 0, named),
      claimLink: a.claimTx ? explorer(a.claimTx) : undefined,
      status, asking: !!s.busy || s.armed, busy: !!s.busy,
      main: s.main ? who(s.main) : null, canLink: s.step === 'link', linked: !!s.linked,
      copyAddress: () => copyButton('award-player-address', 'Copy your player’s address', () => player, 'tiny', () => render(ppp.snapshot())),
      go,
      claim: (name) => { awardEngaged = true; void ppp.claimAward(name); },
      refresh: () => void ppp.awardRefresh(),
      connect: () => (document.getElementById('radio-wallet-connect') as HTMLButtonElement | null)?.click(),
      link: () => void ppp.link(),
      later: () => { awardLater = true; try { localStorage.setItem(AWARD_LATER, String(Date.now())); } catch { /* this visit only */ } render(ppp.snapshot()); },
      done: () => { awardEngaged = false; awardStage = 'ready'; render(ppp.snapshot()); }
    }, otherActive);
  }

  /**
   * The player's Music Hero record, in the panel: how far along it is, the claim when it is ready (with a preview of
   * exactly what will be made, and the name it would carry), and the record itself once it is theirs. Nothing here
   * decides anything: the server says where the player stands and the wallet box checks the claim.
   */
  function renderPaid(s: Snapshot) {
    const box = document.querySelector('#ppp .ppp-paid') as HTMLElement | null;
    if (!box) return;
    const root = document.documentElement;
    // A play that failed or was cancelled paid nobody, so it is not listed.
    const plays = (s.entries as Shown[]).filter((e) => e.kind === 'play' && !['failed', 'cancelled'].includes(e.status));
    const on = root.hasAttribute('data-skin') && !root.hasAttribute('data-view') && plays.length > 0;
    paidShowing = on;
    box.hidden = !on;
    if (!on) { box.replaceChildren(); return; }
    loadCatalogue();
    const list = el('ol');
    for (const e of plays.slice(0, paidMore ? PAID_MAX : PAID_FIRST)) {
      const { title, artist } = songName(e.song, e);
      const name = title || `Song #${e.song}`;
      const li = el('li', '', 'ppp-paid__row');
      const art = el('span', '', 'ppp-paid__art');
      const url = thumb(String(e.song));
      if (url) { const img = document.createElement('img'); img.src = url; img.alt = ''; img.decoding = 'async'; art.append(img); } else { art.textContent = '♪'; art.setAttribute('aria-hidden', 'true'); }
      const txt = el('span', '', 'ppp-paid__t');
      txt.append(el('b', name), el('span', [artist, whenPlain(e.created)].filter(Boolean).join(' · ')));
      li.append(art, txt);
      if (e.status === 'confirmed' && e.txid) {
        const r = link('Receipt', explorer(e.txid)); r.className = 'ppp-paid__r'; r.setAttribute('aria-label', `Receipt for ${name}`);
        li.append(r);
      } else li.append(el('span', e.status === 'unknown' ? 'Checking…' : 'Paying…', 'ppp-paid__r ppp-mute'));
      list.append(li);
    }
    const kids: HTMLElement[] = [el('h4', 'Who you have paid'), list];
    if (plays.length > PAID_FIRST) {
      const more = button(paidMore ? 'Show fewer' : `Show more (${Math.min(plays.length, PAID_MAX) - PAID_FIRST})`, () => { paidMore = !paidMore; render(ppp.snapshot()); }, 'ppp-paid__more');
      kids.push(more);
    }
    kids.push(el('p', 'Every play pays the artist, and anyone can check it.', 'ppp-paid__note'));
    box.replaceChildren(...kids);
  }
  let awardOpen = false; // the claimed record's fold, kept open or closed across redraws
  function renderAward(s: Snapshot) {
    const box = document.querySelector('#ppp .ppp-award') as HTMLElement | null;
    if (!box) return;
    const a = s.award;
    const player = s.slot === 0 ? s.listening : s.root;
    const tier = a?.cls && isTierId(a.cls) ? tierById(a.cls) : null;
    const show = !!a && !!tier && !!player && ['ready', 'fund', 'over'].includes(s.step) && !(a.state === 'unavailable' && a.number === undefined);
    box.hidden = !show;
    if (!show || !a || !tier || !player) { box.replaceChildren(); return; }
    // Drawn again only when something it shows has changed, so the record's preview is not reloaded on every tick.
    const sig = JSON.stringify([a, player, !!s.busy]);
    if (box.getAttribute('data-sig') === sig) return;
    box.setAttribute('data-sig', sig);
    const head = (right: string) => { const h = el('p', '', 'ppp-award__h'); h.append(el('b', `${tier.mark} Music Hero award`), el('span', right)); return h; };
    const no = `No. ${String(a.number ?? 0).padStart(4, '0')}`;
    const art = (src: string) => { const w = el('div', '', 'ppp-award__art'); const f = document.createElement('iframe'); f.src = src; f.title = `${tier.name} record`; f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('loading', 'lazy'); w.append(f); return w; };
    const kids: HTMLElement[] = [];
    // A claimed record is folded to one line (You opens on the rack); it opens to the record and what can be done with it.
    let fold: HTMLDetailsElement | null = null;
    if (a.state === 'claimed') {
      fold = el('details', '', 'ppp-award__fold') as HTMLDetailsElement;
      fold.open = awardOpen;
      fold.ontoggle = () => { awardOpen = fold!.open; };
      const sum = el('summary');
      sum.append(head(`${tier.name} record · ${no}`));
      fold.append(sum);
      if (a.inscription !== undefined) kids.push(art(`/i/${a.inscription}`));
      kids.push(el('p', a.holds === false ? 'You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you.'
        : a.holds === null || a.holds === undefined ? `Yours: Xtrata inscription #${a.inscription}.` : `Yours for good: Xtrata inscription #${a.inscription}. It gives your player its ${tier.name} colours.`, a.holds === false ? 'ppp-mute' : 'ppp-ok'));
      if (a.inscription !== undefined) { const p = el('p'); p.append(link('Open it full screen ↗', `/i/${a.inscription}`)); kids.push(p); }
      if (a.sendTx) { const p = el('p', 'Your record is on its way to its new address. About a minute. ', 'ppp-cyan'); p.append(link('View', explorer(a.sendTx))); kids.push(p); }
      else if (a.holds === true && a.inscription !== undefined) {
        // Sending it on: found, not pushed. The full address is confirmed again inside the wallet box before anything is signed.
        const send = el('details', '', 'ppp-award__send');
        const to = document.createElement('input');
        to.type = 'text'; to.placeholder = 'SP… address to send it to'; to.autocomplete = 'off'; to.spellcheck = false; to.setAttribute('aria-label', 'Address to send your record to');
        const go = button('Send your record…', () => void ppp.sendAward(to.value), '');
        go.disabled = !!s.busy;
        send.append(el('summary', 'Send this record to someone'),
          el('p', `It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.`, 'ppp-mute'), to, go);
        kids.push(send);
      }
    } else if (a.claimTx) {
      kids.push(head(`${tier.name} record · ${no}`));
      const p = el('p', 'Your record is being made: written to Xtrata with your plaque on it. About a minute. ', 'ppp-cyan'); p.append(link('View', explorer(a.claimTx)));
      kids.push(p);
    } else if (a.state === 'ready') {
      kids.push(head(`${tier.name} record · ${no}`));
      const named = typeof a.name === 'string' && a.name ? a.name : null;
      const q = new URLSearchParams({ n: String(a.number), a: player, ...(named ? { b: named } : {}), p: String(a.need), s: awardSeed(AWARDS_DROP, a.number!, player) });
      kids.push(art(`/awards/${tier.id}#${q}`));
      kids.push(el('p', `Your ${tier.name} record is ready. You have paid artists for ${a.need?.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const row = el('div', '', 'ppp-award__row');
      if (named) {
        kids.push(el('p', `Its plaque will carry ${named} beside your player’s address. What is on it cannot be changed afterwards.`, 'ppp-mute'));
        row.append(button('Claim your record', () => { awardEngaged = true; void ppp.claimAward('auto'); }, 'primary'), button('Use your address only', () => { awardEngaged = true; void ppp.claimAward('none'); }, 'quiet'));
      } else if (a.name === null) {
        kids.push(el('p', 'Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.', 'ppp-mute'));
        row.append(button('Claim your record', () => { awardEngaged = true; void ppp.claimAward('none'); }, 'primary'), button('Check for a name again', () => void ppp.awardRefresh(), 'quiet'));
      } else {
        kids.push(el('p', 'Could not check for a .btc name just now. Check again, or claim with your player’s address alone.', 'ppp-warn'));
        row.append(button('Check for a name again', () => void ppp.awardRefresh(), 'primary'), button('Claim with your address only', () => void ppp.claimAward('none'), 'quiet'));
      }
      row.querySelectorAll('button').forEach((b) => { (b as HTMLButtonElement).disabled = !!s.busy; });
      kids.push(row, el('p', 'Free to claim: your player pays only a tiny network fee.', 'ppp-mute'));
    } else if (a.state === 'earning' && a.have !== undefined && a.need) {
      kids.push(head(`${a.have.toLocaleString()} of ${a.need.toLocaleString()} paid plays`));
      const bar = el('div', '', 'ppp-award__bar'); const fill = document.createElement('i'); fill.style.width = `${Math.min(100, Math.round((a.have / a.need) * 100))}%`; bar.append(fill);
      const left = a.need - a.have;
      kids.push(bar, el('p', `${left.toLocaleString()} more ${left === 1 ? 'play' : 'plays'} and your ${tier.name} record is yours to claim.`, 'ppp-mute'));
    } else {
      kids.push(head(`${tier.name} record · ${no}`));
      kids.push(el('p', a.state === 'paused' ? 'Claiming is paused for a moment. Your record is safe: try again later.'
        : a.state === 'class-full' || a.state === 'not-open' ? 'Claiming is not open for this record right now.'
          : 'Can’t check your award right now. Your plays still count: this updates by itself.', 'ppp-mute'));
    }
    if (fold) { fold.append(...kids); box.replaceChildren(fold); } else box.replaceChildren(...kids);
  }

  /**
   * The album's cover, name and giver in a strip right above the wallet box while the box asks for a tap, so the
   * passkey step still looks like the album being opened. The box itself loads nothing from outside (by design): this
   * strip is the page's, sits outside the box and never covers it.
   */
  function syncSkin(s: Snapshot, a: AlbumState | null) {
    const skinEl = document.querySelector<HTMLElement>('.ppp-skin');
    if (!skinEl) return;
    // The award walk-through has its own strip: the class mark, the record and whose it is.
    if (!a && awardWalk?.showing() && s.award?.cls && isTierId(s.award.cls) && (!!s.busy || s.armed)) {
      const t = tierById(s.award.cls);
      const text = el('span', '', 'ppp-skin__t');
      text.append(el('b', `${t.name} record · No. ${String(s.award.number ?? 0).padStart(4, '0')}`), el('span', 'Xtrata Music Hero'));
      skinEl.hidden = false;
      skinEl.replaceChildren(el('span', t.mark, 'ppp-skin__art ppp-skin__art--none'), text);
      return;
    }
    const on = !!a && (!!s.busy || s.armed);
    skinEl.hidden = !on;
    if (!on || !a) { skinEl.replaceChildren(); return; }
    const url = coverArt(a.player.cover);
    // This file's `el` takes (tag, text, class): the class is the THIRD argument. (Getting that wrong once left the
    // cover with no class, so it drew at its full size over the sheet; the test in album.test.ts holds it now.)
    const art = url ? el('img', '', 'ppp-skin__art') as HTMLImageElement : el('span', '♪', 'ppp-skin__art ppp-skin__art--none');
    if (url) { (art as HTMLImageElement).src = url; (art as HTMLImageElement).alt = ''; }
    const text = el('span', '', 'ppp-skin__t');
    text.append(el('b', a.player.title), el('span', a.mode === 'arrive' && a.from ? `A gift from ${a.from}` : a.player.subtitle || 'Your album'));
    skinEl.replaceChildren(art, text);
  }

  function albumInput(s: Snapshot, a: AlbumState, lines: HTMLElement[]): AlbumInput {
    const asking = !!s.busy || s.armed;
    const status: HTMLElement[] = [...lines];
    // Plays on their way: a countdown that says "just wait", calm amber, never an error.
    if (s.depositPending && s.arrival) status.push(arrivalBar(s.arrival));
    if (s.error) status.push(el('p', s.error, s.error === OUT_OF_LIKES ? 'ppp-warn' : 'ppp-bad'));
    else if (s.message && !asking) status.push(el('p', s.message, 'ppp-cyan'));
    else if (s.notice) status.push(el('p', s.notice, 'ppp-warn'));
    if (a.mode === 'open' && likeTried && s.likeFunds?.album && s.likeFunds.low && !s.likeFunds.pending)
      status.push(el('p', 'Likes are paused: Your player needs a few plays to sign them.', 'ppp-warn'));
    let hint = 'Kept on this device with Face ID or your passkey. No app or account needed.';
    let primary: AlbumInput['primary'] = null, secondary: AlbumInput['secondary'] = null;
    if (a.mode === 'locked') {
      primary = { label: 'Continue listening', run: () => { resumeAlbum = readLastAlbum(); void ppp.unlock(); } };
      secondary = { label: 'Use a different passkey', run: () => { resumeAlbum = null; void ppp.unlock(true); } };
    } else if (a.mode === 'arrive') {
      if (s.step === 'intro' && previewLive(preview) && preview.album === a.player.id) {
        // The free first song: play before anything is set up. Making the player is the second button, never a gate.
        const radio = (window as any).XtrataRadio;
        const first = listedTracks(a.player)[0];
        const going = preview.phase === 'playing';
        const sounding = going && !!radio?.getState?.()?.playing;
        primary = { label: sounding ? 'Pause' : going ? 'Carry on' : 'Play the first song', run: () => { if (going) radio?.playPause?.(); else if (first) radio?.playToken?.(first.id); } };
        secondary = { label: 'Make your player and hear it all', run: () => void ppp.create() };
        hint = 'The first song is free. Nothing to set up yet.';
      } else if (s.step === 'intro') {
        const heardFirst = preview.phase === 'done' && preview.album === a.player.id;
        if (heardFirst && !status.length) status.push(el('p', 'That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.', 'ppp-cyan'));
        primary = { label: heardFirst ? 'Keep listening' : 'Open album', run: () => void ppp.create() };
        secondary = { label: "Used Xtrata Music here before?", run: () => void ppp.unlock(true) };
      } else if (s.step === 'locked') {
        primary = { label: 'Open album', run: () => void ppp.unlock() };
        secondary = { label: 'Use a different passkey', run: () => void ppp.unlock(true) };
      } else if (s.step === 'unsupported') status.push(el('p', 'This browser cannot keep albums. Open the link in Safari or Chrome.', 'ppp-warn'));
      else if (!status.length) status.push(el('p', 'Opening your album…', 'ppp-cyan'));
    }
    return {
      mode: a.mode, player: a.player, from: a.from, offered: a.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: a.mode === 'arrive' && s.step === 'intro' ? 1 : undefined,
      plays: a.mode === 'open' ? (s.balance === undefined ? null : s.giftPlays) : undefined,
      playsComing: s.depositPending,
      status, primary, secondary, hint: primary ? hint : undefined,
      asking, busy: !!s.busy, myPlays: myPlays(s), topUps: TOP_UP_PLAYS, canMake: !!s.gate?.gifts?.admin
    };
  }

  // "Find music" (find.ts): search and browse the whole catalogue by song, artist or number. Names are the catalogue's
  // with Xtrata's corrections on top (artist-credits), the same as everywhere else on this page.
  const findBox = document.getElementById('findBox') as HTMLDetailsElement | null;
  const findBody = document.getElementById('findBody');
  const find = findBox && findBody ? createFindBox(findBody, {
    load: () => fetch('/radio/counts?range=all&chainLikes=0', { cache: 'no-store', signal: AbortSignal.timeout(20000) })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('catalogue unavailable'))))
      .then((d) => buildSongs(d?.tracks, (id, raw) => ({ title: radioTitle(id, placeholder(raw.title) ? '' : raw.title!), artist: radioArtist(id, raw.artist || '') }))),
    play: (id) => { (window as any).XtrataRadio?.playToken?.(id); },
    // Latest releases: the radio's "Newest first" (src/home/radio.js playLatest), or just the song on an older radio.
    playLatest: (id) => {
      const radio = (window as any).XtrataRadio;
      if (radio?.playLatest) radio.playLatest(id);
      else if (id != null) radio?.playToken?.(id);
    },
    current: () => { const n = Number((window as any).XtrataRadio?.getState?.()?.nowPlaying?.tokenId); return Number.isSafeInteger(n) ? n : null; },
    locked: () => !!ppp.snapshot().albumLock?.locked,
    explicit: (id) => !!(window as any).XtrataRadio?.isExplicit?.(id),
    liked: (id) => likedNow().has(id),
    grid: document.documentElement.hasAttribute('data-skin'),   // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: (document.documentElement.hasAttribute('data-skin') && document.getElementById('artistBox')) || undefined,
    leaveAlbum: () => openFromShelf(0)
  }) : null;
  findBox?.addEventListener('toggle', () => { if (findBox.open) find?.load(); });
  // Browse may already be open by the time this script arrives (a radio#latest link opens it straight away): load now.
  if (findBox?.open) find?.load();
  let findSeen = '';
  /** The songs the listener likes, as the radio knows them (its own list, already kept up to date by the radio). */
  const likedNow = (): Set<number> => {
    const likes = (window as any).XtrataRadio?.getState?.()?.likes;
    return new Set(Array.isArray(likes) ? likes.map((l: any) => Number(l?.tokenId)).filter(Number.isSafeInteger) : []);
  };
  const syncFind = () => {
    if (!find || !findBox?.open) return;
    const mark = `${!!ppp.snapshot().albumLock?.locked}|${(window as any).XtrataRadio?.getState?.()?.nowPlaying?.tokenId ?? ''}|${[...likedNow()].sort((a, b) => a - b).join(',')}`;
    if (mark !== findSeen) { findSeen = mark; find.refresh(); }
  };

  // Song titles and artists from the radio itself, for history and messages.
  const titles = new Map<number, { title?: string; artist?: string }>();
  let previewSounding = false;
  let rackMark = '';
  const watchRadio = () => {
    const api = (window as any).XtrataRadio;
    if (!api?.subscribe) return false;
    api.subscribe((st: any) => {
      const np = st?.nowPlaying;
      if (np && Number.isSafeInteger(Number(np.tokenId))) titles.set(Number(np.tokenId), { title: np.title || undefined, artist: np.artist || undefined });
      // The rack marks the song playing and spins the disc: tell it when that changes.
      const rackNow = `${np?.tokenId ?? ''}|${!!st?.playing}`;
      if (rackNow !== rackMark) { rackMark = rackNow; rack.render(); renderShop(); }
      syncFind();
      if (introOn) { const mark = `${np?.tokenId ?? ''}|${!!st?.playing}`; if (mark !== introMark) { introMark = mark; render(ppp.snapshot()); } }
      if (previewLive(preview)) {
        const sounding = !!st?.playing;
        advancePreview({ kind: 'now', track: np && np.tokenId != null ? String(np.tokenId) : null, playing: sounding, at: Date.now() });
        if (sounding !== previewSounding) { previewSounding = sounding; render(ppp.snapshot()); } // the button follows play / pause
      }
    });
    return true;
  };
  if (!watchRadio()) {
    const t = setInterval(() => { if (watchRadio()) clearInterval(t); }, 500);
    setTimeout(() => clearInterval(t), 60_000);
  }

  // A play is 30 seconds of audible listening (half of a shorter song); skips stay free.
  window.addEventListener('xtrata:radio-listened', (e) => {
    const d = (e as CustomEvent).detail;
    if (previewLive(preview)) advancePreview({ kind: 'listened', at: Date.now() });
    if (d && Number.isSafeInteger(d.song) && typeof d.id === 'string' && /^[0-9a-f]{32}$/.test(d.id)) { loadCatalogue(); const n = songName(d.song, titles.get(d.song)); void ppp.onListened({ song: d.song, id: d.id, title: n.title || undefined, artist: n.artist || undefined }); }
  });
  window.addEventListener('xtrata:wallet-changed', () => void ppp.refresh());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void ppp.refresh(); });
  setInterval(() => { if (!document.hidden && (paidHost || ppp.snapshot().step !== 'off')) void ppp.refresh(); }, 15000);
  void ppp.refresh();
}
