// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import { createUmbrella, type UmbrellaDeps } from '../umbrella';
import { signListenerStatement, validateListenerStatement, type ListenerStatement } from '../../lib/listening-wallet/listener';

const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const PK = key(), AK = key(), OTHER = key();
const PLAYER = addr(PK), A = addr(AK), B = addr(OTHER), LINKED = 'SP2CDR1G2FSWB09PC5E258JPJ8HSQ0BZW8DQVMAA';
const NOW = Date.parse('2026-12-01T12:00:00Z');
const DAY = 24 * 3600_000;
const flush = async () => { for (let i = 0; i < 6; i++) await new Promise((ok) => setTimeout(ok, 0)); };
/** The statement a wallet popup was asked to sign, rebuilt from its Clarity tuple. */
const fromData = (data: any): ListenerStatement => {
  const m = data.message.data;
  return { action: m.action.data, listener: m.listener.data, wallet: m.wallet.data, issued: Number(m.issued.value) };
};
const base = { listener: PLAYER, linked: LINKED, members: [] as any[], hiddenCount: 0, primary: { wallet: LINKED, source: 'linked', setAt: null }, previous: null, nextPrimaryAt: null, own: true };

function setup(o: { view?: any; signAs?: string; canSign?: boolean; failSongs?: string[]; names?: Record<string, string> } = {}) {
  let view = o.view ?? { ...base };
  const posted: any[] = [];
  let signAs = o.signAs ?? AK;
  const deps: UmbrellaDeps = {
    json: vi.fn(async (url: string, init?: RequestInit) => {
      if (url.startsWith('/radio/release/songs')) {
        const w = new URL('https://x' + url).searchParams.get('wallet')!;
        if (o.failSongs?.includes(w)) throw new Error('down');
        return { songs: w === A ? [{ id: 6344, title: 'Astro Blaster', artist: 'Xtrata Arcade' }] : [], more: false };
      }
      if (url === '/radio/listener' && init?.method === 'POST') {
        const body = JSON.parse(String(init.body));
        const r = body.request;
        if (r.action !== 'read') posted.push(body);
        if (r.action === 'join') view = { ...view, members: [...view.members, { wallet: r.wallet, joinedAt: NOW }] };
        if (r.action === 'leave') view = { ...view, members: view.members.filter((m: any) => m.wallet !== r.wallet) };
        if (r.action === 'hide') view = { ...view, members: view.members.map((m: any) => (m.wallet === r.wallet ? { ...m, hidden: true } : m)) };
        return { view };
      }
      if (url.startsWith('/radio/listener?listener=')) return { view: { ...view, own: false } };
      throw new Error('unexpected ' + url);
    }),
    player: () => ({ root: PLAYER, unlocked: true, canSign: o.canSign ?? true }),
    hasStacksWallet: () => true,
    signWallet: vi.fn(async (_wallet: string, data: any) => signListenerStatement(fromData(data), signAs)),
    signListener: vi.fn(async (action, wallet, _name, issued) => {
      const request = validateListenerStatement({ action, listener: PLAYER, wallet, issued: issued ?? NOW }, NOW);
      return { request, signature: signListenerStatement(request, PK) };
    }),
    readOwn: vi.fn(async () => { const request = { action: 'read' as const, listener: PLAYER, wallet: PLAYER, issued: NOW }; return { request, signature: signListenerStatement(request, PK) }; }),
    resolveName: vi.fn(async (name: string) => (o.names ?? { 'audionals.btc': A })[name] ?? null),
    nameOf: (a) => (a === LINKED ? 'jim.btc' : a === A ? 'audionals.btc' : undefined),
    who: (a) => (a === LINKED ? 'jim.btc' : a === A ? 'audionals.btc' : a.slice(0, 6)),
    showBox: vi.fn(),
    busy: () => false,
    changed: () => {},
    now: () => NOW
  };
  const u = createUmbrella(deps);
  const nodes = () => (u.body(true) ?? []).flatMap((n) => [n, ...Array.from(n.querySelectorAll('*'))]);
  const text = () => (u.body(true) ?? []).map((n) => n.textContent).join('\n');
  const click = (label: string | RegExp) => {
    const b = nodes().find((n) => n.tagName === 'BUTTON' && (typeof label === 'string' ? n.textContent === label : label.test(n.textContent || ''))) as HTMLButtonElement | undefined;
    if (!b) throw new Error('no button ' + label + ' in:\n' + text());
    return b;
  };
  const type = (value: string) => { const i = nodes().find((n) => n.tagName === 'INPUT' && (n as HTMLInputElement).type === 'text') as HTMLInputElement; i.value = value; i.oninput!(new Event('input')); };
  const ready = async () => { u.body(true); await flush(); };
  return { u, deps, posted, text, click, type, ready, signAs: (k: string) => { signAs = k; } };
}

