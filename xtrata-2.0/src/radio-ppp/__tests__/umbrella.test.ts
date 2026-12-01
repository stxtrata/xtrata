// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import { createUmbrella, type UmbrellaDeps } from '../umbrella';
import { signListenerStatement, validateListenerStatement, type ListenerStatement } from '../../lib/listening-wallet/listener';

const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const PK = key(), AK = key(), OTHER = key();
const PLAYER = addr(PK), A = addr(AK), LINKED = 'SP2CDR1G2FSWB09PC5E258JPJ8HSQ0BZW8DQVMAA';
const NOW = Date.parse('2026-12-01T12:00:00Z');
const DAY = 24 * 3600_000;
const flush = async () => { for (let i = 0; i < 5; i++) await new Promise((ok) => setTimeout(ok, 0)); };
/** The statement a wallet popup was asked to sign, rebuilt from its Clarity tuple. */
const fromData = (data: any): ListenerStatement => {
  const m = data.message.data;
  return { action: m.action.data, listener: m.listener.data, wallet: m.wallet.data, issued: Number(m.issued.value) };
};

function setup(o: { view?: any; signAs?: string; canSign?: boolean; failSongs?: string[] } = {}) {
  let view = o.view ?? { listener: PLAYER, linked: LINKED, members: [], hiddenCount: 0, primary: { wallet: LINKED, source: 'linked', setAt: null }, previous: null, nextPrimaryAt: null, own: true };
  const posted: any[] = [];
  const deps: UmbrellaDeps = {
    json: vi.fn(async (url: string, init?: RequestInit) => {
      if (url.startsWith('/radio/release/songs')) {
        const w = new URL('https://x' + url).searchParams.get('wallet')!;
        if (o.failSongs?.includes(w)) throw new Error('down');
        return { songs: w === A ? [{ id: 6344, title: 'Astro Blaster', artist: 'Xtrata Arcade' }] : [], more: false };
      }
      if (url === '/radio/listener' && init?.method === 'POST') {
        const body = JSON.parse(String(init.body)); if (body.request.action !== 'read') posted.push(body);
        const r = body.request;
        if (r.action === 'join') view = { ...view, members: [...view.members, { wallet: r.wallet, joinedAt: NOW }] };
        if (r.action === 'leave') view = { ...view, members: view.members.filter((m: any) => m.wallet !== r.wallet) };
        if (r.action === 'hide') view = { ...view, members: view.members.map((m: any) => (m.wallet === r.wallet ? { ...m, hidden: true } : m)) };
        return { view };
      }
      if (url.startsWith('/radio/listener?listener=')) return { view: { ...view, own: false } };
      throw new Error('unexpected ' + url);
    }),
    player: () => ({ root: PLAYER, unlocked: true, canSign: o.canSign ?? true }),
    connected: () => A,
    hasStacksWallet: () => true,
    signWallet: vi.fn(async (_wallet: string, data: any) => signListenerStatement(fromData(data), o.signAs ?? AK)),
    signListener: vi.fn(async (action, wallet, _name, issued) => {
      const request = validateListenerStatement({ action, listener: PLAYER, wallet, issued: issued ?? NOW }, NOW);
      return { request, signature: signListenerStatement(request, PK) };
    }),
    readOwn: vi.fn(async () => { const request = { action: 'read' as const, listener: PLAYER, wallet: PLAYER, issued: NOW }; return { request, signature: signListenerStatement(request, PK) }; }),
    nameOf: (a) => (a === LINKED ? 'jim.btc' : undefined),
    who: (a) => (a === LINKED ? 'jim.btc' : a.slice(0, 6)),
    busy: () => false,
    changed: () => {},
    now: () => NOW
  };
  const u = createUmbrella(deps);
  const text = () => (u.body(true) ?? []).map((n) => n.textContent).join('\n');
  const click = (label: string | RegExp) => {
    const b = (u.body(true) ?? []).flatMap((n) => [n, ...Array.from(n.querySelectorAll('*'))]).find((n) => n.tagName === 'BUTTON' && (typeof label === 'string' ? n.textContent === label : label.test(n.textContent || ''))) as HTMLButtonElement | undefined;
    if (!b) throw new Error('no button ' + label);
    return b;
  };
  const tick = () => { const box = (u.body(true) ?? []).flatMap((n) => Array.from(n.querySelectorAll('input[type=checkbox]')))[0] as HTMLInputElement; box.checked = true; box.onchange!(new Event('change')); };
  return { u, deps, posted, text, click, tick };
}

