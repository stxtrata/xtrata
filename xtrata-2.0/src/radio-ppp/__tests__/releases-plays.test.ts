// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { createReleases, type ReleasesDeps } from '../releases';
import { SEND_MANY } from '../../lib/music-releases/release';

/**
 * Buying an edition with plays included (claude/album-onboarding-sales-plan.md): a new album wallet of the player,
 * proven theirs, goes with the order; one approval in the connected wallet pays the artist and that wallet together.
 */
const ARTIST = 'SP10W2EEM757922QTVDZZ5CSEW55JEFNN30J69TM7';
const ME = 'SP1SY289GQAHCH7JZ1MSS5VMPNPH8GEK2DPRKKJ6N';
const MAIN = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';
const SLOT = 'SP1FVCANW8KX51C70JJAFTES86SR48CPP6F2ANQKP';
const REL = '0123456789abcdef';
const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
const view = { id: REL, title: 'Test Press', subtitle: 'First Edition · Vinyl', tracks: [{ id: 6344, title: 'Astro Blaster in the Sky', artist: 'Xtrata Arcade' }], cover: null, paidOnly: true,
  artist: ARTIST, added: 0, price: '1000000', sold: 0, edition: { terms: { plays: '100000', playsApprox: 285 }, content: { format: 'vinyl', size: 5 } } };

function setup() {
  window.history.replaceState(null, '', '/radio?release=' + REL);
  const store = new Map<string, string>();
  const world = { posts: [] as [string, any][], taken: new Set<number>([1]), paid: false, arrived: 0, splitPays: [] as any[], bound: [] as number[] };
  const binding = (slot: number) => ({ root: ME, slot, address: SLOT, issued: 1, rootSignature: 'aa', slotSignature: 'bb' });
  const order = (slot: number) => ({ order: 'aaaaaaaaaaaaaaaa', release: REL, to: ARTIST, amount: '1000000', memo: 'buy aaaaaaaaaaaaaaaa', status: world.paid ? 'paid' : 'pending',
    split: { contract: SEND_MANY, artist: ARTIST, artistAmount: '900000', playsTo: SLOT, plays: '100000', playsMemo: 'plays aaaaaaaaaaaaaaaa', slot } });
  const deps: ReleasesDeps = {
    json: vi.fn(async (url: string, init?: RequestInit) => {
      const body = init?.body ? JSON.parse(String(init.body)) : undefined;
      if (init?.method === 'POST') world.posts.push([url, body]);
      if (url === '/radio/release/config') return { enabled: true, sales: true, copies: false, playsIncluded: true };
      if (url.startsWith('/radio/release/view')) return view;
      if (url === '/radio/release/shelf') {
        if (body.request.action === 'list') return { albums: [], archived: [] };
        if (!body.fund) throw new Error('This edition comes with plays: your player needs a wallet for it.');
        if (world.taken.has(body.fund.slot)) throw new Error('That wallet number was just taken. Trying the next one…');
        return { albums: [], archived: [], pay: order(body.fund.slot) };
      }
      if (url === '/radio/release/paid') return order(2);
      throw new Error('unexpected ' + url);
    }),
    main: () => MAIN,
    sign: vi.fn(async () => 'ab'.repeat(65)),
    pay: vi.fn(async () => { throw new Error('a plain transfer cannot pay a split order'); }),
    paySplit: vi.fn(async (main, o) => { world.splitPays.push([main, o]); world.paid = true; return '0x' + 'e'.repeat(64); }),
    album: { next: async () => 1, bind: async (slot) => { world.bound.push(slot); return binding(slot); } },
    albumArrived: () => { world.arrived++; },
    signShelf: vi.fn(async (action, release) => ({ request: { action, release: release ?? '', player: ME, issued: 1 }, signature: 'cd'.repeat(65) })),
    player: () => ({ address: ME, unlocked: true }),
    open: () => {},
    who: (a) => (a === ARTIST ? 'jim.btc' : String(a).slice(0, 6)),
    art: { song: () => '', cover: () => '' },
    audition: { state: () => 'idle', toggle: () => {} } as never,
    changed: () => {},
    store: { get: (k) => store.get(k) ?? null, set: (k, v) => { if (v === null) store.delete(k); else store.set(k, v); } },
    now: () => Date.now()
  };
  const r = createReleases(deps);
  const ready = async () => { for (let i = 0; i < 3; i++) { r.sync(); await flush(); } };
  const text = () => r.banner().map((e) => e.textContent ?? '').join(' ').replace(/\s+/g, ' ');
  const press = (label: RegExp) => { const b = r.banner().flatMap((e) => [...e.querySelectorAll('button')]).find((x) => label.test(x.textContent || '')) as HTMLButtonElement; if (!b) throw new Error('no button ' + label); b.click(); };
  return { r, deps, world, ready, text, press };
}

