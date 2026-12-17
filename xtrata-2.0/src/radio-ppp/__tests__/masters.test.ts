// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createMasters, priceText, releaseKind, toMicro } from '../masters';

const ME = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
const flush = () => new Promise((r) => setTimeout(r, 0));

function setup(routes: Record<string, () => any>, extra: { addWallet?: () => void } = {}) {
  const mount = document.createElement('div');
  const seen: boolean[] = [], release: boolean[] = [];
  window.addEventListener('xtrata:radio-masters', (e) => { seen.push((e as CustomEvent).detail.has); release.push((e as CustomEvent).detail.release); });
  const played: number[] = [];
  let changed = () => {};
  const m = createMasters(mount, {
    json: async (url) => { const key = Object.keys(routes).find((k) => url.startsWith(k)); if (!key) throw new Error('404 ' + url); return routes[key](); },
    play: (id) => played.push(id), changed: () => changed(), now: () => Date.now(), ...extra
  });
  changed = () => m.render(ME);
  return { mount, seen, release, played, m };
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

  it('offers Release music to a player with no masters, and shows how to add the wallet that holds them', async () => {
    let asked = 0;
    const t = setup({ '/radio/release/songs': () => ({ songs: [] }), '/radio/release/by': () => ({ releases: [] }), '/radio/counts': () => COUNTS }, { addWallet: () => { asked++; } });
    t.m.render(ME);
    await flush(); await flush();
    // Release music shows; Your releases does not (nothing to manage: an image or an award record is not a master).
    expect(t.seen).toEqual([false]);
    expect(t.release).toEqual([true]);
    expect(t.mount.children.length).toBe(0);
    t.m.open('new');
    expect(t.mount.querySelector('h3')!.textContent).toBe('Release music');
    expect(t.mount.textContent).toContain('No songs under this player yet');
    expect(t.mount.querySelector('.mst-pickbox')).toBeNull();
    (t.mount.querySelector('[data-k="add-wallet"]') as HTMLButtonElement).click();
    expect(asked).toBe(1);
  });

  it('turns the guide into the builder once a wallet with songs is under the player', async () => {
    let others: string[] = [];
    const OTHER = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';
    const mount = document.createElement('div');
    const routes: Record<string, () => any> = {
      ['/radio/release/songs?wallet=' + OTHER]: () => SONGS, '/radio/release/songs': () => ({ songs: [] }),
      '/radio/release/by': () => ({ releases: [] }), '/radio/counts': () => COUNTS, '/radio/release/config': () => ({})
    };
    let m: ReturnType<typeof createMasters>;
    m = createMasters(mount, {
      json: async (url) => { const key = Object.keys(routes).find((k) => url.startsWith(k)); if (!key) throw new Error('404 ' + url); return routes[key](); },
      play: () => {}, changed: () => m.render(ME), now: () => Date.now(), others: () => others, addWallet: () => {}
    });
    m.render(ME);
    await flush(); await flush();
    m.open('new');
    expect(mount.textContent).toContain('No songs under this player yet');
    others = [OTHER];
    m.render(ME);
    await flush(); await flush();
    expect(mount.textContent).not.toContain('No songs under this player yet');
    expect(mount.querySelector('.mst-pickbox')).not.toBeNull();
  });

  it('says the songs could not be read, with a way to try again, rather than "no songs"', async () => {
    const t = setup({ '/radio/release/by': () => ({ releases: [] }), '/radio/counts': () => COUNTS });
    t.m.render(ME);
    await flush(); await flush();
    t.m.open('new');
    expect(t.mount.textContent).toContain('could not be read just now');
    expect(t.mount.textContent).not.toContain('No songs under this player yet');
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

  it('hides both cards when there is no player to show', () => {
    const t = setup({});
    t.m.render(undefined);
    expect(t.seen).toEqual([false]);
    expect(t.release).toEqual([false]);
  });
});

describe('wording', () => {
  it('names a release by its size', () => { expect([1, 2, 5, 6, 12].map(releaseKind)).toEqual(['Single', 'EP', 'EP', 'Album', 'Album']); });
  it('shows a price in STX', () => { expect(['0', '100000', '2500000', '1000000000', 'x'].map(priceText)).toEqual(['Free', '0.1 STX', '2.5 STX', '1000 STX', 'Price unavailable']); });
});

describe('prices typed by the holder', () => {
  it('reads STX as microSTX, free or 0.1 to 1,000', () => {
    expect(['1', '0.1', '.5', '2.5', '1,000', '0', '0.05', '1000.01', 'x', ''].map(toMicro))
      .toEqual(['1000000', '100000', '500000', '2500000', '1000000000', '0', null, null, null, null]);
  });
});

describe('making and changing editions', () => {
  const HASH = 'c'.repeat(64);
  const content = { artist: ME, title: 'Arcade Nights', format: 'vinyl', tracks: [3646, 3645], cover: 9001, explicit: [], size: 50, notes: {}, editionNo: 1, kind: 'ep', art: [] };
  const edition = (status = 'on-sale', sold = 3) => ({
    id: 'e'.repeat(16), title: 'Arcade Nights', subtitle: 'First Edition · Vinyl', tracks: [{ id: 3646 }, { id: 3645 }], cover: 9001, added: 0, price: '2000000', sold,
    edition: { content: { ...content, issued: 1 }, contentHash: HASH, name: 'First Edition', label: 'Arcade Nights · First Edition · Vinyl', terms: { price: '2000000', status, endedReason: status === 'ended' ? 'artist' : null, inShop: true }, sold, reserved: 0, remaining: 50 - sold, soldOut: false }
  });

  function harness(releases: () => any[], config: any = {}) {
    const mount = document.createElement('div');
    const posts: { url: string; body: any }[] = [];
    const signs: any[] = [];
    const shown: string[] = [];
    let changed = () => {};
    const m = createMasters(mount, {
      json: async (url, init) => {
        if (init?.method === 'POST') {
          const body = JSON.parse(String(init.body));
          posts.push({ url, body });
          if (url.endsWith('/edition/prepare')) return { content: { ...body.draft, editionNo: 1, kind: 'ep', art: [] }, name: 'First Edition' };
          if (url.endsWith('/edition/create')) return edition();
          if (url.endsWith('/edition/human')) return { ...edition(), edition: { ...edition().edition, human: { how: 'declared', at: 1 } } };
          if (url.endsWith('/edition/note')) return edition();
          if (url.endsWith('/edition/terms')) return { ...edition(), edition: { ...edition().edition, terms: { ...edition().edition.terms, status: body.request.status } } };
        }
        if (url.startsWith('/radio/release/songs')) return SONGS;
        if (url.startsWith('/radio/release/by')) return { releases: releases() };
        if (url.startsWith('/radio/release/images')) return { images: [9001] };
        if (url.startsWith('/radio/release/config')) return config;
        if (url.startsWith('/radio/counts')) return COUNTS;
        throw new Error('404 ' + url);
      },
      play: () => {}, changed: () => changed(), now: () => Date.now(),
      signEdition: async (mode, c, terms) => { signs.push({ mode, c, terms }); return { content: { ...(c as object), issued: 5 }, signature: 'sig', terms: { ...terms, artist: ME, edition: HASH, issued: 5 }, termsSignature: 'tsig' }; },
      signStatement: async (kind, c, note) => { signs.push({ kind, c, note }); return { request: { artist: ME, edition: HASH, issued: 6, ...(kind === 'human' ? { version: 'v1' } : { note }) }, signature: 'ssig' }; },
      show: (t) => shown.push(t)
    });
    changed = () => m.render(ME);
    const click = (k: string) => (mount.querySelector(`[data-k="${k}"]`) as HTMLElement).click();
    const type = (k: string, v: string) => { const i = mount.querySelector(`[data-k="${k}"]`) as HTMLInputElement; i.value = v; i.dispatchEvent(new Event('input')); };
    return { mount, posts, signs, shown, m, click, type };
  }
  const settle = async () => { for (let i = 0; i < 6; i++) await flush(); };

  it('builds an edition from the songs in the order tapped, checks it, signs it in the player and saves it', async () => {
    let list: any[] = [];
    const t = harness(() => list);
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    t.click('check');
    expect(t.mount.textContent).toContain('Choose at least one song.');
    t.click('pick-3646'); t.click('pick-3645');
    expect(['pick-3646', 'pick-3645'].map((k) => t.mount.querySelector(`[data-k="${k}"] .mst-no`)!.textContent)).toEqual(['1', '2']); // the order tapped
    t.type('d-title', 'Arcade Nights');
    t.click('cover-9001');
    t.type('d-size', '50'); t.type('d-price', '2');
    t.click('d-format-vinyl');
    t.click('check'); await settle();
    expect(t.posts[0]).toMatchObject({ url: '/radio/release/edition/prepare', body: { draft: { artist: ME, title: 'Arcade Nights', format: 'vinyl', tracks: [3646, 3645], cover: 9001, size: 50 } } });
    expect(t.mount.textContent).toContain('Review your release');
    expect(t.mount.textContent).toContain('50 copies, numbered 1 to 50');
    expect(t.mount.textContent).toContain('2 STX each, paid straight to this player');
    list = [edition()];
    t.click('sign'); await settle();
    expect(t.shown).toEqual(['you', 'masters']);
    expect(t.signs[0]).toMatchObject({ mode: 'create', terms: { price: '2000000', status: 'on-sale', inShop: true } });
    expect(t.posts[1]).toMatchObject({ url: '/radio/release/edition/create', body: { signature: 'sig', termsSignature: 'tsig', content: { issued: 5 } } });
    expect(t.mount.textContent).toContain('Made ✓ Arcade Nights · First Edition · Vinyl');
    expect(t.mount.querySelector('.mst-ed')!.textContent).toContain('3 of 50 sold');
  });

  it('prints liner notes, song notes and "human made" (only when ticked) into the edition', async () => {
    const t = harness(() => []);
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    t.click('pick-3646'); t.click('pick-3645');
    t.type('d-title', 'Arcade Nights'); t.click('cover-9001'); t.type('d-size', '50'); t.type('d-price', '2');
    expect((t.mount.querySelector('[data-k="d-human"]') as HTMLInputElement).checked).toBe(false); // never ticked for the artist
    expect(t.mount.textContent).toContain('Music generated by an AI from a prompt is not human made.');
    t.type('d-liner', 'One winter.\n\nThank you.');
    t.type('d-sn-3645', 'The second one.');
    const hm = t.mount.querySelector('[data-k="d-human"]') as HTMLInputElement; hm.checked = true; hm.dispatchEvent(new Event('change'));
    t.click('check'); await settle();
    expect(t.posts[0].body.draft).toMatchObject({ notes: { liner: 'One winter.\n\nThank you.' }, songNotes: [{ id: 3645, note: 'The second one.' }], humanMade: 'v1' });
    expect(t.mount.textContent).toContain('Printed in it: liner notes and 1 song note.');
    expect(t.mount.textContent).toContain('You declare it human made.');
  });

  it('an edition pressed without it can be declared human made (after the definition is shown), and gets a shop note', async () => {
    let human = false;
    const t = harness(() => [human ? { ...edition(), edition: { ...edition().edition, human: { how: 'declared', at: 1 } } } : edition()]);
    t.m.render(ME); await settle();
    t.click(`human-open-${'e'.repeat(16)}`);
    expect(t.mount.textContent).toContain('can never be taken back');
    human = true;
    t.click(`human-${'e'.repeat(16)}`); await settle();
    expect(t.signs.at(-1)).toMatchObject({ kind: 'human' });
    expect(t.posts.at(-1)).toMatchObject({ url: '/radio/release/edition/human', body: { signature: 'ssig', request: { version: 'v1' } } });
    expect(t.mount.textContent).toContain('Human made · declared later');
    expect(t.mount.querySelector(`[data-k="human-open-${'e'.repeat(16)}"]`)).toBeNull(); // once, for good
    t.click(`note-open-${'e'.repeat(16)}`);
    t.type(`note-${'e'.repeat(16)}`, 'Two left!');
    t.click(`note-save-${'e'.repeat(16)}`); await settle();
    expect(t.posts.at(-1)).toMatchObject({ url: '/radio/release/edition/note', body: { request: { note: 'Two left!' } } });
  });

  it('typing is never interrupted by a redraw', async () => {
    const t = harness(() => []);
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    const title = t.mount.querySelector('[data-k="d-title"]') as HTMLInputElement;
    title.focus(); t.type('d-title', 'Arc');
    t.m.render(ME);
    expect(t.mount.querySelector('[data-k="d-title"]')).toBe(title);
    t.click('pick-3645'); // a redraw: the field is new, its text kept
    expect((t.mount.querySelector('[data-k="d-title"]') as HTMLInputElement).value).toBe('Arc');
  });

  it('pauses, reprices and ends an edition with signed terms; an ended edition has no buttons', async () => {
    let status = 'on-sale';
    const t = harness(() => [edition(status)]);
    t.m.render(ME); await settle();
    const card = () => t.mount.querySelector('.mst-ed')!;
    expect(card().textContent).toContain('On sale · in the shop');
    [...card().querySelectorAll('button')].find((b) => b.textContent === 'Pause')!.click(); await settle();
    expect(t.signs[0]).toMatchObject({ mode: 'terms', terms: { price: '2000000', status: 'paused', inShop: true } });
    expect(t.posts[0]).toMatchObject({ url: '/radio/release/edition/terms', body: { request: { edition: HASH, status: 'paused' }, signature: 'tsig' } });
    t.click(`price-open-${'e'.repeat(16)}`);
    t.type(`price-${'e'.repeat(16)}`, '0.05');
    t.click(`save-${'e'.repeat(16)}`);
    expect(t.mount.textContent).toContain('0.1 to 1,000 STX');
    t.type(`price-${'e'.repeat(16)}`, '5');
    t.click(`save-${'e'.repeat(16)}`); await settle();
    expect(t.signs[1].terms.price).toBe('5000000');
    [...card().querySelectorAll('button')].find((b) => b.textContent === 'End…')!.click();
    expect(card().textContent).toContain('End it for good? The 47 unsold copies can never be sold.');
    status = 'ended';
    [...card().querySelectorAll('button')].find((b) => b.textContent === 'End for good')!.click(); await settle();
    expect(t.signs[2].terms.status).toBe('ended');
    expect(card().querySelectorAll('button').length).toBe(0);
    expect(card().textContent).toContain('Ended by you');
  });

  it('a cancel in the player changes nothing and says so', async () => {
    const t = harness(() => [edition()]);
    t.m.render(ME); await settle();
    const mount = t.mount;
    // A player whose box refuses: the error is shown, no terms are posted.
    const failing = createMasters(mount, {
      json: async (url) => (url.startsWith('/radio/release/songs') ? SONGS : url.startsWith('/radio/release/by') ? { releases: [edition()] } : COUNTS),
      play: () => {}, changed: () => failing.render(ME), now: () => Date.now(),
      signEdition: async () => { throw new Error('Cancelled in the listening wallet.'); }
    });
    failing.render(ME); await settle();
    [...mount.querySelectorAll('.mst-ed button')].find((b) => b.textContent === 'Pause')!.click(); await settle();
    expect(mount.textContent).toContain('Not signed. Nothing changed.');
  });

  it('with plays included open, an artist can put part of each price into the buyer\'s player', async () => {
    const t = harness(() => [], { playsIncluded: true });
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    t.click('pick-3646');
    t.type('d-title', 'Arcade Nights');
    t.click('cover-9001');
    t.type('d-price', '1');
    t.click('d-withPlays'); await settle();
    (t.mount.querySelector('[data-k="d-withPlays"]') as HTMLInputElement).checked = true;
    t.mount.querySelector('[data-k="d-withPlays"]')!.dispatchEvent(new Event('change'));
    t.type('d-plays', '0.1');
    t.click('check'); await settle();
    expect(t.mount.textContent).toContain('1 STX each: 0.9 STX paid straight to this player, and 0.1 STX into the buyer\'s player as about 285 plays of this album');
    t.click('sign'); await settle();
    expect(t.signs[0].terms).toEqual({ price: '1000000', status: 'on-sale', inShop: true, plays: '100000' });
  });

  it('without it, the option is not offered', async () => {
    const t = harness(() => []);
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    expect(t.mount.querySelector('[data-k="d-withPlays"]')).toBeNull();
  });
});

describe('Masters across the wallets under a player (claude/listener-umbrella-plan.md, stage 4)', () => {
  const W = 'SP3JB6BCKV14CG25NF017CR7KRVSM8RAGHB52DWHX', V = 'SP2CDR1G2FSWB09PC5E258JPJ8HSQ0BZW8DQVMAA';
  const settle = async () => { for (let i = 0; i < 8; i++) await flush(); };
  function harness(fail: string[] = []) {
    const mount = document.createElement('div');
    const posts: { url: string; body: any }[] = [];
    let changed = () => {};
    const m = createMasters(mount, {
      json: async (url, init) => {
        if (init?.method === 'POST') { const body = JSON.parse(String(init.body)); posts.push({ url, body }); return { content: { ...body.draft, editionNo: 1, kind: 'ep', art: [] }, name: 'First Edition' }; }
        const wallet = new URL('https://x' + url).searchParams.get('wallet');
        if (wallet && fail.includes(wallet)) throw new Error('down');
        if (url.startsWith('/radio/release/songs')) return wallet === W ? { songs: [{ id: 3580, title: 'Sahara', artist: '100 Little Reasons' }] } : wallet === V ? { songs: [] } : SONGS;
        if (url.startsWith('/radio/release/images')) return { images: wallet === W ? [9002] : [9001] };
        if (url.startsWith('/radio/release/by')) return { releases: [] };
        if (url.startsWith('/radio/release/config')) return {};
        if (url.startsWith('/radio/counts')) return COUNTS;
        throw new Error('404 ' + url);
      },
      play: () => {}, changed: () => changed(), now: () => Date.now(),
      signEdition: async () => ({ terms: {}, termsSignature: '' }),
      others: () => [W, V], who: (a) => (a === W ? '100littlereasons.btc' : a.slice(0, 6))
    });
    changed = () => m.render(ME);
    const click = (k: string) => (mount.querySelector(`[data-k="${k}"]`) as HTMLElement).click();
    const type = (k: string, v: string) => { const i = mount.querySelector(`[data-k="${k}"]`) as HTMLInputElement; i.value = v; i.dispatchEvent(new Event('input')); };
    return { mount, posts, m, click, type };
  }

  it('lists the songs and covers of every wallet under the player, marked with where they are', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    const rows = [...t.mount.querySelectorAll('.mst-song')].map((r) => r.textContent);
    expect(rows).toHaveLength(3);
    expect(rows[2]).toContain('in 100littlereasons.btc');
    t.click('new'); await settle();
    expect(t.mount.querySelector('[data-k="cover-9002"]')).not.toBeNull();
  });
  it('an edition with a song from another wallet is made paid per song, and says so before signing', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    t.click('pick-3645'); t.click('pick-3580');
    expect(t.mount.textContent).toContain('each sale is split equally by song between the wallets that hold them');
    t.type('d-title', 'Across'); t.click('cover-9002'); t.type('d-size', '10'); t.type('d-price', '1');
    t.click('check'); await settle();
    expect(t.posts[0].body.draft).toMatchObject({ tracks: [3645, 3580], cover: 9002, payout: 'per-song' });
    const text = t.mount.textContent!;
    expect(text).toContain('1 STX each, split equally by song between the wallets that hold them');
    expect(text).toContain('Paid per song: 1 of its songs are in your other wallets (100littlereasons.btc).');
    expect(text).toContain('A master is for holding, not trading');
  });
  it('the player’s own songs alone: not paid per song', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    t.click('new'); await settle();
    t.click('pick-3645'); t.type('d-title', 'Mine'); t.click('cover-9001'); t.type('d-size', '10'); t.type('d-price', '1');
    t.click('check'); await settle();
    expect(t.posts[0].body.draft.payout).toBeUndefined();
  });
  it('a wallet that cannot be read says so; its songs are not offered', async () => {
    const t = harness([W]);
    t.m.render(ME); await settle();
    expect(t.mount.querySelectorAll('.mst-song')).toHaveLength(2);
    expect(t.mount.textContent).toContain('Songs in 100littlereasons.btc could not be read just now.');
  });
});

