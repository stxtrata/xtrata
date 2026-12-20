// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';

// /inscribe (wizard/next.html), music: a player is never inscribed without an artist name, and a player with no
// artwork gets a reminder with a link that opens the picture chooser. Neither appears for a song that has both.
//
// This runs the page's own script, unedited, against its own markup. Only what the page loads from other files is
// stood in for: the player builder (it reports what music-build.js reports, with no audio work) and the agent.
const html = readFileSync('xtrata-agent-one/wizard/next.html', 'utf8');
const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const pageScript = inline.reduce((a, b) => (b.length > a.length ? b : a), '');
const markup = /<body[^>]*>([\s\S]*)<\/body>/.exec(html)![1].replace(/<script[\s\S]*?<\/script>/g, '');

type Tags = { title?: string; artist?: string; cover?: string };
const tagged = new WeakMap<File, Tags>();
const song = (name: string, tags: Tags = {}) => { const f = new File([new Uint8Array(4096)], name, { type: 'audio/mpeg' }); tagged.set(f, tags); return f; };
const picture = (name = 'cover.png', type = 'image/png') => new File([new Uint8Array([137, 80, 78, 71, 1, 2, 3])], name, { type });
const builds: any[] = [];
const jobs: any[] = [];

function standIns() {
  const w = window as any;
  w.XAO_CONFIG = { mock: true }; w.XAO_AGENT_BUILD = '2099-01-01.1';
  w.XtrataMusic = {
    build: async (f: File, _say: unknown, o: any = {}) => {
      builds.push({ file: f.name, artist: o.artist, cover: o.coverB64 !== undefined });
      const t = tagged.get(f) || {}; const base = f.name.replace(/\.[^.]+$/, '');
      const title = o.title !== undefined ? o.title : t.title || base, artist = o.artist !== undefined ? String(o.artist).trim() : t.artist || '';
      const coverB64 = o.format === 'artwork' ? (o.coverB64 !== undefined ? o.coverB64 : t.cover || null) : null;
      const doc = `<html>${title}|${artist}|${coverB64 || ''}|${o.format}</html>`;
      return { playerFile: new File([doc], 'p.html', { type: 'text/html' }), html: doc, title, artist, album: '', format: o.format, quality: o.quality, audioLabel: 'Opus',
        hasCover: !!coverB64, hasLyrics: false, coverB64, coverMime: coverB64 ? o.coverMime || 'image/jpeg' : null, coverSource: coverB64 ? (o.coverB64 ? 'upload' : 'file') : 'none', coverRef: null, audioRef: null, appearance: {} };
    },
  };
  w.XtrataAgent = {
    health: async () => ({ mock: true, net: 'mainnet' }), listJobs: async () => [], unfinishedJobs: async () => [], handoffAvailable: () => false,
    estimate: async (b: any) => ({ requiredUstx: String(1000000 + b.bytes), single: false }),
    estimateBatch: async (b: any) => ({ requiredUstx: String(2000000), items: b.itemsBytes.map(() => ({ protocolFee: '1', minerReserve: '1' })) }),
    createJob: async (b: any) => { jobs.push(b); return { jobId: 'j1', status: 'AWAITING_DEPOSIT', requiredUstx: '1', depositAddress: 'SP000', ...b }; },
    getJob: async () => ({ job: { jobId: 'j1', status: 'AWAITING_DEPOSIT', requiredUstx: '1', depositAddress: 'SP000' }, status: {} }), runJob: async () => ({}),
  };
  w.XtrataUI = { confirmDanger: async () => true, unfinishedBanner: () => {}, keepOpenBanner: () => {}, lastActivity: () => '', copyDiagnostics: () => {}, inscribeLockNotice: () => {} };
  w.XtrataWallet = { getAddress: () => 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7', connect: async () => 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7' };
}
// Each test loads the page afresh into the same document, so what the last copy left listening or ticking is removed first.
const heard: [EventTarget, string, any][] = []; const ticking: any[] = [];
const realAdd = new Map<EventTarget, any>(); let realEvery: any = null;
function fresh() {
  heard.splice(0).forEach(([t, k, f]) => t.removeEventListener(k, f)); ticking.splice(0).forEach((id) => clearInterval(id));
  for (const t of [document, window] as EventTarget[]) { if (!realAdd.has(t)) realAdd.set(t, t.addEventListener.bind(t)); (t as any).addEventListener = (k: string, f: any, o: any) => { heard.push([t, k, f]); return realAdd.get(t)(k, f, o); }; }
  realEvery = realEvery || globalThis.setInterval; (window as any).setInterval = (globalThis as any).setInterval = ((f: any, ms: number) => { const id = realEvery(f, ms); ticking.push(id); return id; }) as any;
}
function load() {
  fresh(); document.body.innerHTML = markup; builds.length = 0; jobs.length = 0; localStorage.clear(); sessionStorage.clear(); standIns();
  // The builder's files are not fetched here: mark them as already loaded, which is all loadMusic() looks at.
  const reach = '\n;musicLoad = Promise.resolve(); return { S, takeFiles, begin, buildSongs };';
  return new Function(pageScript + reach)() as { S: any; takeFiles(fs: File[], add?: boolean): void; begin(): Promise<void>; buildSongs(cover: null, only?: any): Promise<void> };
}
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T | null;
const tick = () => new Promise((r) => setTimeout(r, 0));
async function until(ok: () => boolean, what: string) { for (let i = 0; i < 600; i += 1) { if (ok()) return; await tick(); } throw new Error('never happened: ' + what); }
const go = () => { const b = $('#foot [data-act="begin"]') as HTMLButtonElement; return { text: (b.textContent || '').trim(), held: b.disabled }; };
const click = (el: Element | null) => el!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
const typeArtist = (v: string) => { const el = $<HTMLInputElement>('#needArtist')!; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };

