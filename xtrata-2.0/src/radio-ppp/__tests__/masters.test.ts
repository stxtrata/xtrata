// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createMasters, priceText, releaseKind } from '../masters';

const ME = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
const flush = () => new Promise((r) => setTimeout(r, 0));

function setup(routes: Record<string, () => any>) {
  const mount = document.createElement('div');
  const seen: boolean[] = [];
  window.addEventListener('xtrata:radio-masters', (e) => seen.push((e as CustomEvent).detail.has));
  const played: number[] = [];
  let changed = () => {};
  const m = createMasters(mount, {
    json: async (url) => { const key = Object.keys(routes).find((k) => url.startsWith(k)); if (!key) throw new Error('404 ' + url); return routes[key](); },
    play: (id) => played.push(id), changed: () => changed(), now: () => Date.now()
  });
  changed = () => m.render(ME);
  return { mount, seen, played, m };
}
const SONGS = { songs: [{ id: 3645, title: 'Pocket Full of Quarters', artist: 'Xtrata Arcade' }, { id: 3646, title: 'Continue Screen', artist: 'Xtrata Arcade' }] };
const COUNTS = { tracks: [{ id: 3645, paid_plays: 12, onchain_likes: 3 }, { id: 3646, paid_plays: 0, onchain_likes: 0 }] };

describe('the Masters tab', () => {
  beforeEach(() => { localStorage.clear(); });

  it('appears for a player holding songs, lists them with their plays and likes, and a tap plays one', async () => {
    const t = setup({ '/radio/release/songs': () => SONGS, '/radio/release/by': () => ({ releases: [] }), '/radio/counts': () => COUNTS });
    t.m.render(ME);
    await flush(); await flush();
    expect(t.seen.at(-1)).toBe(true);
    const rows = [...t.mount.querySelectorAll('.mst-song')];
    expect(rows.map((r) => r.querySelector('b')!.textContent)).toEqual(['Pocket Full of Quarters', 'Continue Screen']);
    expect(rows[0].querySelector('.mst-stats')!.textContent).toBe('▶ 12♥ 3');
    expect(rows[1].querySelector('.mst-stats')!.textContent).toBe('▶ 0♥ 0'); // a real zero, read from the chain record
    (rows[1].querySelector('button') as HTMLButtonElement).click();
    expect(t.played).toEqual([3646]);
    expect(t.mount.textContent).toContain('None yet');
  });

  it('stays hidden for a player with no masters (an image or an award record is not a master)', async () => {
    const t = setup({ '/radio/release/songs': () => ({ songs: [] }), '/radio/release/by': () => ({ releases: [] }), '/radio/counts': () => COUNTS });
    t.m.render(ME);
    await flush(); await flush();
    expect(t.seen).toEqual([false]);
    expect(t.mount.children.length).toBe(0);
  });

  it('shows the player\'s releases with kind, price, sales and how many players have it', async () => {
    const rel = { id: 'a'.repeat(16), title: 'Arcade Nights', subtitle: '', tracks: [{ id: 3645 }, { id: 3646 }], cover: null, added: 7, price: '2500000', sold: 3 };
    const t = setup({ '/radio/release/songs': () => SONGS, '/radio/release/by': () => ({ releases: [rel] }), '/radio/counts': () => COUNTS });
    t.m.render(ME);
    await flush(); await flush();
    const card = t.mount.querySelector('.mst-rel')!;
    expect(card.textContent).toContain('Arcade Nights');
    expect(card.textContent).toContain('EP · 2 songs');
    expect(card.textContent).toContain('2.5 STX');
    expect(card.textContent).toContain('3 sold');
    expect(card.textContent).toContain('In 7 players');
  });

  it('says so when the plays cannot be read, never a zero', async () => {
    const t = setup({ '/radio/release/songs': () => SONGS, '/radio/release/by': () => ({ releases: [] }) });
    t.m.render(ME);
    await flush(); await flush();
    expect(t.mount.querySelector('.mst-song .mst-stats')!.textContent).toBe('Plays unavailable');
  });

  it('hides the tab when there is no player to show', () => {
    const t = setup({});
    t.m.render(undefined);
    expect(t.seen).toEqual([false]);
  });
});

describe('wording', () => {
  it('names a release by its size', () => { expect([1, 2, 5, 6, 12].map(releaseKind)).toEqual(['Single', 'EP', 'EP', 'Album', 'Album']); });
  it('shows a price in STX', () => { expect(['0', '100000', '2500000', '1000000000', 'x'].map(priceText)).toEqual(['Free', '0.1 STX', '2.5 STX', '1000 STX', 'Price unavailable']); });
});