describe('buying an edition with plays included', () => {
  it('says where the money goes, makes the album wallet (the next free number), and pays both in one approval', async () => {
    const s = setup();
    await s.ready();
    expect(s.text()).toContain('1 STX, paid in one go: 0.9 STX goes straight to jim.btc, and 0.1 STX goes into a new album wallet in your player, as about 285 plays of this album');
    s.press(/^Buy/); await s.ready();
    expect(s.world.bound).toEqual([1, 2]); // number 1 was taken a moment ago: the next one
    const add = s.world.posts.filter(([u, b]) => u === '/radio/release/shelf' && b.request.action === 'add').at(-1)![1];
    expect(add.fund).toMatchObject({ root: ME, slot: 2, address: SLOT });
    // With a wallet connected, Buy goes straight on to the one approval (never a plain transfer).
    expect(s.deps.pay).not.toHaveBeenCalled();
    expect(s.world.splitPays[0][0]).toBe(MAIN);
    expect(s.world.splitPays[0][1].split).toMatchObject({ artistAmount: '900000', plays: '100000', playsTo: SLOT });
    await vi.waitFor(() => expect(s.world.arrived).toBe(1)); // paid: the player's albums are read again
  });
});

it('without a connected wallet: no hand-made transfer is offered, only connecting one', async () => {
  const s = setup();
  (s.deps as any).main = () => undefined;
  await s.ready();
  s.press(/^Buy/); await s.ready();
  expect(s.text()).toContain('Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.');
  expect(s.text()).not.toContain('Memo');
});

describe('paying from the player itself (claude/radio-pay-from-player.md)', () => {
  const withPlayer = (balance: bigint | undefined, can = true) => {
    const s = setup();
    (s.deps as any).main = () => undefined;
    const pays: any[] = [];
    (s.deps as any).playerPay = { can: () => can, balance: () => balance, fee: (split: boolean) => (split ? 6000n : 3000n), pay: vi.fn(async (o: any, title: string) => { pays.push([o, title]); s.world.paid = true; return '0x' + 'f'.repeat(64); }) };
    return { ...s, pays };
  };

  it('with enough in the player, buying from it comes first and pays the order (both parts) through the box', async () => {
    const s = withPlayer(2_000_000n);
    await s.ready();
    expect(s.text()).not.toContain('not enough');
    s.press(/from my player/); await s.ready();
    expect(s.pays).toHaveLength(1);
    expect(s.pays[0][0]).toMatchObject({ order: 'aaaaaaaaaaaaaaaa', to: ARTIST, amount: '1000000', split: { playsTo: SLOT, plays: '100000' } });
    expect(s.pays[0][1]).toBe('Test Press');
    await vi.waitFor(() => expect(s.world.arrived).toBe(1));
  });

  it('not enough says how much it has and what it needs, and offers a Stacks wallet instead', async () => {
    const s = withPlayer(400_000n);
    await s.ready();
    expect(s.text()).toContain('Your player has 0.4 STX: not enough for 1 STX and the network fee (1.006 STX in all). Add plays under You, or pay from a Stacks wallet.');
    const labels = s.r.banner().flatMap((e) => [...e.querySelectorAll('button')]).map((b) => b.textContent);
    expect(labels.some((l) => /from my player/.test(l || ''))).toBe(false);
    expect(labels).toContain('Buy · 1 STX');
  });

  it('a player whose box cannot buy yet is not offered it', async () => {
    const s = withPlayer(2_000_000n, false);
    await s.ready();
    expect(s.text()).not.toMatch(/from my player|Your player has/);
  });
});
