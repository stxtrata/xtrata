#!/usr/bin/env node
// Placeholder demo songs for stage 0: generated tones and generated covers, wrapped as self-contained HTML players
// in the same shape as real Xtrata players (title, JSON metadata, <img data:image>, <source data:audio>).
// Stage 1 replaces these with a snapshot of the real catalogue. Needs ffmpeg on the PATH.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('./fixtures/', import.meta.url));
mkdirSync(dir, { recursive: true });
const SONGS = [
  { id: 101, title: 'First Light', artist: 'Demo Artist', album: 'Demo Sessions', notes: [220, 277.18, 329.63], c: ['0x1b3a5c', '0xf2a65a'] },
  { id: 102, title: 'Night Bus Home', artist: 'Demo Artist', album: 'Demo Sessions', notes: [196, 246.94, 293.66], c: ['0x2b1b4a', '0x7fe0f5'] },
  { id: 103, title: 'Paper Boats', artist: 'Demo Artist', album: 'Demo Sessions', notes: [174.61, 220, 261.63], c: ['0x0f3d3a', '0xf5e663'] },
  { id: 104, title: 'Slow Weather', artist: 'The Placeholders', album: 'Demo Sessions', notes: [164.81, 207.65, 246.94], c: ['0x4a1b2b', '0xf59a7f'] },
  { id: 105, title: 'Seven Streets', artist: 'The Placeholders', album: 'Demo Sessions', notes: [146.83, 185, 220], c: ['0x1b2b4a', '0xb07ff5'] },
  { id: 106, title: 'Last Train North', artist: 'The Placeholders', album: 'Demo Sessions', notes: [130.81, 164.81, 196], c: ['0x26331b', '0x9af57f'] }
];
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
for (const s of SONGS) {
  const mp3 = dir + s.id + '.mp3', jpg = dir + s.id + '.jpg';
  const tones = s.notes.map((f, i) => `sine=f=${f}:d=45,volume=0.18,tremolo=f=${0.3 + i * 0.17}:d=0.6[a${i}]`).join(';');
  ff(['-filter_complex', `${tones};${s.notes.map((_, i) => `[a${i}]`).join('')}amix=inputs=${s.notes.length},afade=t=in:d=2,afade=t=out:st=42:d=3`, '-ac', '1', '-b:a', '32k', mp3]);
  ff(['-f', 'lavfi', '-i', `gradients=s=600x600:c0=${s.c[0]}:c1=${s.c[1]}:x0=0:y0=0:x1=600:y1=600:d=1`, '-frames:v', '1',
    '-vf', `drawtext=text='${s.title}':fontcolor=white:fontsize=44:x=40:y=h-150,drawtext=text='${s.artist}':fontcolor=white@0.8:fontsize=26:x=40:y=h-90`, '-q:v', '4', jpg]);
  const meta = JSON.stringify({ title: s.title, artist: s.artist, album: s.album });
  writeFileSync(dir + s.id + '.html', `<!doctype html><html><head><meta charset="utf-8"><title>${s.title}</title><script type="application/json">${meta}</script></head><body><img alt="" src="data:image/jpeg;base64,${readFileSync(jpg).toString('base64')}"><p class="artist">${s.artist}</p><audio controls><source src="data:audio/mpeg;base64,${readFileSync(mp3).toString('base64')}" type="audio/mpeg"></audio></body></html>`);
  rmSync(mp3); rmSync(jpg);
}
writeFileSync(dir + 'songs.json', JSON.stringify(SONGS.map(({ id, title, artist, album }) => ({ id, title, artist, album })), null, 1));
console.log('fixtures:', SONGS.length, 'songs in', dir);