describe('/inscribe, music: the artist name is required', () => {
  let at: ReturnType<typeof load>;
  const settled = () => until(() => at.S.songs.length > 0 && at.S.songs.every((x: any) => x.state === 'ready') && !!at.S.est, 'the songs and the price being ready');
  beforeEach(async () => { at = load(); await tick(); await tick(); });

  it('a song with its artist and artwork goes straight through: nothing extra is asked or shown', async () => {
    at.takeFiles([song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' })]); await settled();
    expect($('#needArtist')).toBeNull(); expect($('.card.need')).toBeNull(); expect($('.card.remind')).toBeNull();
    expect(go()).toEqual({ text: 'Continue', held: false });
    expect(builds).toEqual([{ file: 'neon.mp3', artist: undefined, cover: false }]);   // built once, with nothing added
    await at.begin(); expect(jobs).toHaveLength(1);
  });

  it('a song with no artist is held on Check until one is typed and saved', async () => {
    at.takeFiles([song('plain-take.wav', { cover: 'AAAA' })]); await settled();
    expect($('.card.need')!.textContent).toContain('This song has no artist name');
    expect(go()).toEqual({ text: 'Add the artist to continue', held: true });
    await at.begin(); expect(jobs).toHaveLength(0);                 // the backstop behind the held button
    expect($('#foot')!.textContent).toContain('Add the artist name first');

    click($('[data-act="saveArtist"]')); await tick();              // saving an empty box changes nothing
    expect(builds).toHaveLength(1); expect(go().held).toBe(true);
    typeArtist('   '); click($('[data-act="saveArtist"]')); await tick();
    expect(builds).toHaveLength(1); expect(go().held).toBe(true);

    typeArtist('Ada Vale'); click($('[data-act="saveArtist"]')); await until(() => builds.length === 2, 'the rebuild'); await settled();
    expect(at.S.songs[0].r.artist).toBe('Ada Vale');
    expect($('#needArtist')).toBeNull();
    expect(go()).toEqual({ text: 'Continue', held: false });
    await at.begin(); expect(jobs).toHaveLength(1);
  });

  it('Enter in the box saves, and what is typed survives the screen being drawn again', async () => {
    at.takeFiles([song('plain-take.wav', { cover: 'AAAA' })]); await settled();
    typeArtist('Ada Va'); const box = $('#needArtist');
    at.takeFiles([song('b.mp3', { artist: 'B', cover: 'AAAA' })], true); await settled();   // a song is added: Check is drawn again
    expect($('#needArtist')).not.toBe(box); expect($<HTMLInputElement>('#needArtist')!.value).toBe('Ada Va');
    typeArtist('Ada Vale'); $('#needArtist')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    await until(() => builds.length === 3, 'the rebuild'); await settled();
    expect(at.S.songs[0].r.artist).toBe('Ada Vale'); expect(go().held).toBe(false);
  });

  it('in a list, only the songs without an artist are asked, and one name fills them', async () => {
    at.takeFiles([song('one.wav', { cover: 'AAAA' }), song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' }), song('three.wav', { cover: 'AAAA' })]); await settled();
    expect($('.card.need')!.textContent).toContain('2 of these songs have no artist name');
    expect(go()).toEqual({ text: 'Add the artist to continue', held: true });
    const before = builds.length;
    typeArtist('The Tides'); click($('[data-act="saveArtist"]')); await until(() => builds.length === before + 2, 'two rebuilds'); await settled();
    expect(at.S.songs.map((x: any) => x.r.artist)).toEqual(['The Tides', 'Ada Vale', 'The Tides']);
    expect(builds.slice(before).map((b) => b.file)).toEqual(['one.wav', 'three.wav']);   // the complete song is not touched
    expect(go().held).toBe(false);
  });

  it('works both ways: an artist taken out again in Customise holds it again', async () => {
    at.takeFiles([song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' })]); await settled();
    expect(go().held).toBe(false);
    at.S.songs[0].o = { ...at.S.songs[0].o, artist: '' }; await at.buildSongs(null, at.S.songs[0]); await settled();   // what Customise does when the box is emptied
    expect(go()).toEqual({ text: 'Add the artist to continue', held: true }); expect($('#needArtist')).toBeTruthy();
  });

  it('the sound file on its own carries no names, so it is not asked', async () => {
    at.S.format = 'audio'; at.takeFiles([song('plain-take.wav')]); await settled();
    expect($('#needArtist')).toBeNull(); expect($('.card.remind')).toBeNull(); expect(go().held).toBe(false);
  });
});

describe('/inscribe, music: artwork is a reminder, never a block', () => {
  let at: ReturnType<typeof load>;
  const settled = () => until(() => at.S.songs.length > 0 && at.S.songs.every((x: any) => x.state === 'ready') && !!at.S.est, 'the songs and the price being ready');
  beforeEach(async () => { at = load(); await tick(); await tick(); });
  const choose = async (f: File) => { const el = $<HTMLInputElement>('#artPick')!; Object.defineProperty(el, 'files', { configurable: true, value: [f] }); await (el as any).onchange({ target: el }); };

  it('a song with no artwork can continue, with a reminder and a link that opens the picture chooser', async () => {
    at.takeFiles([song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale' })]); await settled();
    expect($('.card.remind')!.textContent).toContain('This song has no artwork. You can carry on without it.');
    expect(go()).toEqual({ text: 'Continue', held: false });
    let opened = 0; $('#artPick')!.addEventListener('click', (e) => { opened += 1; e.preventDefault(); });
    click($('[data-act="addArt"]')); expect(opened).toBe(1);

    await choose(picture()); await until(() => builds.length === 2, 'the rebuild'); await settled();
    expect(at.S.songs[0].r).toMatchObject({ hasCover: true, coverSource: 'upload', artist: 'Ada Vale' });
    expect($('.card.remind')).toBeNull(); expect(go().held).toBe(false);
  });

  it('refuses a file that is not a picture, or is too big, and says so', async () => {
    at.takeFiles([song('neon.mp3', { artist: 'Ada Vale' })]); await settled();
    await choose(picture('notes.txt', 'text/plain')); await tick();
    expect(at.S.songs[0].r.hasCover).toBe(false); expect($('#foot')!.textContent).toContain('must be a PNG, JPEG, WebP or GIF');
  });

  it('a player set to have no cover is not reminded', async () => {
    at.S.format = 'details'; at.takeFiles([song('neon.mp3', { artist: 'Ada Vale' })]); await settled();
    expect($('.card.remind')).toBeNull(); expect(go().held).toBe(false);
  });

  it('with neither, the artist is asked for (and holds), the artwork is only mentioned', async () => {
    at.takeFiles([song('plain-take.wav')]); await settled();
    expect($('.card.need')).toBeTruthy(); expect($('.card.remind')).toBeTruthy(); expect(go().held).toBe(true);
    typeArtist('Ada Vale'); click($('[data-act="saveArtist"]')); await until(() => builds.length === 2, 'the rebuild'); await settled();
    expect($('.card.need')).toBeNull(); expect($('.card.remind')).toBeTruthy(); expect(go()).toEqual({ text: 'Continue', held: false });
  });

  it('in a list, one picture goes on each song that has none, and the others keep theirs', async () => {
    at.takeFiles([song('a.mp3', { artist: 'A' }), song('b.mp3', { artist: 'B', cover: 'BBBB' }), song('c.mp3', { artist: 'C' })]); await settled();
    expect($('.card.remind')!.textContent).toContain('2 songs have no artwork');
    const n = builds.length; await choose(picture()); await until(() => builds.length === n + 2, 'two rebuilds'); await settled();
    expect(builds.slice(n).map((b) => b.file)).toEqual(['a.mp3', 'c.mp3']);
    expect(at.S.songs.map((x: any) => x.r.coverSource)).toEqual(['upload', 'file', 'upload']);
    expect(at.S.songs[1].r.coverB64).toBe('BBBB'); expect($('.card.remind')).toBeNull();
  });
});
