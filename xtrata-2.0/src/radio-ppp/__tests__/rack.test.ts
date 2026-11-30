// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { albumHue, createRack, type RackAlbum } from '../rack';

const album = (o: Partial<RackAlbum> & { key: string }): RackAlbum => ({
  id: o.key.replace(/\W/g, '').padEnd(16, '0').slice(0, 16), title: 'Ordinals', by: 'Audionals', format: 'cd',
  songs: [{ id: 315, title: 'Entertainment' }, { id: 319, title: 'Russian Rampage' }], removable: false, archived: false, playing: false, ...o
});

function setup(list: RackAlbum[]) {
  const calls: string[] = [];
  let albums = list;
  const rack = createRack({
    albums: () => albums,
    art: () => '',
    play: (a, id) => calls.push(`play ${a.key}${id ? ' ' + id : ''}`),
    stop: (a) => calls.push(`stop ${a.key}`),
    archive: (a, away) => { calls.push(`${away ? 'away' : 'back'} ${a.key}`); albums = albums.map((x) => (x.key === a.key ? { ...x, archived: away } : x)); },
    remove: (a) => calls.push(`remove ${a.key}`),
    note: () => '', busy: () => false
  });
  const root = () => rack.render()!;
  const tap = (sel: string, text?: string) => {
    const b = [...root().querySelectorAll(sel)].find((x) => !text || x.textContent === text || x.getAttribute('aria-label')?.startsWith(text)) as HTMLElement;
    b.click();
  };
  return { rack, root, tap, calls, set: (l: RackAlbum[]) => { albums = l; } };
}

describe('the rack', () => {
  it('stands CDs spine-out and records in a crate, and is not there at all with no albums', () => {
    expect(setup([]).rack.render()).toBeNull();
    const t = setup([album({ key: 'f:a', title: 'Ordinals' }), album({ key: 'r:b', title: 'Test Pressing', format: 'vinyl', copy: 'No. 1 of 3' })]);
    expect(t.root().querySelectorAll('.rk-cds .rk-sp')).toHaveLength(1);
    expect(t.root().querySelectorAll('.rk-crate .rk-lp')).toHaveLength(1);
    expect(t.root().querySelector('.rk-sp')!.textContent).toContain('Ordinals');
    expect([...t.root().querySelectorAll('.rk-lab')].map((l) => l.textContent)).toEqual(['CDs · 1', 'Vinyl · 1']);
  });

  it('a tap takes an album out; turning it over shows its songs, a song plays that song, and Play album plays it all', () => {
    const t = setup([album({ key: 'f:a' })]);
    t.tap('.rk-sp');
    expect(t.root().querySelector('.rk-out')).not.toBeNull();
    expect(t.root().querySelector('.rk-sp')!.getAttribute('aria-expanded')).toBe('true');
    t.tap('.rk-btn', 'Turn over');
    expect(t.root().querySelector('.rk-card')!.classList.contains('is-back')).toBe(true);
    expect([...t.root().querySelectorAll('.rk-song')].map((s) => s.textContent)).toEqual(['01Entertainment▶', '02Russian Rampage▶']);
    t.tap('.rk-song', 'Play Russian Rampage');
    t.tap('.rk-play');
    expect(t.calls).toEqual(['play f:a 319', 'play f:a']);
    t.tap('.rk-sp'); // a second tap puts it back
    expect(t.root().querySelector('.rk-out')).toBeNull();
  });

  it('an edition copy shows its number on the sleeve', () => {
    const t = setup([album({ key: 'r:b', format: 'vinyl', copy: 'No. 2 of 50' })]);
    t.tap('.rk-lp');
    expect(t.root().querySelector('.rk-sticker')!.textContent).toBe('No. 2 of 50 · Vinyl');
    expect(t.root().querySelector('.rk-disc')).not.toBeNull();
  });

  it('put away takes it off the rack into Archived, where it comes back; only an added album can be removed', () => {
    const t = setup([album({ key: 'f:a', title: 'Ordinals' }), album({ key: 'r:b', title: 'Reload', removable: true })]);
    expect(t.root().querySelector('.rk-arc-btn')).toBeNull(); // nothing put away yet
    t.tap('.rk-sp', 'Ordinals');
    t.tap('.rk-btn', 'Put away');
    t.tap('.rk-sp', 'Reload');
    t.tap('.rk-btn', 'Put away');
    expect(t.root().querySelectorAll('.rk-sp')).toHaveLength(0);
    expect(t.root().textContent).toContain('Your rack is empty. The albums you put away are under Archived.');
    t.tap('.rk-arc-btn');
    const rows = [...t.root().querySelectorAll('.rk-arc-row')];
    expect(rows.map((r) => [...r.querySelectorAll('button')].map((b) => b.textContent))).toEqual([['Back on the rack'], ['Back on the rack', 'Remove']]);
    (rows[1].querySelector('.rk-rm') as HTMLElement).click();
    (rows[0].querySelector('button') as HTMLElement).click();
    expect(t.calls).toEqual(['away f:a', 'away r:b', 'remove r:b', 'back f:a']);
    expect(t.root().querySelectorAll('.rk-sp')).toHaveLength(1);
  });

  it('redraws only when something shown changes, so an album being turned over is never reset', () => {
    const t = setup([album({ key: 'f:a' })]);
    t.tap('.rk-sp');
    const card = t.root().querySelector('.rk-card');
    t.root(); t.root();
    expect(t.root().querySelector('.rk-card')).toBe(card);
  });

  it('an album with no artwork yet always gets the same colour', () => { expect(albumHue('0123456789abcdef')).toBe(albumHue('0123456789abcdef')); });
});