describe('your wallets (umbrella.ts)', () => {
  it('reads the player’s own list, shows the main name and the songs across the wallets', async () => {
    const s = setup({ view: { listener: PLAYER, linked: LINKED, members: [{ wallet: A, joinedAt: NOW - DAY, hidden: true }], hiddenCount: 0, primary: { wallet: LINKED, source: 'linked', setAt: null }, previous: null, nextPrimaryAt: null, own: true } });
    s.u.body(true); await flush(); s.u.body(true); await flush();
    expect(s.deps.readOwn).toHaveBeenCalled();
    const t = s.text();
    expect(t).toContain('jim.btc (your linked wallet)');
    expect(t).toContain('Wallets under this player (1 of 10)');
    expect(t).toMatch(/SP\w{4} · hidden can be the main name from/);
    expect(t).toContain('#6344 · Astro Blaster · Xtrata Arcade');
    expect(t).toContain('1 songs in all, under one holder.');
  });
  it('a wallet that cannot be read says unavailable, never no songs', async () => {
    const s = setup({ failSongs: [LINKED] });
    s.u.body(true); await flush(); s.u.body(true); await flush();
    expect(s.text()).toContain('jim.btc: unavailable right now');
    expect(s.text()).toContain('1 wallet could not be read');
  });
  it('adding needs the warning ticked, then the wallet signs as itself and the box signs the same statement', async () => {
    const s = setup();
    s.u.body(true); await flush();
    expect(s.text()).toContain('Joining wallets ties them together in public');
    expect(s.click('Add this wallet').disabled).toBe(true);
    s.tick();
    const add = s.click('Add this wallet');
    expect(add.disabled).toBe(false);
    add.click(); await flush();
    expect(s.posted).toHaveLength(1);
    const b = s.posted[0];
    expect(b.request).toMatchObject({ action: 'join', listener: PLAYER, wallet: A, issued: NOW });
    expect(b.walletSignature).toBeTruthy(); expect(b.listenerSignature).toBeTruthy();
    expect(s.text()).toContain('Added ✓');
    // The tick is asked for again next time.
    expect(s.click('Add this wallet').disabled).toBe(true);
  });
  it('a wallet signing as another account is caught before the box is asked', async () => {
    const s = setup({ signAs: OTHER });
    s.u.body(true); await flush(); s.tick();
    s.click('Add this wallet').click(); await flush();
    expect(s.deps.signListener).not.toHaveBeenCalled();
    expect(s.posted).toHaveLength(0);
    expect(s.text()).toContain(`Your wallet signed as ${addr(OTHER)}, not ${A}`);
  });
  it('take out and hide are the player’s alone; the main name waits 7 days', async () => {
    const s = setup({ view: { listener: PLAYER, linked: null, members: [{ wallet: A, joinedAt: NOW - 8 * DAY }], hiddenCount: 0, primary: null, previous: null, nextPrimaryAt: null, own: true } });
    s.u.body(true); await flush();
    expect(s.click('Make main name')).toBeTruthy();
    s.click('Hide').click(); await flush();
    expect(s.posted.at(-1)).toMatchObject({ request: { action: 'hide', wallet: A } });
    expect(s.posted.at(-1).walletSignature).toBeUndefined();
    s.click('Take out').click(); await flush();
    expect(s.posted.at(-1).request.action).toBe('leave');
    expect(s.text()).toContain('No other wallets yet.');
  });
  it('a wallet steps out of someone else’s player with its own signature alone', async () => {
    const s = setup();
    s.u.body(true); await flush();
    const input = (s.u.body(true) ?? []).flatMap((n) => Array.from(n.querySelectorAll('input[type=text]'))).at(-1) as HTMLInputElement;
    input.value = A; input.oninput!(new Event('input'));
    s.click('Take it out').click(); await flush();
    expect(s.posted.at(-1)).toMatchObject({ request: { action: 'leave', listener: '', wallet: A } });
    expect(s.posted.at(-1).listenerSignature).toBeUndefined();
    expect(s.deps.signListener).not.toHaveBeenCalled();
  });
  it('an old box: it says so and joins nothing', () => {
    const s = setup({ canSign: false });
    expect(s.text()).toContain('needs an update');
  });
});