describe('your wallets (umbrella.ts)', () => {
  it('a short section: main name, wallets, one add button, songs folded; the summary says how many', async () => {
    const s = setup({ view: { ...base, members: [{ wallet: A, joinedAt: NOW - DAY, hidden: true }] } });
    await s.ready();
    expect(s.deps.readOwn).toHaveBeenCalled();
    const t = s.text();
    expect(t).toContain('Main name: jim.btc (your linked wallet)');
    expect(t).toContain('1 of 10 wallets joined. Album wallets are part of your player already and never count.');
    expect(t).toMatch(/audionals\.btc · hidden.*main name from/s);
    expect(s.click('＋ Add a wallet')).toBeTruthy();
    expect(t).not.toContain('Astro Blaster'); // folded until opened
    expect(s.u.summary()).toBe('jim.btc + 1 wallet');
  });
  it('the summary is read even while the section is closed', async () => {
    const s = setup({ view: { ...base, members: [{ wallet: A, joinedAt: NOW }, { wallet: B, joinedAt: NOW }] } });
    expect(s.u.body(false)).toEqual([]);
    await flush();
    expect(s.u.summary()).toBe('jim.btc + 2 wallets');
  });
  it('the walk: warning, then a .btc name looked up, then the wallet signs, then the box, then done', async () => {
    const s = setup();
    await s.ready();
    s.click('＋ Add a wallet').click();
    expect(s.text()).toContain('Add a wallet · step 1 of 4');
    expect(s.text()).toContain('Anyone can see that a joined wallet and this player belong to the same holder');
    s.click('I understand, continue').click();
    expect(s.text()).toContain('step 2 of 4');
    expect(s.text()).toContain('this page’s Switch button changes something else');
    s.type('Audionals.btc');
    s.click('Next').click(); await flush();
    expect(s.deps.resolveName).toHaveBeenCalledWith('audionals.btc');
    expect(s.text()).toContain('step 3 of 4');
    expect(s.text()).toContain(`audionals.btc · ${A}`);
    s.click('Sign').click(); await flush();
    expect(s.posted).toHaveLength(1);
    expect(s.posted[0].request).toMatchObject({ action: 'join', listener: PLAYER, wallet: A, issued: NOW });
    expect(s.posted[0].walletSignature).toBeTruthy(); expect(s.posted[0].listenerSignature).toBeTruthy();
    const t = s.text();
    expect(t).toContain('Added ✓');
    expect(t).toContain('audionals.btc is under your player');
    expect(t).toContain('1 song now count as this player’s.');
    expect(t).toMatch(/It can be your main name from/);
    s.click('Add another wallet').click();
    expect(s.text()).toContain('Which wallet next?');
    s.click('Cancel').click();
    expect(s.text()).toContain('audionals.btc · joined');
  });
  it('started from Release music, the walk ends with a way back there', async () => {
    const s = setup();
    await s.ready();
    let back = 0;
    s.u.addWallet({ label: 'Back to Release music', go: () => { back++; } });
    expect(s.text()).toContain('Add a wallet · step 1 of 4');
    s.click('I understand, continue').click();
    s.type('audionals.btc');
    s.click('Next').click(); await flush();
    s.click('Sign').click(); await flush();
    expect(s.text()).toContain('audionals.btc is under your player');
    s.click('Back to Release music').click();
    expect(back).toBe(1);
    expect(s.u.walking()).toBe(false);
    // Started from the list, it does not offer it.
    s.click('＋ Add a wallet').click();
    expect(s.text()).not.toContain('Back to Release music');
  });
  it('an unknown name, the player itself or a wallet already in are caught at step 2', async () => {
    const s = setup({ view: { ...base, members: [{ wallet: A, joinedAt: NOW }] } });
    await s.ready();
    s.click('＋ Add a wallet').click(); s.click('I understand, continue').click();
    s.type('nobody.btc'); s.click('Next').click(); await flush();
    expect(s.text()).toContain('Could not find a wallet for nobody.btc');
    s.type(PLAYER); s.click('Next').click(); await flush();
    expect(s.text()).toContain('That is this player itself');
    s.type(LINKED); s.click('Next').click(); await flush();
    expect(s.text()).toContain('jim.btc is under this player already');
    s.type('hello'); s.click('Next').click(); await flush();
    expect(s.text()).toContain('Enter the wallet’s SP address, or its .btc name.');
  });
  it('the wallet signing as another account is caught before the box, with a way on', async () => {
    const s = setup({ signAs: OTHER });
    await s.ready();
    s.click('＋ Add a wallet').click(); s.click('I understand, continue').click();
    s.type(A); s.click('Next').click(); await flush();
    s.click('Sign').click(); await flush();
    expect(s.deps.signListener).not.toHaveBeenCalled();
    expect(s.text()).toContain(`signed as ${B.slice(0, 6)} (${B}), not the wallet above`);
    // Switch and sign again...
    s.signAs(AK);
    s.click('I switched: sign again').click(); await flush();
    expect(s.posted.at(-1).request.wallet).toBe(A);
  });
  it('or add the account it signed as instead', async () => {
    const s = setup({ signAs: OTHER });
    await s.ready();
    s.click('＋ Add a wallet').click(); s.click('I understand, continue').click();
    s.type(A); s.click('Next').click(); await flush();
    s.click('Sign').click(); await flush();
    s.click(/^Add SP\w+ instead$/).click();
    expect(s.text()).toContain(B);
    s.click('Sign').click(); await flush();
    expect(s.posted.at(-1).request.wallet).toBe(B);
  });
  it('step 4 points at the box while it waits, with a Show me button', async () => {
    const s = setup();
    let release!: () => void;
    (s.deps.signListener as any).mockImplementationOnce(async (action: any, wallet: string, _n: any, issued: number) => {
      await new Promise<void>((ok) => { release = ok; });
      const request = validateListenerStatement({ action, listener: PLAYER, wallet, issued }, NOW);
      return { request, signature: signListenerStatement(request, PK) };
    });
    await s.ready();
    s.click('＋ Add a wallet').click(); s.click('I understand, continue').click();
    s.type(A); s.click('Next').click(); await flush();
    s.click('Sign').click(); await flush();
    expect(s.text()).toContain('step 4 of 4');
    expect(s.text()).toContain('tap “Add it”');
    s.click('Show me the box').click();
    expect(s.deps.showBox).toHaveBeenCalled();
    release(); await flush();
    expect(s.text()).toContain('Added ✓');
  });
  it('a stopped box goes back to step 3 and says nothing changed', async () => {
    const s = setup();
    (s.deps.signListener as any).mockRejectedValueOnce(new Error('Cancelled in the listening wallet.'));
    await s.ready();
    s.click('＋ Add a wallet').click(); s.click('I understand, continue').click();
    s.type(A); s.click('Next').click(); await flush();
    s.click('Sign').click(); await flush();
    expect(s.text()).toContain('step 3 of 4');
    expect(s.text()).toContain('Stopped. Nothing changed.');
    expect(s.posted).toHaveLength(0);
  });
  it('songs across the wallets, when opened; a wallet that cannot be read says unavailable', async () => {
    const s = setup({ view: { ...base, members: [{ wallet: A, joinedAt: NOW }] }, failSongs: [LINKED] });
    await s.ready();
    const fold = (s.u.body(true) ?? []).find((n) => n.tagName === 'DETAILS') as HTMLDetailsElement;
    fold.open = true; fold.ontoggle!(new Event('toggle'));
    s.u.body(true); await flush();
    const t = s.text();
    expect(t).toContain('#6344 · Astro Blaster · Xtrata Arcade');
    expect(t).toContain('jim.btc: unavailable right now');
    expect(t).toContain('1 songs so far; 1 wallet could not be read.');
  });
  it('take out and hide are the player’s alone; the main name waits 7 days', async () => {
    const s = setup({ view: { ...base, linked: null, primary: null, members: [{ wallet: A, joinedAt: NOW - 8 * DAY }] } });
    await s.ready();
    expect(s.click('Make main name')).toBeTruthy();
    s.click('Hide').click(); await flush();
    expect(s.posted.at(-1)).toMatchObject({ request: { action: 'hide', wallet: A } });
    expect(s.posted.at(-1).walletSignature).toBeUndefined();
    s.click('Take out').click(); await flush();
    expect(s.posted.at(-1).request.action).toBe('leave');
    expect(s.text()).toContain('0 of 10 wallets joined');
  });
  it('a wallet steps out of someone else’s player with its own signature alone', async () => {
    const s = setup();
    await s.ready();
    const fold = (s.u.body(true) ?? []).filter((n) => n.tagName === 'DETAILS')[1] as HTMLDetailsElement;
    fold.open = true; fold.ontoggle!(new Event('toggle'));
    s.type(A);
    s.click('Take it out').click(); await flush();
    expect(s.posted.at(-1)).toMatchObject({ request: { action: 'leave', listener: '', wallet: A } });
    expect(s.posted.at(-1).listenerSignature).toBeUndefined();
    expect(s.deps.signListener).not.toHaveBeenCalled();
  });
  it('says where credit goes: the chosen main name (stage 2), returns still only to the linked wallet', async () => {
    const s = setup({ view: { ...base, members: [{ wallet: A, joinedAt: NOW - 8 * DAY }], primary: { wallet: A, source: 'chosen', setAt: NOW - DAY } } });
    await s.ready();
    expect(s.text()).toContain('Your plays, likes and awards are credited to audionals.btc, your main name. Returns still go only to jim.btc.');
    expect(s.u.chosenMain()).toBe(A);
    const t = setup();
    await t.ready();
    expect(t.text()).toContain('Choose a main name and your plays, likes and awards are credited to it.');
    expect(t.u.chosenMain()).toBeUndefined();
  });
  it('an old box: it says so and joins nothing', () => {
    const s = setup({ canSign: false });
    expect(s.text()).toContain('needs an update');
  });
});
