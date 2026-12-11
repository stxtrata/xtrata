import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { takesReferrals } from '../referral-registry';

/**
 * SUNO More, simplified (/sunomore/, xtrata-agent-one/wizard/sunomore.html) runs beside /wizard/suno while it is
 * tested. It has the look and steps of /inscribe, and must do the same job as /wizard/suno with the same code: the
 * same builder, the same engine, the same questions asked of it, the same job described to it. These checks hold the
 * two pages together, so the new one cannot drift from the old one in what it inscribes or what it charges.
 * (Run in a real browser, side by side: see scripts/wizard/__tests__/sunomore-browser.test.ts.)
 */
const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');
const page = read('../../../xtrata-agent-one/wizard/sunomore.html');
const suno = read('../../../xtrata-agent-one/wizard/suno.html');
const redirects = read('../../../public/_redirects');
const headers = read('../../../public/_headers');
const rules = redirects.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/));
const scripts = (html: string) => [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
// "agent-one.js?v=2026-11-10.1", whichever folder it is asked for from.
const names = (html: string) => scripts(html).map((s) => s.replace(/^\/wizard\//, '')).filter((s) => !/xtrata-radio/.test(s));
const one = (html: string, re: RegExp) => re.exec(html)?.[1] ?? '';
const squash = (s: string | undefined) => (s || '').replace(/\s+/g, ' ').trim();

describe('SUNO More, simplified: the same code as /wizard/suno', () => {
  it('loads the same builder and the same engine, at the same versions, in the same order', () => {
    expect(names(page)).toEqual(names(suno));
    expect(names(page).length).toBeGreaterThanOrEqual(6);
  });

  it('gives the engine the same settings, mock mode included', () => {
    const cfg = (html: string) => squash(/var d=\{[^}]*\};/.exec(html)?.[0]);
    expect(cfg(page)).toBeTruthy();
    expect(cfg(page)).toBe(cfg(suno));
    expect(page).toContain("mock: qs.get('mock')==='1'");
  });

  it('keeps the same limits and the same engine floor', () => {
    expect(one(page, /AUDIO_MAX_MB\s*=\s*(\d+)/)).toBe(one(suno, /AUDIO_MAX_MB=(\d+)/));
    expect(one(page, /CHAIN_MAX_BYTES\s*=\s*(\d+)/)).toBe(one(suno, /CHAIN_MAX_BYTES=(\d+)/));
    expect(one(page, /BATCH_MAX\s*=\s*(\d+)/)).toBe(one(suno, /BATCH_MAX=(\d+)/));
    expect(one(page, /XAO_MIN_AGENT_BUILD='([^']+)'/)).toBe(one(suno, /XAO_MIN_AGENT_BUILD='([^']+)'/));
    const ext = (html: string) => squash(/AUDIO_EXT\s*=\s*\[[^\]]*\]/.exec(html)?.[0]).replace(/\s*=\s*/, '=');
    expect(ext(page)).toBe(ext(suno));
  });

  it('names a song on-chain by the same rule', () => {
    const slug = (html: string) => /function slug\(s\)\{[^\n]*\}/.exec(html)?.[0];
    expect(slug(page)).toBeTruthy();
    expect(slug(page)).toBe(slug(suno));
    expect(page).toContain("uri: 'xtrata:audio/' + (r.title ? slug(r.title) : slug(x.file.name))");
    expect(page).toContain("uri: 'xtrata:song/' + (x.r.title ? slug(x.r.title) : slug(x.file.name))");
  });

  it('builds the player with /wizard/suno\'s own builder and nothing else', () => {
    expect(page).toContain('window.XtrataSuno');
    expect(page).toMatch(/B\.build\(x\.file, say, overridesOf\(x\)\)/);
    // Not the music wizard's builder, whose players and fee settings are different.
    expect(page).not.toMatch(/XtrataMusic\b|music-build\.js|music-player\.js|feeMode/);
  });

  it('asks the engine for a price exactly as /wizard/suno does', () => {
    expect(page).toContain('a.estimate({ bytes: ready[0].r.playerFile.size, parentCount, receipt: S.receipt })');
    expect(page).toContain("a.estimateBatch({ itemsBytes: ready.map((x) => x.r.playerFile.size), parentCount, marginUstx: '0', receipt: S.receipt })");
    expect(suno).toContain('body:JSON.stringify({bytes:PLAYER.size,parentCount:parentList().length,receipt:wantReceipt()})');
    expect(suno).toContain("A.estimateBatch({ itemsBytes:ready.map(it=>it.player.size), parentCount:parentList().length, marginUstx:'0', receipt:wantReceipt() })");
  });

  it('describes the job to the engine the same way, and only ever as origin suno', () => {
    expect(page).toContain("mime: 'text/html', deps, parents, fastTrack: true, origin: 'suno', receipt: S.receipt");
    expect(page).toContain("sunoPlayer: { ok: true, title: r.title || '', artist: r.artist || '', hasCover: !!r.hasCover, playerBytes: r.playerFile.size }");
    expect(page).toContain("return { items, parents, marginUstx: '0', strict: false, fastTrack: true, origin: 'suno', receipt: S.receipt, ...who }");
    expect([...page.matchAll(/origin: '([a-z]+)'/g)].map((m) => m[1]).every((o) => o === 'suno')).toBe(true);
    // The wizard route only: this page never mints straight from the wallet, as /inscribe does for small files.
    expect(page).not.toMatch(/callContract|mint-single-tx/);
  });

  it('reads a partner link exactly as /wizard/suno does, and passes only the name to the engine', () => {
    const grab = (html: string) => squash(/function referralSlug\(\)\{[\s\S]*?\n\}\n/.exec(html)?.[0]);
    expect(grab(page)).toBeTruthy();
    expect(grab(page)).toBe(grab(suno));
    expect(page).toContain('A().createJob({ ...body, referral: referralSlug() })');
    expect((page.match(/createJob\(/g) || []).length).toBe(1);
    expect(page).not.toMatch(/referralAddress|payoutAddress/);
  });

  it('keeps the receipt off unless asked for, and never remembers it', () => {
    expect(page).toMatch(/receipt: false,/);
    expect(page).not.toContain('xao-onchain-receipt');
  });

  it('never falls back to a browser wallet when the automation harness is present', () => {
    expect(page).toContain('const W = () => window.XtrataWizardFunding || window.XtrataWallet || null;');
    expect(page).toContain('playerHashes: hashes');
  });
});

describe('SUNO More, simplified: the page itself', () => {
  // What is written into the page for the first screen, before any script runs.
  const first = page.slice(page.indexOf('<body'), page.indexOf('<script'));
  const text = first.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));

  it('opens with a short first screen: the headline, one line and the drop box', () => {
    expect(first).toContain('Made a song in Suno? Put it on-chain.');
    expect(first).toContain('id="drop"');
    expect(words.length).toBeLessThan(60);
    for (const w of ['Opus', 'agent', 'one-shot', 'destroyed', 'master', 'token']) expect(text).not.toMatch(new RegExp(`\\b${w}`, 'i'));
  });

  it('draws that same first screen from its script, so nothing jumps when the script starts', () => {
    for (const s of ['Made a song in Suno? Put it on-chain.', 'It becomes a player with its cover, title and lyrics.', '<b>Choose a song</b><span>or drop it here. One song, or several.</span>'])
      expect(page.split(s).length - 1, s).toBe(2);
  });

  it('has the five steps of /inscribe', () => {
    expect(page).toContain("const STEPS = ['File', 'Check', 'Your turn', 'Inscribing', 'Done'];");
  });

  it('does not load the floating radio bar', () => {
    expect(suno).toContain('/xtrata-radio.js');
    expect(page).not.toContain('xtrata-radio');
  });

  it('shows mock mode with a badge', () => {
    expect(page).toMatch(/id="mockBadge"[^>]*hidden>Mock</);
    expect(page).toContain("$('#mockBadge').hidden = !mock();");
  });

  it('is kept out of search while it is being tested', () => {
    expect(page).toContain('<meta name="robots" content="noindex" />');
  });
});

