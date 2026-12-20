// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';

// /music/inscribe/ (the music wizard): the same two rules as /inscribe. A player is never inscribed without an artist
// name; a player with no artwork gets a reminder with a link that opens the picture chooser, and can still go on.
//
// This runs the page's own script and its own helper files against its own markup. Only the player builder (no audio
// work here; it reports what music-build.js reports) and the agent are stood in for.
const html = readFileSync('music/inscribe/index.html', 'utf8');
const markup = /<body[^>]*>([\s\S]*)<\/body>/.exec(html)![1].replace(/<script[\s\S]*?<\/script>/g, '');
// The page's scripts, in the page's order, run as one: its helper files share names with its own script, as scripts on a
// page do. Left out: the audio encoder, the player builder and the agent, which are stood in for below.
const STOOD_IN = /ffmpeg|music-build|audio-processing|agent-one/;
const pageScript = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].map((m) => {
  const src = /\bsrc="([^"?]+)/.exec(m[1]);
  if (!src) return m[2];
  return STOOD_IN.test(src[1]) ? '' : readFileSync('xtrata-agent-one/wizard/' + src[1].replace(/^.*\//, ''), 'utf8');
}).join('\n;\n');

type Tags = { title?: string; artist?: string; cover?: string };
const tagged = new WeakMap<File, Tags>();
const song = (name: string, tags: Tags = {}) => { const f = new File([new Uint8Array(4096)], name, { type: 'audio/mpeg' }); tagged.set(f, tags); return f; };
const builds: any[] = [];

function standIns() {
  const w = window as any;
  w.XAO_CONFIG = { mock: true }; w.XAO_AGENT_BUILD = '2099-01-01.1';
  URL.createObjectURL = () => 'about:blank'; URL.revokeObjectURL = () => {};
  w.XtrataMusic = {
    probe: async () => ({}),
    build: async (f: File, _say: unknown, o: any = {}) => {
      const format = o.format || (document.querySelector('#musicFormat') as HTMLSelectElement).value;
      builds.push({ file: f.name, artist: o.artist });
      const t = tagged.get(f) || {}; const base = f.name.replace(/\.[^.]+$/, '');
      const title = o.title != null && String(o.title).trim() ? String(o.title).trim() : t.title || base, artist = o.artist != null ? String(o.artist).trim() : t.artist || '';
      const coverB64 = format === 'artwork' ? (o.coverB64 !== undefined ? o.coverB64 : t.cover || null) : null;
      const doc = `<html>${title}|${artist}|${coverB64 || ''}|${format}</html>`;
      return { playerFile: new File([doc], 'p.html', { type: 'text/html' }), html: doc, title, artist, album: '', lyrics: '', format, quality: 'optimised', audioLabel: 'Opus', metadata: { title, artist },
        hasCover: !!coverB64, hasLyrics: false, coverB64, coverMime: coverB64 ? o.coverMime || 'image/jpeg' : null, coverSource: coverB64 ? (o.coverB64 ? 'upload' : 'file') : 'none', coverRef: null, audioRef: null, appearance: o.appearance || {}, sourceBytes: f.size, audioBytes: 10 };
    },
  };
  const price = (n: number) => String(1000000 + n);
  w.XtrataAgent = {
    health: async () => ({ mock: true, net: 'mainnet' }), listJobs: async () => [], unfinishedJobs: async () => [], handoffAvailable: () => false,
    estimate: async (b: any) => ({ requiredUstx: price(b.bytes) }),
    estimateBatch: async (b: any) => ({ requiredUstx: price(9), items: b.itemsBytes.map((n: number) => ({ protocolFee: String(n), minerReserve: '0' })) }),
  };
  w.XtrataUI = { confirmDanger: async () => true, unfinishedBanner: () => {}, keepOpenBanner: () => {}, lastActivity: () => '', copyDiagnostics: () => {}, inscribeLockNotice: () => {} };
}
const heard: [EventTarget, string, any][] = []; const ticking: any[] = []; const realAdd = new Map<EventTarget, any>(); let realEvery: any = null;
function fresh() {
  heard.splice(0).forEach(([t, k, f]) => t.removeEventListener(k, f)); ticking.splice(0).forEach((id) => clearInterval(id));
  for (const t of [document, window] as EventTarget[]) { if (!realAdd.has(t)) realAdd.set(t, t.addEventListener.bind(t)); (t as any).addEventListener = (k: string, f: any, o: any) => { heard.push([t, k, f]); return realAdd.get(t)(k, f, o); }; }
  realEvery = realEvery || globalThis.setInterval; (window as any).setInterval = (globalThis as any).setInterval = ((f: any, ms: number) => { const id = realEvery(f, ms); ticking.push(id); return id; }) as any;
}
function load() {
  fresh(); document.body.innerHTML = markup; builds.length = 0; localStorage.clear(); sessionStorage.clear(); standIns();
  const reach = '\n;return { pickFile, enterMusicBatch, SB, get NEEDS(){ return NEEDS; }, get META(){ return META; } };';
  const at = new Function(pageScript + reach)() as { pickFile(f: File): Promise<void>; enterMusicBatch(fs: File[]): void; SB: any; NEEDS: string[]; META: any };
  // The page starts on 'a player with artwork' (the option marked selected); this environment does not honour that mark on a hidden list.
  (document.querySelector('#musicFormat') as HTMLSelectElement).value = 'artwork';
  return at;
}
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
const tick = () => new Promise((r) => setTimeout(r, 0));
async function until(ok: () => boolean, what: string) { for (let i = 0; i < 800; i += 1) { if (ok()) return; await tick(); } throw new Error('never happened: ' + what); }
const go = () => ({ text: $('#go').textContent || '', held: ($('#go') as HTMLButtonElement).disabled });

