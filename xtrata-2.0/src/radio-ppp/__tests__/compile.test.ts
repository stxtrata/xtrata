// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { createCompile, type CompileDeps, type WalletSongs } from '../compile';
import { playerHash, type PlayerDefinition } from '../../lib/listening-wallet/gift-players';

const PLAYER = 'SP3H3HZJ7B9WJ7WJ1FJ2N6VQ9Q9K8DQ4N0TWQ3V4';
const JIM = 'SP10W2EE1Q8V1ZBN2C8RXW2XA4QV0Q6J69TM7';
const AUD = 'SP3JB6BCKV14CG25NF017CR7KRVSM8RAGHB52DWHX';
const NOW = Date.parse('2026-12-01T12:00:00Z');
const flush = async () => { for (let i = 0; i < 6; i++) await new Promise((ok) => setTimeout(ok, 0)); };

function setup(o: { songs?: WalletSongs[] | null; canSign?: boolean; refuse?: string; made?: any[] } = {}) {
  const posted: any[] = [];
  const songs: WalletSongs[] | null = o.songs === undefined ? [
    { wallet: PLAYER, songs: [] },
    { wallet: JIM, songs: [{ id: 1117, title: 'This Is #1', artist: 'Cicada' }, { id: 1120, title: 'Bass Sample 1', artist: 'Audionals' }] },
    { wallet: AUD, songs: [{ id: 3580, title: 'What Are You Waiting For?', artist: 'melophonic' }] }
  ] : o.songs;
  const deps: CompileDeps = {
    json: vi.fn(async (url: string, init?: RequestInit) => {
      if (url.startsWith('/radio/release/by')) return { releases: o.made ?? [] };
      if (url === '/radio/release/create') {
        const body = JSON.parse(String(init!.body)); posted.push(body);
        if (o.refuse) throw new Error(o.refuse);
        return { id: '0123456789abcdef', title: body.definition.title, tracks: body.definition.tracks.length, existing: false };
      }
      throw new Error('unexpected ' + url);
    }),
    player: () => ({ root: PLAYER, unlocked: true, canSign: o.canSign ?? true }),
    songs: () => songs,
    readSongs: vi.fn(),
    mainWallet: () => JIM,
    sign: vi.fn(async (definition: PlayerDefinition) => ({ definition, request: { artist: PLAYER, hash: playerHash(definition), issued: NOW }, signature: 'ab'.repeat(65) })),
    who: (a) => (a === JIM ? 'jim.btc' : a === AUD ? 'audionals.btc' : a.slice(0, 6)),
    showBox: vi.fn(),
    openMasters: vi.fn(),
    copy: vi.fn(async () => true),
    link: (id) => `https://radio.xtrata.xyz/radio.html?release=${id}`,
    busy: () => false,
    changed: () => {}
  };
  const c = createCompile(deps);
  const nodes = () => (c.body(true) ?? []).flatMap((n) => [n, ...Array.from(n.querySelectorAll('*'))]);
  const text = () => (c.body(true) ?? []).map((n) => n.textContent).join('\n');
  const click = (label: string | RegExp) => {
    const b = nodes().find((n) => n.tagName === 'BUTTON' && (typeof label === 'string' ? n.textContent === label : label.test(n.textContent || ''))) as HTMLButtonElement | undefined;
    if (!b) throw new Error('no button ' + label + ' in:\n' + text());
    return b;
  };
  const field = (label: string, value: string) => {
    const f = nodes().find((n) => n.tagName === 'LABEL' && n.querySelector('span')?.textContent === label)!;
    const i = f.querySelector('input') as HTMLInputElement; i.value = value; i.oninput!(new Event('input'));
  };
  return { c, deps, posted, text, click, field };
}

