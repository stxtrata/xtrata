// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { asEdition, createShop, onShelf, sortEditions, type ShopDeps, type ShopEdition } from '../shop';

const ARTIST = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
const flush = () => new Promise((ok) => setTimeout(ok, 0));
/** An edition as GET /radio/release/shop sends it (the live Test Pressing, and made-up ones). */
const raw = (o: { id: string; title?: string; format?: 'cd' | 'vinyl'; price?: string; size?: number; sold?: number; reserved?: number; status?: string; ended?: string | null; at?: number; plays?: string; genre?: string; about?: string }) => {
  const size = o.size ?? 3, sold = o.sold ?? 0, reserved = o.reserved ?? 0;
  return {
    id: o.id, title: o.title ?? 'Test Pressing', subtitle: '', tracks: [{ id: 6344, title: 'Astro Blaster in the Sky' }], cover: 3648, artist: ARTIST, createdAt: o.at ?? 1, added: 1, price: o.price ?? '0', sold,
    edition: {
      name: 'First Edition', label: 'x', content: { format: o.format ?? 'vinyl', size, kind: 'single', notes: { ...(o.genre ? { genre: o.genre } : {}), ...(o.about ? { description: o.about } : {}) } },
      terms: { price: o.price ?? '0', status: o.status ?? 'on-sale', endedReason: o.ended ?? null, inShop: true, plays: o.plays ?? '0', playsApprox: o.plays && o.plays !== '0' ? 71 : 0 },
      sold, reserved, remaining: Math.max(0, size - sold - reserved), soldOut: sold >= size
    }
  };
};

function setup(editions: unknown[] | 'fail', own: Record<string, number | null> = {}) {
  const map = new Map<string, string>();
  const deps: ShopDeps = {
    json: vi.fn(async () => { if (editions === 'fail') throw new Error('down'); return { editions }; }),
    who: (a) => (a === ARTIST ? 'jim.btc' : a),
    coverArt: () => '',
    songArt: () => '',
    now: () => ({ id: null, playing: false }),
    playing: () => false,
    play: vi.fn(),
    stop: vi.fn(),
    buyBox: vi.fn((e: ShopEdition) => { const b = document.createElement('button'); b.textContent = `Buy · ${e.title}`; return [b]; }),
    buyState: () => '',
    owned: (id) => own[id],
    changed: () => undefined,
    walkUrl: 'https://xtrata.xyz/music/shop',
    store: { get: (k) => map.get(k) ?? null, set: (k, v) => { if (v === null) map.delete(k); else map.set(k, v); } }
  };
  const shop = createShop(deps);
  const open = async () => { shop.render(true); await flush(); return shop.render(true); };
  const text = (n: HTMLElement) => n.textContent ?? '';
  const faces = (n: HTMLElement) => [...n.querySelectorAll('.rk-fc')] as HTMLButtonElement[];
  return { deps, shop, open, text, faces };
}

describe('what the shop shows (the same rules as the 3D shop)', () => {
  it('reads an edition only when every count is there, and shows sold out but not ended or paused-hidden ones', () => {
    expect(asEdition(raw({ id: 'a' }))).not.toBeNull();
    const broken = raw({ id: 'b' }); (broken.edition as any).remaining = undefined;
    expect(asEdition(broken)).toBeNull();
    expect(onShelf(asEdition(raw({ id: 'c', size: 2, sold: 2, status: 'ended', ended: 'sold-out' }))!)).toBe(true);
    expect(onShelf(asEdition(raw({ id: 'd', status: 'ended', ended: 'artist' }))!)).toBe(false);
    expect(onShelf(asEdition(raw({ id: 'e', status: 'ended', ended: 'master-moved' }))!)).toBe(false);
    expect(onShelf(asEdition(raw({ id: 'f', status: 'paused' }))!)).toBe(true);
  });

  it('sorts newest first, by price, or by fewest left (sold out last)', () => {
    const list = [raw({ id: 'a', at: 1, price: '2000000', size: 10 }), raw({ id: 'b', at: 3, price: '100000', size: 10, sold: 9 }), raw({ id: 'c', at: 2, price: '500000', size: 2, sold: 2 })].map((x) => asEdition(x)!);
    expect(sortEditions(list, 'new').map((e) => e.id)).toEqual(['b', 'c', 'a']);
    expect(sortEditions(list, 'price').map((e) => e.id)).toEqual(['b', 'c', 'a']);
    expect(sortEditions(list, 'left').map((e) => e.id)).toEqual(['b', 'a', 'c']);
  });
});