describe('/music/inscribe/, one song', () => {
  let at: ReturnType<typeof load>;
  beforeEach(async () => { at = load(); await tick(); await tick(); });

  it('a song with its artist and artwork is not asked for anything', async () => {
    await at.pickFile(song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' }));
    expect(at.NEEDS).toEqual([]); expect($('#hint').textContent).toBe('');
    expect(go().text).not.toMatch(/Add /);
    expect(builds).toHaveLength(1);
  });

  it('a song with no artist is held until one is added and applied', async () => {
    await at.pickFile(song('plain-take.wav', { cover: 'AAAA' }));
    expect(at.NEEDS).toEqual(['an artist']);
    expect(go()).toEqual({ text: 'Add an artist to continue', held: true });
    expect($('#hint').textContent).toContain('still needs an artist'); expect($('#editPanel').style.display).toBe('block');
    $<HTMLInputElement>('#eArtist').value = 'Ada Vale'; await ($('#applyEdits') as any).onclick();
    expect(at.META.artist).toBe('Ada Vale'); expect(at.NEEDS).toEqual([]);
    expect(go().text).not.toMatch(/Add an artist/);
  });

  it('a song with no artwork is reminded, with a link that opens the picture chooser, and is not held', async () => {
    await at.pickFile(song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale' }));
    expect(at.NEEDS).toEqual([]);
    expect($('#hint').textContent).toContain('No artwork on this track yet — you can inscribe without it.');
    expect($('#hint a')!.getAttribute('onclick')).toBe('musicAddArt();return false');
    expect(go().text).not.toMatch(/Add /);
    let opened = 0; $('#eCoverPick').addEventListener('click', (e) => { opened += 1; e.preventDefault(); });
    (window as any).musicAddArt();
    expect(opened).toBe(1); expect($('#editPanel').style.display).toBe('block');
  });

  it('the sound file on its own carries no names, so it is not asked', async () => {
    ($('#musicFormat') as HTMLSelectElement).value = 'audio';
    await at.pickFile(song('plain-take.wav'));
    expect(at.NEEDS).toEqual([]); expect($('#hint').textContent).toBe('');
  });
});

describe('/music/inscribe/, a batch', () => {
  let at: ReturnType<typeof load>;
  const batchGo = () => ({ text: $('#sbGo').textContent || '', held: ($('#sbGo') as HTMLButtonElement).disabled });
  const settled = () => until(() => at.SB.active && !at.SB.busy && at.SB.items.every((x: any) => x.status === 'ready') && !!at.SB.EST, 'the batch settling');
  beforeEach(async () => { at = load(); await tick(); await tick(); });

  it('holds the batch for a song with no artist, says where to type it, and lets go once it is typed', async () => {
    at.enterMusicBatch([song('plain-take.wav', { cover: 'AAAA' }), song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' })]); await settled();
    expect(at.SB.items.map((x: any) => x.needs)).toEqual([['an artist'], []]);
    expect(document.querySelectorAll('#sbList .sbrow')[0].textContent).toContain('needs an artist — type it in the Artist box below');
    expect($('#sbDropped').textContent).toContain('1 song needs an artist');
    expect(batchGo().held).toBe(true);
    (window as any).sbDraft(0, 'artist', 'Ada Vale'); (window as any).sbQuick(0); await until(() => at.SB.items[0].info.artist === 'Ada Vale', 'the artist going in'); await settled();
    expect(at.SB.items[0].needs).toEqual([]);
    expect(batchGo().text).not.toMatch(/still need/);
    expect(builds.filter((b) => b.file === 'neon.mp3')).toHaveLength(1);   // the complete song is not touched
  });

  it('reminds about a song with no artwork, with a link to its picture chooser, without holding the batch', async () => {
    at.enterMusicBatch([song('a.mp3', { artist: 'A', cover: 'AAAA' }), song('b.mp3', { artist: 'B' })]); await settled();
    expect(at.SB.items.map((x: any) => x.needs)).toEqual([[], []]);
    expect($('#sbDropped').textContent).toContain('1 song has no artwork yet — you can inscribe without it.');
    expect($('#sbDropped a')!.getAttribute('onclick')).toBe('sbArt(1);return false');
    expect(batchGo().text).not.toMatch(/still need/);
  });

  it('a complete batch shows neither', async () => {
    at.enterMusicBatch([song('a.mp3', { artist: 'A', cover: 'AAAA' }), song('b.mp3', { artist: 'B', cover: 'BBBB' })]); await settled();
    expect($('#sbDropped').textContent).toBe(''); expect($('#sbDropped a')).toBeNull();
  });
});