describe('make an album from your wallets (compile.ts)', () => {
  it('walks: pick songs in order across wallets, name it, confirm in the box, then its link', async () => {
    const s = setup();
    s.click('♫ Make an album').click(); s.click(/^A free album to share/).click();
    expect(s.deps.readSongs).toHaveBeenCalled();
    expect(s.text()).toContain('Free album · step 1 of 3');
    expect(s.click('Next').disabled).toBe(true);
    s.click(/What Are You Waiting For\?/).click();
    s.click(/This Is #1/).click();
    s.click(/Bass Sample 1/).click();
    s.click(/This Is #1/).click(); // taken out again
    expect(s.click(/What Are You Waiting For\?/).textContent).toMatch(/^1/);
    expect(s.click(/Bass Sample 1/).textContent).toMatch(/^2/);
    s.click('Next · 2 songs').click();
    expect(s.text()).toContain('step 2 of 3');
    s.field('Title', 'Across');
    s.click('Next').click();
    expect(s.text()).toContain('step 3 of 3');
    expect(s.text()).toContain('“Across” · jim.btc · 2 songs');
    s.click('Make the album').click(); await flush();
    expect(s.deps.sign).toHaveBeenCalledWith({ title: 'Across', subtitle: 'jim.btc', tracks: [3580, 1120], cover: null }, 2);
    expect(s.posted[0]).toMatchObject({ compilation: true, definition: { tracks: [3580, 1120] }, request: { artist: PLAYER } });
    expect(s.text()).toContain('Made: “Across”');
    expect(s.text()).toContain('https://radio.xtrata.xyz/radio.html?release=0123456789abcdef');
    s.click('Copy link').click(); await flush();
    expect(s.deps.copy).toHaveBeenCalledWith('https://radio.xtrata.xyz/radio.html?release=0123456789abcdef');
  });
  it('a wallet that cannot be read says so and offers none of its songs', () => {
    const s = setup({ songs: [{ wallet: PLAYER, songs: [] }, { wallet: JIM, songs: null }, { wallet: AUD, songs: undefined }] });
    s.click('♫ Make an album').click(); s.click(/^A free album to share/).click();
    const t = s.text();
    expect(t).toContain('jim.btc: unavailable right now (its songs are not offered)');
    expect(t).toContain('audionals.btc: checking…');
  });
  it('a title is needed, and a cover must be a number', () => {
    const s = setup();
    s.click('♫ Make an album').click(); s.click(/^A free album to share/).click();
    s.click(/This Is #1/).click(); s.click('Next · 1 song').click();
    s.click('Next').click();
    expect(s.text()).toContain('Give it a title.');
    s.field('Title', 'One'); s.field('Cover (optional)', 'cat');
    s.click('Next').click();
    expect(s.text()).toContain('A cover is an inscription number');
    s.field('Cover (optional)', '#3648');
    s.click('Next').click();
    expect(s.text()).toContain('step 3 of 3');
  });
  it('the server refusing (a song moved out) keeps the walk at step 3 with its reason', async () => {
    const s = setup({ refuse: 'Song #3580 is not in any of the wallets under this player.' });
    s.click('♫ Make an album').click(); s.click(/^A free album to share/).click();
    s.click(/What Are You Waiting For\?/).click(); s.click('Next · 1 song').click();
    s.field('Title', 'Gone'); s.click('Next').click();
    s.click('Make the album').click(); await flush();
    expect(s.text()).toContain('step 3 of 3');
    expect(s.text()).toContain('Song #3580 is not in any of the wallets under this player.');
  });
  it('lists the albums already made from the wallets', async () => {
    const s = setup({ made: [{ id: 'aaaaaaaaaaaaaaaa', title: 'Across', tracks: [{ id: 1 }, { id: 2 }], compilation: { listener: PLAYER } }, { id: 'bbbbbbbbbbbbbbbb', title: 'Plain', tracks: [{ id: 1 }] }] });
    s.c.body(true); await flush();
    const t = s.text();
    expect(t).toContain('Albums made from your wallets');
    expect(t).toContain('Across · 2 songs');
    expect(t).not.toContain('Plain');
  });
  it('starts by asking: an edition for the shop goes to Masters; a free album is this walk', () => {
    const s = setup();
    s.c.body(true);
    s.click('♫ Make an album').click();
    expect(s.text()).toContain('What are you making?');
    s.click(/^An edition for the shop/).click();
    expect(s.deps.openMasters).toHaveBeenCalled();
    expect(s.c.walking()).toBe(false);
  });
  it('an old box: it says so', () => {
    expect(setup({ canSign: false }).text()).toContain('needs an update');
  });
});