describe('choosing songs for an edition: grouped, searchable, in a running order', () => {
  const W = 'SP3JB6BCKV14CG25NF017CR7KRVSM8RAGHB52DWHX';
  const settle = async () => { for (let i = 0; i < 8; i++) await flush(); };
  function harness() {
    const mount = document.createElement('div');
    document.body.append(mount);
    let changed = () => {};
    const m = createMasters(mount, {
      json: async (url) => {
        const wallet = new URL('https://x' + url).searchParams.get('wallet');
        if (url.startsWith('/radio/release/songs')) return wallet === W ? { songs: [{ id: 3580, title: 'Sahara', artist: 'melophonic' }, { id: 3581, title: '', artist: 'melophonic' }] } : SONGS;
        if (url.startsWith('/radio/release/images')) return { images: [9001] };
        if (url.startsWith('/radio/release/by')) return { releases: [] };
        if (url.startsWith('/radio/release/config')) return {};
        if (url.startsWith('/radio/counts')) return COUNTS;
        throw new Error('404 ' + url);
      },
      play: () => {}, changed: () => changed(), now: () => Date.now(),
      signEdition: async () => ({ terms: {}, termsSignature: '' }),
      others: () => [W], who: (a) => (a === W ? 'melophonic.btc' : a.slice(0, 6))
    });
    changed = () => m.render(ME);
    const q = (k: string) => mount.querySelector(`[data-k="${k}"]`) as HTMLElement;
    return { mount, m, q };
  }

  it('lists the songs by wallet, the player’s own open, with a running order that moves and takes out', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    // Masters itself: one fold per wallet.
    expect([...t.mount.querySelectorAll('.mst-grp > summary')].map((x) => x.textContent)).toEqual(['This player · 2 songs', 'melophonic.btc · 2 songs']);
    t.q('new').click(); await settle();
    const groups = [...t.mount.querySelectorAll('.mst-pickbox .mst-grp')] as HTMLDetailsElement[];
    expect(groups.map((g) => [g.querySelector('summary')!.textContent, g.open])).toEqual([['This player · 2 songs', true], ['melophonic.btc · 2 songs', false]]);
    expect(t.mount.querySelector('[data-k="pick-3581"]')!.textContent).toContain('Untitled #3581'); // a song with no title is never blank
    t.q('pick-3645').click(); t.q('pick-3580').click(); t.q('pick-3646').click();
    const order = () => [...t.mount.querySelectorAll('.mst-ord b')].map((b) => b.textContent);
    expect(order()).toEqual(['Pocket Full of Quarters', 'Sahara', 'Continue Screen']);
    expect(t.mount.querySelector('.mst-ord small')!.textContent).toBe('Xtrata Arcade');
    expect([...t.mount.querySelectorAll('.mst-ord small')][1].textContent).toBe('melophonic · in melophonic.btc');
    t.q('ord-up-3646').click();
    expect(order()).toEqual(['Pocket Full of Quarters', 'Continue Screen', 'Sahara']);
    t.q('ord-out-3645').click();
    expect(order()).toEqual(['Continue Screen', 'Sahara']);
    expect((t.q('ord-up-3646') as HTMLButtonElement).disabled).toBe(true);
    // A wallet with a song picked opens; the summary says how many are picked.
    expect((t.mount.querySelectorAll('.mst-pickbox .mst-grp')[1] as HTMLDetailsElement).open).toBe(true);
    expect(t.mount.querySelectorAll('.mst-pickbox .mst-grp summary')[1].textContent).toBe('melophonic.btc · 2 songs · 1 picked');
  });

  it('search finds across every wallet by title, artist, wallet or number', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    t.q('new').click(); await settle();
    const search = (v: string) => { const i = t.q('song-search') as HTMLInputElement; i.value = v; i.dispatchEvent(new Event('input')); };
    const shown = () => [...t.mount.querySelectorAll('.mst-pickbox .mst-pk b')].map((b) => b.textContent);
    search('sahara'); expect(shown()).toEqual(['Sahara']);
    search('#3646'); expect(shown()).toEqual(['Continue Screen']);
    search('melophonic.btc'); expect(shown()).toEqual(['Sahara', 'Untitled #3581']);
    search('nothing like this'); expect(t.mount.querySelector('.mst-pickbox')!.textContent).toContain('No songs match “nothing like this”.');
    search(''); expect(shown()).toHaveLength(4);
  });

  it('a redraw keeps the song box where it was scrolled and never scrolls the page to the last tap', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    t.q('new').click(); await settle();
    t.q('pick-3645').click();
    const box = t.mount.querySelector('.mst-pickbox') as HTMLElement;
    box.scrollTop = 120;
    const focus = vi.spyOn(HTMLElement.prototype, 'focus');
    t.q('pick-3580').click();
    expect((t.mount.querySelector('.mst-pickbox') as HTMLElement).scrollTop).toBe(box.scrollTop);
    expect(focus.mock.calls.every(([o]) => (o as FocusOptions | undefined)?.preventScroll === true)).toBe(true);
    focus.mockRestore();
  });
});

