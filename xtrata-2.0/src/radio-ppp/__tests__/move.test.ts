// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { createMove, type MoveCopy, type MoveDeps } from '../move';

const OLD = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
const NEW = 'SP2CDR1G2FSWB09PC5E258JPJ8HSQ0BZW8DQVMAA';
const flush = () => new Promise((ok) => setTimeout(ok, 0));

function setup(o: { held?: any; fail?: boolean; copies?: MoveCopy[]; record?: number | null; linked?: string } = {}) {
  const map = new Map<string, string>();
  const sent: Record<string, { txid: string; at: number; to: string }> = {};
  let returnTo: string | undefined;
  const calls: string[] = [];
  const deps: MoveDeps = {
    json: vi.fn(async (url: string, init?: RequestInit) => {
      calls.push(url);
      if (o.fail) throw new Error('down');
      if (url.startsWith('/radio/release/songs')) return o.held?.songs ?? { songs: [{ id: 6344, title: 'Astro Blaster in the Sky', artist: 'Xtrata Arcade' }], more: false };
      if (url.startsWith('/radio/release/images')) return o.held?.images ?? { images: [3648], more: false };
      if (url === '/radio/release/give') return { given: JSON.parse(String(init?.body)).request, albums: [], archived: [] };
      throw new Error('unexpected ' + url);
    }),
    player: () => ({ address: OLD, unlocked: true }),
    record: () => (o.record === undefined ? 6335 : o.record),
    copies: () => o.copies ?? [{ id: '2c9463a0cb64411f', title: 'Test Pressing', copy: 1, plays: false }],
    sendInscription: vi.fn(async (id: number, to: string) => { sent[String(id)] = { txid: '0xabc', at: 1, to }; }),
    sent: () => sent,
    signGive: vi.fn(async (release: string, to: string) => ({ request: { release, from: OLD, to, issued: 1 }, signature: 'ab'.repeat(65) })),
    gave: vi.fn(),
    returnTo: () => returnTo,
    linked: () => o.linked,
    setReturnTo: vi.fn((a: string) => { returnTo = a; }),
    busy: () => false,
    changed: () => undefined,
    explorer: (txid) => 'https://explorer.hiro.so/txid/' + txid,
    store: { get: (k) => map.get(k) ?? null, set: (k, v) => { if (v === null) map.delete(k); else map.set(k, v); } }
  };
  const move = createMove(deps);
  const text = (open = true) => (move.body(open) ?? []).map((n) => n.textContent).join('\n');
  const buttons = (open = true) => (move.body(open) ?? []).flatMap((n) => [...(n.tagName === 'BUTTON' ? [n] : []), ...n.querySelectorAll('button')]) as HTMLButtonElement[];
  const press = (label: string | RegExp, open = true) => {
    const b = buttons(open).find((x) => (typeof label === 'string' ? x.textContent === label : label.test(x.textContent ?? '')));
    if (!b) throw new Error('no button ' + label);
    b.click();
  };
  const choose = (address: string) => {
    const input = (move.body(true) ?? []).flatMap((n) => [...n.querySelectorAll('input')])[0] as HTMLInputElement;
    input.value = address; input.dispatchEvent(new Event('input'));
    press('Move to this player');
  };
  return { deps, move, text, buttons, press, choose, calls, sent };
}

describe('moving to another player (move.ts)', () => {
  it('asks where to first, and refuses something that is not another player’s address', () => {
    const s = setup();
    expect(s.text()).toMatch(/Move to this player/);
    s.choose('jim.btc');
    expect(s.text()).toMatch(/starting SP/);
    s.choose(OLD);
    expect(s.text()).toMatch(/this player itself/);
    s.choose(NEW);
    expect(s.text(false)).toContain(`Moving to ${NEW}`);
    expect(s.calls).toEqual([]); // nothing read until the fold is opened
  });

  it('lists copies, songs, covers and the record in the order that works, each its own tap', async () => {
    const s = setup();
    s.choose(NEW);
    s.text();
    await flush();
    const t = s.text();
    expect(t.indexOf('1 · Your copies')).toBeLessThan(t.indexOf('2 · Songs'));
    expect(t.indexOf('2 · Songs')).toBeLessThan(t.indexOf('3 · Last, the STX'));
    expect(t).toContain('Test Pressing · No. 1');
    expect(t).toContain('#6344 · Astro Blaster in the Sky (song)');
    expect(t).toContain('#3648 · image');
    expect(t).toContain('#6335 · your Music Hero record');
    expect(t).toMatch(/ends any edition made from it/);
    expect(t).toMatch(/likes, its play history/);
    expect(s.deps.sendInscription).not.toHaveBeenCalled();
  });

  it('gives a copy (signed in the box, then the server), sends one inscription per tap, and points returns there', async () => {
    const s = setup();
    s.choose(NEW);
    s.text(); await flush();
    s.press('Give to that player');
    await flush(); await flush();
    expect(s.deps.signGive).toHaveBeenCalledWith('2c9463a0cb64411f', NEW, { title: 'Test Pressing', copy: 1 });
    expect(s.calls).toContain('/radio/release/give');
    expect(s.deps.gave).toHaveBeenCalled();
    expect(s.text()).toMatch(/Given ✓ Test Pressing No. 1/);
    const sends = s.buttons().filter((b) => b.textContent === 'Send');
    expect(sends).toHaveLength(3);
    sends[0].click();
    await flush();
    expect(s.deps.sendInscription).toHaveBeenCalledWith(6344, NEW);
    expect(s.text()).toMatch(/#6344 · Astro Blaster in the Sky \(song\) on its way ✓/);
    expect(s.buttons().filter((b) => b.textContent === 'Send')).toHaveLength(2);
    s.press('Send returns to that player');
    expect(s.deps.setReturnTo).toHaveBeenCalledWith(NEW);
    expect(s.text()).toMatch(/Returns now go to that player ✓/);
  });

  it('a failed read says so (never "nothing to move"), and a copy with plays in an album wallet stays', async () => {
    const s = setup({ fail: true, copies: [{ id: '921c27eb243b13b2', title: 'Sponsored', copy: 2, plays: true }], record: null });
    s.choose(NEW);
    s.text(); await flush();
    const t = s.text();
    expect(t).toMatch(/Could not read what this player holds/);
    expect(t).not.toMatch(/Nothing to send/);
    expect(t).toMatch(/stays: its plays are in an album wallet/);
    expect(s.buttons().some((b) => b.textContent === 'Give to that player')).toBe(false);
  });

  it('a linked player’s STX can only go back to its wallet: no pointing returns elsewhere', async () => {
    const s = setup({ linked: 'SP1SY2EXAMPLEEXAMPLEEXAMPLEEXAMPLEKJ6N' });
    s.choose(NEW);
    s.text(); await flush();
    expect(s.text()).toMatch(/can only go back there/);
    expect(s.buttons().some((b) => b.textContent === 'Send returns to that player')).toBe(false);
  });
});
