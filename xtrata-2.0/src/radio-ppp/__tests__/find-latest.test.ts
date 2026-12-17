// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { createFindBox, latestSongs, LATEST_SHOWN, type Song } from '../find';

const song = (id: number, artist = 'someone'): Song => ({ id, title: `Song ${id}`, artist });
// Out of order on purpose: inscription numbers, not list order, say which is newest.
const SONGS: Song[] = [song(315), song(6360, '3ai3'), song(8), song(6365), ...Array.from({ length: 20 }, (_, i) => song(1000 + i))];

describe('latest releases: the newest songs first', () => {
  it('orders by inscription number, newest first, and caps the list', () => {
    expect(latestSongs(SONGS, 3).map((s) => s.id)).toEqual([6365, 6360, 1019]);
    expect(latestSongs(SONGS).length).toBe(LATEST_SHOWN);
    expect(latestSongs([], 5)).toEqual([]);
  });
});

describe('latest releases on Browse', () => {
  async function open(deps: Partial<Parameters<typeof createFindBox>[1]> = {}) {
    const mount = document.createElement('div');
    const box = createFindBox(mount, { load: async () => SONGS, play: () => {}, current: () => null, locked: () => false, ...deps });
    box.load();
    await vi.waitFor(() => expect(mount.querySelector('#latest:not([hidden]) .find-latest-list li')).not.toBeNull());
    const ids = () => [...mount.querySelectorAll('.find-latest-list li .find-by')].map((n) => Number(n.textContent!.split('#').pop()));
    return { mount, box, ids };
  }

  it('shows the newest songs while nothing is searched, and more on request', async () => {
    const { mount, ids } = await open();
    expect(mount.querySelector('.find-latest-title')!.textContent).toBe('Latest releases');
    expect(ids().slice(0, 3)).toEqual([6365, 6360, 1019]);
    expect(ids().length).toBe(LATEST_SHOWN);
    (mount.querySelector('.find-latest-more') as HTMLButtonElement).click();
    expect(ids().length).toBe(LATEST_SHOWN * 2);
    // 24 songs in all: once they are all shown there is nothing more to ask for.
    (mount.querySelector('.find-latest-more') as HTMLButtonElement).click();
    expect(ids().length).toBe(SONGS.length);
    expect((mount.querySelector('.find-latest-more') as HTMLElement).hidden).toBe(true);
  });

  it('"Play newest first" starts the newest-first station; a picked song plays and carries on to older ones', async () => {
    const latest: Array<number | undefined> = [];
    const played: number[] = [];
    const { mount } = await open({ playLatest: (id) => latest.push(id), play: (id) => played.push(id) });
    (mount.querySelector('.find-latest-play') as HTMLButtonElement).click();
    expect(latest).toEqual([undefined]);                       // the radio picks the newest it can play
    (mount.querySelectorAll('.find-latest-list li .lt')[1] as HTMLButtonElement).click();
    expect(latest).toEqual([undefined, 6360]);
    expect(played).toEqual([]);                                // not a one-off play: the station continues from it
  });

  it('without the newest-first station, a tap still plays the song (and the button plays the newest)', async () => {
    const played: number[] = [];
    const { mount } = await open({ play: (id) => played.push(id) });
    (mount.querySelector('.find-latest-play') as HTMLButtonElement).click();
    (mount.querySelectorAll('.find-latest-list li .lt')[2] as HTMLButtonElement).click();
    expect(played).toEqual([6365, 1019]);
  });

  it('steps aside while searching or browsing an artist, and while an album is open', async () => {
    let locked = false;
    const { mount, box } = await open({ locked: () => locked });
    const input = mount.querySelector('.find-q') as HTMLInputElement;
    input.value = '3ai3'; input.dispatchEvent(new Event('input'));
    expect((mount.querySelector('#latest') as HTMLElement).hidden).toBe(true);
    expect(mount.querySelectorAll('.find-latest-list li').length).toBe(0);
    input.value = ''; input.dispatchEvent(new Event('input'));
    expect((mount.querySelector('#latest') as HTMLElement).hidden).toBe(false);
    locked = true; box.refresh();
    expect((mount.querySelector('#latest') as HTMLElement).hidden).toBe(true);
  });
});