describe('Release music and Your releases (round 1)', () => {
  const settle = async () => { for (let i = 0; i < 8; i++) await flush(); };
  function harness() {
    const mount = document.createElement('div');
    let changed = () => {};
    const heard: number[] = [];
    let playing: number | null = null;
    const m = createMasters(mount, {
      json: async (url) => {
        if (url.startsWith('/radio/release/songs')) return SONGS;
        if (url.startsWith('/radio/release/images')) return { images: [9001] };
        if (url.startsWith('/radio/release/by')) return { releases: [] };
        if (url.startsWith('/radio/release/config')) return {};
        if (url.startsWith('/radio/counts')) return COUNTS;
        throw new Error('404 ' + url);
      },
      play: () => {}, changed: () => changed(), now: () => Date.now(),
      signEdition: async () => ({ terms: {}, termsSignature: '' }),
      audition: { state: (id) => (playing === id ? 'playing' : 'idle'), toggle: (id) => { heard.push(id); playing = playing === id ? null : id; changed(); }, stop: () => { playing = null; } }
    });
    changed = () => m.render(ME);
    const q = (k: string) => mount.querySelector(`[data-k="${k}"]`) as HTMLElement;
    return { mount, m, q, heard };
  }
  it('Your releases first: what is out, a Release music button, the songs held folded away', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    const text = t.mount.textContent!;
    expect(t.mount.querySelector('h3')!.textContent).toBe('Your releases');
    expect(text.indexOf('♫ Release music')).toBeLessThan(text.indexOf('Your masters'));
    expect(text).toContain('None yet. Release a single, EP or album');
    expect(t.mount.querySelector('.mst-pick')).toBeNull();
  });
  it('Release music opens straight on the builder, songs first, with ▶ to hear one in place', async () => {
    const t = harness();
    t.m.render(ME); await settle();
    t.m.open('new'); await settle();
    expect(t.mount.querySelector('h3')!.textContent).toBe('Release music');
    expect(t.mount.textContent).not.toContain('Your masters');
    expect([...t.mount.querySelectorAll('.mst-step')].map((x) => x.textContent)).toEqual(['1 · Songs', '2 · Title and artwork', '3 · Format and copies', '4 · Price', '5 · About it', '6 · In the shop']);
    t.q('hear-3646').click();
    expect(t.heard).toEqual([3646]);
    expect(t.q('hear-3646').textContent).toBe('❚❚');
    expect(t.q('pick-3646').getAttribute('aria-pressed')).toBe('false'); // hearing it does not choose it
    // Cancel goes back to Your releases; opening Release music again keeps a release half made.
    (t.mount.querySelector('.mst-acts .mst-ghost') as HTMLElement).click();
    expect(t.mount.querySelector('h3')!.textContent).toBe('Your releases');
    t.m.open('new'); t.q('pick-3645').click();
    t.m.open('new');
    expect(t.q('pick-3645').getAttribute('aria-pressed')).toBe('true');
  });
});
