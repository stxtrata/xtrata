// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { albumHue, barcode, bookletColumns, createRack, facing, rearColumns, snapYaw, type RackAlbum } from '../rack';

const album = (o: Partial<RackAlbum> & { key: string }): RackAlbum => ({
  id: o.key.replace(/\W/g, '').padEnd(16, '0').slice(0, 16), title: 'Ordinals', by: 'Audionals', format: 'cd',
  songs: [{ id: 315, title: 'Entertainment' }, { id: 319, title: 'Russian Rampage' }], removable: false, archived: false, playing: false, ...o
});

function setup(list: RackAlbum[], now = { id: null as number | null, playing: false }) {
  const calls: string[] = [];
  let albums = list;
  const rack = createRack({
    albums: () => albums,
    art: () => '',
    songArt: (id) => (id === 319 ? 'data:image/png;base64,QQ==' : ''),
    now: () => now,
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

  it('a CD comes out closed; it opens to its booklet and disc, turns over to its rear insert, and every song plays', () => {
    const mm = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: false, media: q })) as never; // a phone
    const t = setup([album({ key: 'f:a' })]);
    t.tap('.rk-sp');
    const box = () => t.root().querySelector('.rk-out') as HTMLElement;
    expect(box().dataset.view).toBe('front');
    expect(t.root().querySelector('.rk-sp')!.getAttribute('aria-expanded')).toBe('true');
    (t.root().querySelector('.rk-lid-out') as HTMLElement).click(); // a tap on the cover opens the case
    expect(box().dataset.view).toBe('open');
    expect(box().dataset.part).toBe('book'); // a phone: the booklet first (the wide screen opens to both)
    const tiles = [...t.root().querySelectorAll('.rk-tile')];
    expect(tiles.map((x) => x.querySelector('.rk-tile-t')!.textContent)).toEqual(['01 · Entertainment', '02 · Russian Rampage']);
    expect(tiles[0].querySelector('.rk-tile-no')!.textContent).toBe('01');        // no art of its own: its number over the cover
    expect(tiles[1].querySelector('.rk-tile-no')).toBeNull();                       // its own artwork
    (tiles[1] as HTMLElement).click();
    t.tap('.rk-part', 'Disc');
    expect(box().dataset.part).toBe('disc');
    (t.root().querySelector('.rk-cdisc') as HTMLElement).click();                // the disc plays the album
    t.tap('.rk-btn', 'Close case');
    t.tap('.rk-btn', 'Turn over');
    expect(box().dataset.view).toBe('back');
    expect([...t.root().querySelectorAll('.rk-cd-rear .rk-song')].map((x) => x.textContent)).toEqual(['01Entertainment', '02Russian Rampage']);
    expect(t.root().querySelectorAll('.rk-bars i').length).toBe(34);
    (t.root().querySelector('.rk-cd-rear .rk-song') as HTMLElement).click();
    t.tap('.rk-play');
    expect(t.calls).toEqual(['play f:a 319', 'play f:a', 'play f:a 315', 'play f:a']);
    t.tap('.rk-sp'); // a second tap puts it back
    expect(t.root().querySelector('.rk-out')).toBeNull();
    window.matchMedia = mm;
  });

  it('marks the song playing and spins the disc while its album plays, without redrawing', () => {
    const now = { id: 319 as number | null, playing: true };
    const t = setup([album({ key: 'f:a', playing: true })], now);
    t.tap('.rk-sp');
    t.tap('.rk-btn', 'Open case');
    const tile = t.root().querySelector('.rk-tile[data-song="319"]')!;
    expect(tile.classList.contains('is-now')).toBe(true);
    expect(t.root().querySelector('.rk-cdisc')!.classList.contains('is-spin')).toBe(true);
    now.id = 315; now.playing = false;
    t.root();
    expect(t.root().querySelector('.rk-tile[data-song="319"]')).toBe(tile); // the same booklet, updated in place
    expect(tile.classList.contains('is-now')).toBe(false);
    expect(t.root().querySelector('.rk-tile[data-song="315"]')!.classList.contains('is-now')).toBe(true);
    expect(t.root().querySelector('.rk-cdisc')!.classList.contains('is-spin')).toBe(false);
    t.tap('.rk-btn', 'Back to the radio');
    expect(t.calls).toEqual(['stop f:a']);
  });

  it('a record comes out of its sleeve, plays from the record, and the sleeve turns over to its songs', () => {
    const t = setup([album({ key: 'r:b', format: 'vinyl', copy: 'No. 2 of 50' })]);
    t.tap('.rk-lp');
    const box = () => t.root().querySelector('.rk-out') as HTMLElement;
    expect(t.root().querySelector('.rk-sticker')!.textContent).toBe('No. 2 of 50 · Vinyl');
    t.tap('.rk-btn', 'Take record out');
    expect(box().dataset.view).toBe('out');
    (t.root().querySelector('.rk-rec') as HTMLElement).click();
    t.tap('.rk-btn', 'Record back in');
    expect(box().dataset.view).toBe('front');
    t.tap('.rk-btn', 'Turn over');
    expect(box().dataset.view).toBe('back');
    expect(t.root().querySelector('.rk-jk-back .rk-rear-b')!.textContent).toBe('Audionals · 2 songs · No. 2 of 50');
    expect(t.calls).toEqual(['play r:b']);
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

  it('redraws only when something shown changes, so an album being opened or turned is never reset', () => {
    const t = setup([album({ key: 'f:a' })]);
    t.tap('.rk-sp');
    const kase = t.root().querySelector('.rk-case');
    t.tap('.rk-btn', 'Open case');
    t.root(); t.root();
    expect(t.root().querySelector('.rk-case')).toBe(kase);
    expect(t.root().querySelector('.rk-out')!.classList.contains('is-enter')).toBe(true); // it slid in once
  });

  it('lays the booklet out like the shop, and a barcode is always the same for an album', () => {
    expect([1, 2, 4, 5, 9, 10, 16].map(bookletColumns)).toEqual([1, 2, 2, 3, 3, 4, 4]);
    expect(barcode('0123456789abcdef')).toEqual(barcode('0123456789abcdef'));
    expect(barcode('0123456789abcdef')).not.toEqual(barcode('fedcba9876543210'));
  });

  it('an album with no artwork yet always gets the same colour', () => { expect(albumHue('0123456789abcdef')).toBe(albumHue('0123456789abcdef')); });

  it('turns to a tidy pose: the nearest front or back, and the face shown follows the angle itself', () => {
    expect([snapYaw(30, false), snapYaw(200, false), snapYaw(-170, true), snapYaw(400, true)]).toEqual([0, 360, -180, 540]);
    expect([facing(0), facing(89), facing(91), facing(180), facing(-271), facing(360)]).toEqual([true, true, false, false, true, true]);
  });

  it('lists every song on the back: one column for a short album, two from nine songs', () => {
    expect([1, 8, 9, 14, 20].map(rearColumns)).toEqual([1, 1, 2, 2, 2]);
    const songs = Array.from({ length: 14 }, (_, i) => ({ id: 100 + i, title: `Song ${i + 1}` }));
    const t = setup([album({ key: 'f:a', songs })]);
    t.tap('.rk-sp');
    const list = t.root().querySelector('.rk-cd-rear .rk-songs') as HTMLElement;
    expect(list.style.getPropertyValue('--cols')).toBe('2');
    expect(list.style.getPropertyValue('--rows')).toBe('7');
    expect(list.querySelectorAll('.rk-song')).toHaveLength(14);
  });
});
