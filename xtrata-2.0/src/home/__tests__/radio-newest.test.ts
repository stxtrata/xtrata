import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * "Newest first": a way to jump to the latest releases and work back through them.
 *
 * Source assertions, like the other radio tests: the running order is chosen inside the radio's closure
 * (it needs a real audio element and network to observe), and what is worth protecting is which order
 * CHAIN walks and where a newest-first run starts.
 */
const radio = readFileSync(new URL('../radio.js', import.meta.url), 'utf8');
const page = readFileSync(new URL('../../../public/radio.html', import.meta.url), 'utf8');

describe('the radio: CHAIN newest first', () => {
  it('walks CHAIN by descending number when the order is new', () => {
    expect(radio).toContain("if (band === 'chain') return chainOrder === 'new' ? known.reverse() : known;");
    expect(radio).toContain("let chainOrder = 'old';");          // oldest first stays the default
  });

  it('starts a fresh newest-first run at the newest song, not at a random place', () => {
    expect(radio).toContain("const fromTop = band === 'gift' || (band === 'chain' && chainOrder === 'new');");
    expect(radio).toContain('const start = cur ? pool.indexOf(cur) : (fromTop ? -1 : Math.floor(Math.random() * pool.length) - 1);');
  });

  it('playLatest switches to CHAIN, in order, newest first, and goes through playToken', () => {
    const at = radio.indexOf('playLatest: (id) => {');
    expect(at).toBeGreaterThan(0);
    const body = radio.slice(at, radio.indexOf('playToken: (id) => {', at));
    expect(body).toContain('if (gated()) { writeScreen(LOCKED_TEXT); return; }');   // a locked album stays locked
    expect(body).toContain('shuffleMode = false;');
    expect(body).toContain("chainOrder = 'new';");
    expect(body).toContain("setBand('chain');");
    // api.playToken is wrapped later for the explicit-lyrics question: calling it through `api` keeps that gate.
    expect(body).toContain('if (target) api.playToken(target);');
  });

  it('the newest song skips duds and explicit songs', () => {
    expect(radio).toContain('.find((id) => trackCache.get(id) !== null && !isCoolingDown(id) && !isExplicit(id)) || null;');
  });

  it('reports the order in its state, so the page can name and light the station', () => {
    expect(radio).toMatch(/shuffle: shuffleMode,\s*order: chainOrder,/);
    expect(radio).toContain("'BAND: CHAIN — NEWEST FIRST'");
  });
});

describe('the radio page: the NEWEST station', () => {
  it('has a NEWEST station button that plays the latest releases', () => {
    expect(page).toContain('data-b="chain" data-sh="0" data-order="new"');
    expect(page).toContain("if(b.dataset.order==='new'&&api.playLatest){api.playLatest();");
  });

  it('puts CHAIN back to oldest first when a CHAIN station is picked', () => {
    expect(page).toContain("if(b.dataset.b==='chain'&&api.setOrder)api.setOrder('old');");
  });

  it('names and lights the station from the radio’s order', () => {
    expect(page).toContain("chainNew:['Newest first','The latest releases, working back']");
    expect(page).toContain("function stationKey(band,sh,order){return band==='chain'?(sh?'chain1':order==='new'?'chainNew':'chain0'):band}");
    expect(page).toContain("(b.dataset.order==='new'?!s.shuffle&&s.order==='new':!!s.shuffle||s.order!=='new')");
  });

  it('opens Browse on Latest releases from a #latest link', () => {
    expect(page).toContain("if(location.hash==='#latest')");
  });
});