describe('SUNO More, simplified: where it is served', () => {
  const isolated = (path: string) => new RegExp(`^${path.replace(/[.]/g, '\\.')}\\n\\s+Cross-Origin-Opener-Policy: same-origin\\n\\s+Cross-Origin-Embedder-Policy: require-corp`, 'm');

  it('/sunomore serves the page, with or without the slash', () => {
    expect(rules.find((x) => x[0] === '/sunomore')).toEqual(['/sunomore', '/wizard/sunomore', '200']);
    expect(rules.find((x) => x[0] === '/sunomore/')).toEqual(['/sunomore/', '/wizard/sunomore', '200']);
  });

  it('gets the same isolation as /wizard/suno, at every address it answers at', () => {
    // Headers follow the address that was asked for, not the file behind it, so each address needs its own rule.
    for (const p of ['/sunomore', '/sunomore/', '/wizard/sunomore', '/wizard/sunomore.html', '/wizard/suno', '/wizard/suno.html'])
      expect(headers, `no isolation headers for ${p}`).toMatch(isolated(p));
  });

  it('a partner has a link to it: /sunomore/<partner> opens the page with only their name', () => {
    expect(rules.find((x) => x[0] === '/sunomore/:slug')).toEqual(['/sunomore/:slug', '/sunomore/?ref=:slug', '302']);
    // It lands on an address that serves the page with isolation on (above), and the page reads the name from there.
    expect(page).toContain("new URLSearchParams(location.search).get('ref')");
    // The bare address must go on serving the page. Pages matches an exact address before a pattern; they are also
    // first in the file, and a pattern needs at least one character, so /sunomore/ itself is never taken for a name.
    const at = (p: string) => rules.findIndex((x) => x[0] === p);
    expect(at('/sunomore')).toBeGreaterThan(-1); expect(at('/sunomore/')).toBeGreaterThan(-1);
    expect(at('/sunomore')).toBeLessThan(at('/sunomore/:slug')); expect(at('/sunomore/')).toBeLessThan(at('/sunomore/:slug'));
    expect(rules.filter((x) => x[0].startsWith('/sunomore')).map((x) => x[0])).toEqual(['/sunomore', '/sunomore/', '/sunomore/:slug']);
  });

  it('the partner gets the same terms as on /wizard/suno, because it is the same kind of job', () => {
    // Suno jobs take referrals (referral-suno.test.ts covers the payout, the rebate and the receipt for that kind of
    // job); this page only ever makes that kind, and hands the engine the name and nothing else.
    expect(takesReferrals('suno')).toBe(true);
    expect([...page.matchAll(/origin:\s*'([a-z]+)'/g)].map((m) => m[1]).every((o) => o === 'suno')).toBe(true);
    expect(page).toContain('A().createJob({ ...body, referral: referralSlug() })');
    expect(page).not.toMatch(/referralAddress|payoutAddress|shareBps/);
    // One list of partners for both pages: the page does not keep or fetch its own.
    expect(page).not.toContain('music-partners.json');
  });

  it('/wizard/suno is still where /s/<partner> and every other page send people', () => {
    expect(rules.find((x) => x[0] === '/s/:slug')).toEqual(['/s/:slug', '/wizard/suno?ref=:slug', '302']);
    expect(rules.filter((x) => (x[1] || '').includes('sunomore')).map((x) => x[0])).toEqual(['/sunomore', '/sunomore/', '/sunomore/:slug']);
    for (const f of ['suno.html', 'next.html', 'index.html', 'manifests.html'])
      expect(read(`../../../xtrata-agent-one/wizard/${f}`), `${f} links to the page under test`).not.toContain('sunomore');
  });
});
