// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';

// /wizard/suno (SUNO More): a song that arrives without artwork or an artist has to be able to continue once they are
// added. It could not: one song stayed on "Add artwork and an artist to continue" after Apply, and in a batch a song
// with no artist had nowhere to type one, so the whole batch was held.
//
// This runs the page's own script, unedited, against its own markup. Only what the page loads from other files is stood
// in for: the player builder (same override rules as suno-build.js, no audio work) and the agent (mock, fixed prices).

// Read from the project folder, as the other page tests in this environment do (import.meta.url is not a file address here).
const html = readFileSync('xtrata-agent-one/wizard/suno.html', 'utf8');
const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const pageScript = inline.reduce((a, b) => (b.length > a.length ? b : a), '');
const markup = /<body[^>]*>([\s\S]*)<\/body>/.exec(html)![1].replace(/<script[\s\S]*?<\/script>/g, '');

type Tags = { title?: string; artist?: string; cover?: string };
const tagged = new WeakMap<File, Tags>();
const song = (name: string, tags: Tags = {}) => { const f = new File([new Uint8Array(2048)], name, { type: 'audio/mpeg' }); tagged.set(f, tags); return f; };
const image = (name = 'cover.png') => new File([new Uint8Array([137, 80, 78, 71, 1, 2, 3])], name, { type: 'image/png' });
const builds: any[] = [];

function standIns() {
  const w = window as any;
  w.XAO_CONFIG = { mock: true }; w.XAO_AGENT_BUILD = '2099-01-01.1';
  w.buildXtrataAudioPlayerHtml = () => '';
  // A row's preview frame points at a blob address, which this environment cannot open: give it an empty page instead.
  URL.createObjectURL = () => 'about:blank'; URL.revokeObjectURL = () => {};
  w.XtrataSuno = {
    probe: async (f: File) => { const t = tagged.get(f) || {}; return { title: t.title || '', artist: t.artist || '', hasCover: !!t.cover, hasTitle: !!t.title, hasArtist: !!t.artist }; },
    // The rules of suno-build.js: an override that is given wins, even when empty; a title falls back to the file name.
    build: async (f: File, _say: unknown, o: any = {}) => {
      builds.push({ file: f.name, over: { ...o } });
      const t = tagged.get(f) || {}; const base = f.name.replace(/\.[^.]+$/, '');
      const pick = (ov: unknown, fb: string) => (ov != null ? String(ov).trim() : fb);
      const title = pick(o.title, t.title || base) || base, artist = pick(o.artist, t.artist || '');
      const coverB64 = o.coverB64 !== undefined ? o.coverB64 : t.cover || null;
      const doc = `<html><body>${title}|${artist}|${coverB64 || ''}</body></html>`;
      return { playerFile: new File([doc], 'p.player.html', { type: 'text/html' }), html: doc, title, artist, album: '', lyrics: '', hasCover: !!coverB64, hasLyrics: false,
        coverB64, coverMime: o.coverMime || (coverB64 ? 'image/jpeg' : undefined), playerBytes: doc.length, sourceBytes: f.size, opusBytes: 1024 };
    },
  };
  const price = (n: number) => String(1000000 + n);
  w.XtrataAgent = {
    health: async () => ({ mock: true, net: 'mainnet' }),
    estimate: async (b: any) => ({ requiredUstx: price(b.bytes) }),
    estimateBatch: async (b: any) => ({ requiredUstx: price(b.itemsBytes.reduce((x: number, y: number) => x + y, 0)), items: b.itemsBytes.map((n: number) => ({ protocolFee: String(n), minerReserve: '0' })) }),
    unfinishedJobs: async () => [], listJobs: async () => [],
  };
  w.XtrataUI = { confirmDanger: async () => true, unfinishedBanner: () => {}, keepOpenBanner: () => {}, lastActivity: () => '', copyDiagnostics: () => {}, inscribeLockNotice: () => {} };
}