describe('the Shop tab', () => {
  const list = [
    raw({ id: '2c9463a0cb64411f', title: 'Test Pressing', format: 'vinyl', size: 3, sold: 1, genre: 'Chiptune', about: 'The first record pressed on Xtrata.' }),
    raw({ id: '921c27eb243b13b2', title: 'Sponsored Sale', format: 'cd', price: '100000', size: 5, reserved: 1, plays: '25000', at: 5 }),
    raw({ id: 'aaaaaaaaaaaaaaaa', title: 'Gone', format: 'cd', status: 'ended', ended: 'artist' })
  ];

  it('opens on the CD shelves with counts on each switch, covers facing out with price and badges', async () => {
    const s = setup(list);
    const root = await s.open();
    expect(s.text(root.querySelector('.shp-fmt') as HTMLElement)).toBe('CDs · 1Vinyl · 1');
    const cds = s.faces(root);
    expect(cds).toHaveLength(1); // the ended one is not on the shelf
    expect(s.text(cds[0])).toContain('Sponsored Sale');
    expect(s.text(cds[0])).toContain('0.1 STX · plays incl.');
    expect(s.text(cds[0])).toContain('4 left');
    expect(s.deps.json).toHaveBeenCalledWith('/radio/release/shop');
  });

  it('takes one out into a sheet with the deal: edition, price, plays, copies, buying, and the artist’s words', async () => {
    const s = setup(list);
    let root = await s.open();
    (root.querySelector('.shp-fmt-b[data-f=vinyl]') as HTMLButtonElement).click();
    root = s.shop.render(true);
    s.faces(root)[0].click();
    const sheet = root.querySelector('.rk-out.rk-sheet') as HTMLElement;
    expect(sheet).not.toBeNull();
    expect(sheet.getAttribute('role')).toBe('dialog');
    const deal = s.text(sheet.querySelector('.shp-deal') as HTMLElement);
    expect(deal).toContain('First Edition · Vinyl · Single');
    expect(deal).toContain('Released by jim.btc');
    expect(deal).toContain('Free');
    expect(deal).toContain('1 of 3 sold · 2 left');
    expect(deal).toContain('Buy · Test Pressing');
    expect(deal).toContain('Chiptune');
    expect(deal).toContain('The first record pressed on Xtrata.');
    expect(document.documentElement.classList.contains('rk-sheet-open')).toBe(true);
    // Leaving the tab puts it back on the shelf (paying in the wallet box under You, say) ...
    s.shop.render(false);
    expect(document.documentElement.classList.contains('rk-sheet-open')).toBe(false);
    // ... and coming back takes the same edition out again.
    root = s.shop.render(true);
    expect(root.querySelector('.rk-out.rk-sheet .shp-t')?.textContent).toBe('Test Pressing');
    s.shop.render(true);
    expect(root.querySelectorAll('.rk-out.rk-sheet')).toHaveLength(1);
  });

  it('plays included are said in the deal; a copy the player owns says so; a paused one cannot be bought', async () => {
    const s = setup([...list, raw({ id: 'bbbbbbbbbbbbbbbb', title: 'Paused One', format: 'cd', status: 'paused', at: 9 })], { '921c27eb243b13b2': 2 });
    const root = await s.open();
    const faces = s.faces(root);
    expect(faces.map((f) => s.text(f.querySelector('.rk-fc-t') as HTMLElement))).toEqual(['Paused One', 'Sponsored Sale']);
    expect(s.text(faces[1])).toContain('In your rack');
    faces[1].click();
    let deal = s.text(root.querySelector('.shp-deal') as HTMLElement);
    expect(deal).toContain('+ about 71 plays of it included');
    expect(deal).toContain('(1 being paid for)');
    (root.querySelector('.rk-close') as HTMLButtonElement).click();
    s.faces(root)[0].click();
    deal = s.text(root.querySelector('.shp-deal') as HTMLElement);
    expect(deal).toContain('Not on sale right now');
    expect(deal).not.toContain('Buy ·');
  });

  it('search narrows the shelves (title, artist, genre); no match and a failed read each say so, never just "none"', async () => {
    const s = setup(list);
    let root = await s.open();
    const input = root.querySelector('.shp-find input') as HTMLInputElement;
    input.value = 'nothing like this'; input.dispatchEvent(new Event('input'));
    root = s.shop.render(true);
    expect(s.text(root)).toContain('Nothing on the CD shelves matches “nothing like this”.');
    (root.querySelector('.shp-fmt-b[data-f=vinyl]') as HTMLButtonElement).click();
    input.value = 'chiptune'; input.dispatchEvent(new Event('input'));
    root = s.shop.render(true);
    expect(s.faces(root)).toHaveLength(1);
    const down = setup('fail');
    const r = await down.open();
    expect(down.text(r)).toContain('The shop can’t be shown right now');
    expect(down.text(r)).not.toContain('No CDs in the shop yet');
  });

  it('does not read the list while the tab is not on screen', () => {
    const s = setup(list);
    s.shop.render(false);
    expect(s.deps.json).not.toHaveBeenCalled();
  });
});

