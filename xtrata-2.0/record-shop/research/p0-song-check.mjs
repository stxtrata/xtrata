// P0 proof 3 (7 Dec 2026): can a visitor's browser check a song listing on its own, with no server?
// Runs the radio's OWN song rules (src/lib/radio/inscription-metadata.ts, song-sources.mjs, artist-credits.mjs) on byte
// ranges of every song in the live shop catalogue and compares with the server's answers.
//   node research/p0-song-check.mjs     (from record-shop/, after npm ci; reads the live site)
// Ranges: first 256 KB, last 64 KB, and for songs whose audio was not in the first 256 KB, the first 1 MB, then the whole file.
import { build } from '../node_modules/esbuild/lib/main.js';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const SITE_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');  // xtrata-2.0

const SITE = process.env.SITE || 'https://xtrata.xyz';
const out = join(mkdtempSync(join(tmpdir(), 'p0-')), 'rules.mjs');
await build({ stdin: { contents: "export * from './src/lib/radio/inscription-metadata.ts'; export * from './src/lib/radio/song-sources.mjs'; export {radioArtist, radioTitle} from './src/lib/radio/artist-credits.mjs';", resolveDir: SITE_ROOT, loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'warning' });
const R = await import(out);
const cat = await (await fetch(SITE + '/music/shop/catalogue')).json();
const tracks = [...cat.albums, ...cat.singles].flatMap((r) => r.tracks.map((t) => ({ id: t.id, title: t.title, artist: r.artist, album: r.type === 'single' ? '' : r.title })));
const range = async (id, r) => { const res = await fetch(`${SITE}/i/${id}?raw=1`, r ? { headers: { Range: r } } : {}); return { text: Buffer.from(await res.arrayBuffer()).toString('utf8'), total: Number((res.headers.get('content-range') || '').split('/')[1]) || Number(res.headers.get('content-length')) } };
const norm = (s) => String(s || '').normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
const blank = (s) => !norm(s) || norm(s) === 'unknown artist';
const tagAt = (s) => s.search(/<(?:source|audio)\b[^>]*\bsrc=["']data:audio\//i);
const tally = { songs: tracks.length, title: 0, artist: 0, album: 0, linked: 0, audioIn256KB: 0, audioIn1MB: 0, audioWholeFileOnly: 0, notASong: [], bytes: 0, chunks: 0 };
let i = 0;
async function one(t) {
  const head = await range(t.id, 'bytes=0-262143'), tail = await range(t.id, 'bytes=-65536');
  tally.bytes += head.total; tally.chunks += Math.ceil(head.total / 16384);
  const m = R.inscriptionMetadata(head.text + '\n' + tail.text);
  if (norm(R.radioTitle(t.id, m.title)) === norm(t.title)) tally.title++;
  const a = R.radioArtist(t.id, m.artist); if (norm(a) === norm(t.artist) || (blank(a) && blank(t.artist))) tally.artist++;
  if (!t.album || norm(m.album) === norm(t.album)) tally.album++;
  if (R.linkedAudioId(head.text) !== null) return void tally.linked++;
  if (tagAt(head.text) >= 0) return void tally.audioIn256KB++;
  if (tagAt((await range(t.id, 'bytes=0-1048575')).text) >= 0) return void tally.audioIn1MB++;
  if (R.inscriptionHasAudio((await range(t.id)).text)) return void tally.audioWholeFileOnly++;
  tally.notASong.push(t.id);
}
await Promise.all(Array.from({ length: 6 }, async () => { while (i < tracks.length) await one(tracks[i++]); }));
console.log(JSON.stringify({ ...tally, megabytes: +(tally.bytes / 1e6).toFixed(1) }, null, 1));