/** The page, loaded. What the script declares is reached through `at`, since a classic script's let/const are not on window. */
function load() {
  document.body.innerHTML = markup; builds.length = 0; standIns();
  const reach = '\n;return { pickFile, enterSunoBatch, SB, get NEEDS(){ return NEEDS; }, get PLAYER(){ return PLAYER; }, get META(){ return META; }, get building(){ return building; } };';
  return new Function(pageScript + reach)() as { pickFile(f: File): Promise<void>; enterSunoBatch(fs: File[]): void; SB: any; NEEDS: string[]; PLAYER: File; META: any; building: boolean };
}
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
const go = () => ({ text: $('#go').textContent || '', held: ($('#go') as HTMLButtonElement).disabled });
const tick = () => new Promise((r) => setTimeout(r, 0));
async function until(ok: () => boolean, what: string) { for (let i = 0; i < 400; i += 1) { if (ok()) return; await tick(); } throw new Error('never happened: ' + what); }
const choose = async (input: string, file: File) => { const el = $<HTMLInputElement>(input); Object.defineProperty(el, 'files', { configurable: true, value: [file] }); await (el as any).onchange(); };
const apply = () => ($('#applyEdits') as any).onclick() as Promise<void>;

describe('/wizard/suno, one song that arrives without artwork or an artist', () => {
  let at: ReturnType<typeof load>;
  beforeEach(async () => { at = load(); await tick(); });

  it('asks for both, and lets it through once both are added and applied', async () => {
    await at.pickFile(song('plain-take.wav'));
    expect(at.NEEDS).toEqual(['artwork', 'an artist']);
    expect(go()).toEqual({ text: 'Add artwork and an artist to continue', held: true });

    $<HTMLInputElement>('#eArtist').value = 'Ada Vale';
    await choose('#eCoverPick', image()); await until(() => /New artwork staged/.test($('#editHint').textContent || ''), 'the artwork being read');
    await apply();

    expect(at.META).toMatchObject({ artist: 'Ada Vale', hasCover: true });
    expect(at.NEEDS).toEqual([]);
    expect(go().held).toBe(false); expect(go().text).toMatch(/^Inscribe my track/);
    expect($('#hint').textContent).toBe('');
    expect($('#editHint').textContent).toContain('Preview updated');
  });

  it('adding only one of them leaves exactly the other being asked for', async () => {
    await at.pickFile(song('plain-take.wav'));
    $<HTMLInputElement>('#eArtist').value = 'Ada Vale'; await apply();
    expect(at.NEEDS).toEqual(['artwork']);
    expect(go()).toEqual({ text: 'Add artwork to continue', held: true });
    expect($('#hint').textContent).toContain('still needs artwork');
    expect($('#editHint').textContent).toBe('Preview updated — still needs artwork.');
  });

  it('works both ways: taking the artist off a complete song holds it again, putting it back releases it', async () => {
    await at.pickFile(song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' }));
    expect(at.NEEDS).toEqual([]); expect(go().held).toBe(false);
    $<HTMLInputElement>('#eArtist').value = ''; await apply();
    expect(go()).toEqual({ text: 'Add an artist to continue', held: true });
    $<HTMLInputElement>('#eArtist').value = 'Ada Vale'; await apply();
    expect(at.NEEDS).toEqual([]); expect(go().held).toBe(false);
  });

  it('a song that arrives complete is not asked for anything and its edit panel stays shut', async () => {
    await at.pickFile(song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' }));
    expect(at.NEEDS).toEqual([]); expect($('#editPanel').style.display).toBe('none');
    expect(builds).toEqual([{ file: 'neon.mp3', over: {} }]);
  });
});

describe('/wizard/suno, a batch with a song that arrives without artwork or an artist', () => {
  let at: ReturnType<typeof load>;
  const rows = () => [...document.querySelectorAll('#sbList .sbrow')] as HTMLElement[];
  const field = (i = 0) => rows()[i].querySelector('input[data-sbf="artist"]') as HTMLInputElement | null;
  const batchGo = () => ({ text: $('#sbGo').textContent || '', held: ($('#sbGo') as HTMLButtonElement).disabled });
  const settled = () => until(() => !at.SB.busy && at.SB.items.every((x: any) => x.status === 'ready') && !!at.SB.EST && !/updating/.test($('#sbPay').textContent || ''), 'the batch settling');
  // Typing: the box's own oninput attribute calls sbDraft (checked below); attribute handlers do not run in this environment.
  const type = (el: HTMLInputElement, v: string) => { el.value = v; (window as any).sbDraft(Number(el.dataset.sbi), el.dataset.sbf, v); };
  beforeEach(async () => {
    at = load(); await tick();
    at.enterSunoBatch([song('plain-take.wav'), song('neon.mp3', { title: 'Neon Harbour', artist: 'Ada Vale', cover: 'AAAA' })]); await settled();
  });

  it('says how to supply each missing piece, and gives the artist somewhere to go', () => {
    expect(at.SB.items[0].needs).toEqual(['artwork', 'an artist']);
    expect(rows()[0].textContent).toContain('needs artwork and an artist — 🖼 adds artwork, type the artist below');
    expect(field(0)).toBeTruthy(); expect(field(1)).toBeNull();
    expect(field(0)!.getAttribute('oninput')).toBe("sbDraft(0,'artist',this.value)");
    expect(field(0)!.getAttribute('onkeydown')).toContain('sbSaveDetails(0)');
    expect(rows()[0].querySelector('button[onclick="sbSaveDetails(0)"]')!.textContent).toBe('Save');
    expect(batchGo()).toEqual({ text: '1 song still needs artwork or details', held: true });
    expect($('#sbDropped').textContent).toContain('1 song still needs artwork or details');
  });

  it('is released once the artwork is added and the artist saved, in either order, each keeping the other', async () => {
    type(field(0)!, 'Ada Va');                                     // typed, not saved
    (window as any).sbArt(0); await choose('#sbArtPick', image()); await settled();
    expect(at.SB.items[0].info).toMatchObject({ hasCover: true, artist: '' });
    expect(rows()[0].textContent).toContain('needs an artist — type it below');
    expect(rows()[0].textContent).not.toContain('to add artwork');  // it used to say "use 🖼 to add artwork" here
    expect(field(0)!.value).toBe('Ada Va');                         // what was typed survived the rebuild of its row
    expect(batchGo().held).toBe(true);                              // typed but not saved is not in the player, so it still waits

    type(field(0)!, 'Ada Vale'); await (window as any).sbSaveDetails(0); await settled();
    expect(at.SB.items[0].info).toMatchObject({ hasCover: true, artist: 'Ada Vale' });
    expect(at.SB.items[0].needs).toEqual([]);
    expect(field(0)).toBeNull();
    expect(batchGo().held).toBe(false); expect(batchGo().text).toMatch(/^Inscribe 2 players/);

    (window as any).sbArt(0); await choose('#sbArtPick', image('second.png')); await settled();
    expect(at.SB.items[0].info).toMatchObject({ hasCover: true, artist: 'Ada Vale' });   // new artwork did not drop the saved artist
    expect(batchGo().held).toBe(false);
  });

  it('artist first, then artwork', async () => {
    type(field(0)!, 'Ada Vale'); await (window as any).sbSaveDetails(0); await settled();
    expect(at.SB.items[0].needs).toEqual(['artwork']);
    expect(rows()[0].textContent).toContain('needs artwork — use 🖼 to add artwork');
    (window as any).sbArt(0); await choose('#sbArtPick', image()); await settled();
    expect(at.SB.items[0].needs).toEqual([]); expect(batchGo().held).toBe(false);
  });

  it('saving an empty box changes nothing and says why', async () => {
    const before = builds.length;
    type(field(0)!, '   '); await (window as any).sbSaveDetails(0);
    expect(builds.length).toBe(before); expect($('#sbHint').textContent).toContain('Type it in the box first');
    expect(batchGo().held).toBe(true);
  });

  it('leaves a row alone while it is being typed in, when the list is drawn again for other reasons', async () => {
    const el = field(0)!; type(el, 'Ada');
    at.enterSunoBatch([song('third.mp3', { title: 'Third', artist: 'Ada Vale', cover: 'AAAA' })]);   // a new row: the whole list is redrawn, the draft is put back
    await settled();
    expect(field(0)!.value).toBe('Ada');
    const same = field(0)!; type(same, 'Ada V');
    (window as any).sbToggle(1); await tick();                                                        // another row changes: this one is not touched
    expect(field(0)).toBe(same); expect(same.value).toBe('Ada V');
  });

  it('songs that arrive complete are built exactly as before, with nothing extra passed to the builder', () => {
    expect(builds.filter((b) => b.file === 'neon.mp3')).toEqual([{ file: 'neon.mp3', over: {} }]);
    expect(rows()[1].querySelector('input')).toBeNull();
  });
});