describe('human made, the shop note and the words on the record', () => {
  const withWords = (o: Parameters<typeof raw>[0], extra: Record<string, unknown>) => { const r = raw(o); Object.assign(r.edition, extra); return r; };
  const list = [
    withWords({ id: 'cccccccccccccccc', title: 'Pressed Human', format: 'cd', at: 3 }, { human: { how: 'pressed', version: 'v1', definition: 'Human made: from people.' } }),
    withWords({ id: 'dddddddddddddddd', title: 'Declared Later', format: 'cd', at: 2 }, { human: { how: 'declared', version: 'v1', definition: 'Human made: from people.', at: Date.UTC(2026, 11, 1) }, shopNote: { text: 'Two left!', issued: 1 } }),
    withWords({ id: 'eeeeeeeeeeeeeeee', title: 'Not Declared', format: 'cd', at: 1 }, {})
  ];
  (list[0].edition.content as any).notes.liner = 'One winter.\n\nThank you.';
  (list[0].edition.content as any).songNotes = [{ id: 6344, note: 'The first one.' }];

  it('marks human-made editions on the shelf, and "Human made only" leaves the rest out (remembered)', async () => {
    const s = setup(list);
    let root = await s.open();
    expect(s.faces(root).map((f) => f.querySelector('.rk-fc-mark')?.textContent ?? '')).toEqual(['Human made', 'Human made', '']);
    const box = root.querySelector('.shp-hm input') as HTMLInputElement;
    box.checked = true; box.dispatchEvent(new Event('change'));
    root = s.shop.render(true);
    expect(s.faces(root).map((f) => f.querySelector('.rk-fc-t')?.textContent)).toEqual(['Pressed Human', 'Declared Later']);
    expect(s.text(root.querySelector('.shp-fmt') as HTMLElement)).toBe('CDs · 2Vinyl · 0');
    (root.querySelector('.shp-fmt-b[data-f=vinyl]') as HTMLButtonElement).click();
    root = s.shop.render(true);
    expect(s.text(root)).toContain('No vinyl declared human made yet');
    // a new visit on this device keeps the filter
    const again = createShop({ ...s.deps });
    again.render(true); await flush();
    expect((again.render(true).querySelector('.shp-hm input') as HTMLInputElement).checked).toBe(true);
  });

  it('the deal says who declared it and when, shows the artist’s shop note, and the words are read with the case open', async () => {
    const s = setup(list);
    const root = await s.open();
    s.faces(root)[1].click();
    let deal = s.text(root.querySelector('.shp-deal') as HTMLElement);
    expect(deal).toContain('✋ Human made · declared later, 1 Dec 2026');
    expect(deal).toContain('Declared and signed by the artist. Human made: from people.');
    expect(deal).toContain('From the artist');
    expect(deal).toContain('Two left!');
    (root.querySelector('.rk-close') as HTMLButtonElement).click();
    s.faces(root)[0].click();
    deal = s.text(root.querySelector('.shp-deal') as HTMLElement);
    expect(deal).toContain('✋ Human made');
    expect(deal).not.toContain('declared later');
    expect(deal).toContain('Open the case to read the words in its booklet.');
    expect(root.querySelector('.rk-words')).toBeNull();
    const open = [...root.querySelectorAll('.rk-out button')].find((b) => b.textContent === 'Open case') as HTMLButtonElement;
    open.click();
    const words = root.querySelector('.rk-words') as HTMLElement;
    expect(words.querySelector('.rk-words-h')?.textContent).toBe('In the booklet');
    expect([...words.querySelectorAll('.rk-liner')].map((p) => p.textContent)).toEqual(['One winter.', 'Thank you.']);
    expect(s.text(words.querySelector('.rk-snotes') as HTMLElement)).toContain('01 · Astro Blaster in the SkyThe first one.');
  });
});
