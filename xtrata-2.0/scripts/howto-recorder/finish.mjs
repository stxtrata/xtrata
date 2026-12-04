#!/usr/bin/env node
// Turns a recording (record.mjs) into the two things a how-to is: a captioned MP4 and a written guide with a
// screenshot per step. Waits marked as cuts are removed, the pointer is drawn on, captions sit in a bar under the app.
//   node scripts/howto-recorder/finish.mjs onboarding [--phone]
// Needs ffmpeg on the PATH. Caption font: HOWTO_FONT=/path/to/font.ttf, else the first usual one found.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { songAudio } from './lib/songs.mjs';

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith('--'));
const device = args.includes('--phone') ? 'iphone' : 'desktop';
const dir = fileURLToPath(new URL(`./results/${name}-${device}/`, import.meta.url));
const tl = JSON.parse(await readFile(dir + 'timeline.json', 'utf8'));
const clip = (await import(`./clips/${name}.mjs`)).default;
const font = [process.env.HOWTO_FONT, '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/System/Library/Fonts/Helvetica.ttc',
  '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 'C:/Windows/Fonts/arialbd.ttf'].find((f) => f && existsSync(f));
if (!font) { console.error('No caption font found. Set HOWTO_FONT to a .ttf or .otf file.'); process.exit(2); }
const work = dir + 'work/';
await mkdir(work, { recursive: true });

// Recorded time → time in the finished video (cuts taken out). Null inside a cut.
const cuts = [...tl.cuts].sort((a, b) => a.from - b.from);
const out = (t) => { let gone = 0; for (const c of cuts) { if (t >= c.to) gone += c.to - c.from; else if (t > c.from) return null; } return t - gone; };
const outClamp = (t) => { let gone = 0; for (const c of cuts) { if (t >= c.to) gone += c.to - c.from; else if (t > c.from) return c.from - gone; } return t - gone; };
const end = outClamp(tl.end);

// 1. The frames that stay, each shown until the next one.
const kept = tl.frames.map((f) => ({ file: f.file, t: out(f.t) })).filter((f) => f.t !== null);
let list = '';
kept.forEach((f, i) => { const d = Math.max(0.02, (i + 1 < kept.length ? kept[i + 1].t : end) - f.t); list += `file '${dir}${f.file}'\nduration ${d.toFixed(3)}\n`; });
list += `file '${dir}${kept[kept.length - 1].file}'\n`;
await writeFile(work + 'frames.txt', list);

// 2. Captions: one per step, wrapped to the bar's width.
// --column: on a wide screen the player is a narrow column in the middle. This keeps just that strip (640 px), so the
// app fills the picture. For clips that stay inside the column; not for wide pages (the wall, the wizard).
const { width: FULL, height: H } = tl.size;
const column = args.includes('--column') && FULL > 640, W = column ? 640 : FULL, X0 = (FULL - W) / 2;
const S = tl.scale || 1; // recorded at S times the pixels: everything drawn on is S times bigger too
const phone = FULL < 600, SIZE = phone ? 22 : column ? 26 : 30, perLine = Math.floor((W - 60) / (SIZE * 0.5));
const wrap = (text) => { const lines = ['']; for (const w of text.split(' ')) { if ((lines[lines.length - 1] + ' ' + w).trim().length > perLine) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim(); } return lines; };
const draws = [];
const BAR = Math.max(phone ? 150 : 116, Math.ceil(Math.max(...tl.steps.map((s) => wrap(s.caption).length)) * SIZE * 1.3 + 44));
for (const [i, s] of tl.steps.entries()) {
  const from = outClamp(s.from), to = outClamp(s.to) - 0.05; if (to - from < 0.2) continue; // stop a frame early, so two captions never share a frame
  const lines = wrap(s.caption);
  const top = H + (BAR - lines.length * SIZE * 1.3) / 2;
  for (const [j, line] of lines.entries()) {
    const file = `${work}cap-${i}-${j}.txt`; await writeFile(file, line);
    draws.push(`drawtext=fontfile='${font}':textfile='${file}':fontcolor=0xf2efe6:fontsize=${SIZE * S}:x=(w-text_w)/2:y=${Math.round((top + j * SIZE * 1.3) * S)}:enable='between(t,${from.toFixed(2)},${to.toFixed(2)})'`);
  }
  const num = `${work}num-${i}.txt`; await writeFile(num, `${i + 1} / ${tl.steps.length}`);
  draws.push(`drawtext=fontfile='${font}':textfile='${num}':fontcolor=0x7fe0f5:fontsize=${Math.round(SIZE * 0.55 * S)}:x=${20 * S}:y=${(H + 5) * S}:enable='between(t,${from.toFixed(2)},${to.toFixed(2)})'`);
}

// 3. The pointer: a ring that follows the recorded path, filled while pressing.
const ring = (file, fill) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `color=c=black@0:s=${44 * S}x${44 * S},format=rgba`, '-frames:v', '1', '-vf',
  `geq=r='${fill ? 127 : 255}':g='${fill ? 224 : 255}':b='${fill ? 245 : 255}':a='if(lte(hypot(X-${22 * S},Y-${22 * S}),${(fill ? 13 : 15) * S}),if(gte(hypot(X-${22 * S},Y-${22 * S}),${(fill ? 0 : 12) * S}),${fill ? 215 : 240},70),if(lte(hypot(X-${22 * S},Y-${22 * S}),${17 * S}),90,0))'`, file]);
ring(work + 'up.png', false); ring(work + 'down.png', true);
let cmds = '';
for (const p of tl.track) {
  const t = out(p.t); if (t === null) continue;
  const on = p.down ? 'dn' : 'up', off = p.down ? 'up' : 'dn';
  cmds += `${t.toFixed(3)} overlay@${on} x ${(p.x - 22 - X0) * S}, overlay@${on} y ${(p.y - 22) * S}, overlay@${off} x -100, overlay@${off} y -100;\n`;
}
await writeFile(work + 'pointer.txt', cmds || '0 overlay@up x -100;\n');

const filter = [
  `[0:v]fps=25,scale=${FULL * S}:${H * S},crop=${W * S}:${H * S}:${X0 * S}:0,pad=${W * S}:${(H + BAR + ((H + BAR) % 2)) * S}:0:0:color=0x0b0d12,${draws.join(',') || 'null'},sendcmd=f='${work}pointer.txt'[base]`,
  `[base][1:v]overlay@up=x=-100:y=-100[a]`, `[a][2:v]overlay@dn=x=-100:y=-100,format=yuv420p[v]`
].join(';');
// 4. The sound: the radio's own audio, laid under the video where the recording heard it playing. A stretch is one
// song playing straight through; a cut, a pause or a new song starts another.
const stretches = [];
for (const h of tl.sound ?? []) {
  const t = out(h.t); const last = stretches[stretches.length - 1];
  if (t === null || h.id === null) { if (last) last.open = false; continue; }
  if (last?.open && last.id === h.id && Math.abs((h.pos - last.pos) - (t - last.from)) < 0.6) { last.to = t; continue; }
  if (last) last.open = false;
  stretches.push({ id: h.id, pos: h.pos, from: t, to: t, open: true });
}
const heard = stretches.filter((s) => s.to - s.from > 0.5);
/** How long the sound takes to fade away at the end of the video, in seconds. */
const END_FADE = 3;
const mp4 = `${dir}${name}-${device}.mp4`;
// A clip can name a song as its soundtrack (`soundtrack: 1122`): it runs under the whole video from the start, faded in
// and out, and starts again if the video is longer than the song.
const track = clip.soundtrack ?? null, radioFrom = heard.length ? heard[0].from : null;
if (track && (radioFrom === null || radioFrom > 4)) {
  // Under the video from the start; when the radio itself starts playing later in the clip, the soundtrack bows out first.
  const a = await songAudio(track); const file = `${work}soundtrack-${track}.${a.ext}`;
  await writeFile(file, a.bytes);
  const until = radioFrom === null ? end : radioFrom, fade = radioFrom === null ? END_FADE : 1.2;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-stream_loop', '-1', '-i', file, '-t', until.toFixed(2),
    '-af', `aresample=44100,aformat=channel_layouts=stereo,volume=${radioFrom === null ? 1 : 0.8},afade=t=in:d=1,afade=t=out:st=${Math.max(0, until - fade).toFixed(2)}:d=${fade},apad=whole_dur=${end.toFixed(2)}`, work + 'soundtrack.wav'], { stdio: 'inherit' });
}
const bed = track && existsSync(work + 'soundtrack.wav') && (radioFrom === null || radioFrom > 4);
if (bed && !heard.length) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', work + 'soundtrack.wav', '-t', end.toFixed(2), work + 'sound.wav']);
  heard.push({ id: track, from: 0, soundtrack: true });
} else if (heard.length) {
  // Its own pass: silence the length of the video, with each stretch laid in at its moment.
  const ins = ['-f', 'lavfi', '-t', end.toFixed(2), '-i', 'anullsrc=r=44100:cl=stereo'], fx = [];
  for (const [i, s] of heard.entries()) {
    const a = await songAudio(s.id); const file = `${work}song-${s.id}.${a.ext}`;
    await writeFile(file, a.bytes);
    // Still playing when the recording stopped: it runs to the very end of the video and fades away there.
    const last = i === heard.length - 1 && s.to + 1.5 >= end, len = (last ? end : Math.min(s.to + 0.2, end)) - s.from, fade = last ? Math.min(END_FADE, len) : 0.12;
    ins.push('-ss', s.pos.toFixed(2), '-t', len.toFixed(2), '-i', file);
    fx.push(`[${1 + i}:a]aresample=44100,aformat=channel_layouts=stereo,afade=t=in:d=0.08,afade=t=out:st=${Math.max(0, len - fade).toFixed(2)}:d=${fade},adelay=${Math.round(s.from * 1000)}:all=1[s${i}]`);
  }
  if (bed) ins.push('-i', work + 'soundtrack.wav');
  fx.push(`[0:a]${heard.map((_, i) => `[s${i}]`).join('')}${bed ? `[${heard.length + 1}:a]` : ''}amix=inputs=${heard.length + 1 + (bed ? 1 : 0)}:normalize=0:duration=first[a]`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...ins, '-filter_complex', fx.join(';'), '-map', '[a]', work + 'sound.wav'], { stdio: 'inherit' });
  if (bed) heard.unshift({ id: track, from: 0, soundtrack: true });
}
await writeFile(work + 'filter.txt', filter);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', work + 'frames.txt', '-loop', '1', '-i', work + 'up.png', '-loop', '1', '-i', work + 'down.png',
  ...(heard.length ? ['-i', work + 'sound.wav'] : []), '-filter_complex_script', work + 'filter.txt', '-map', '[v]', ...(heard.length ? ['-map', '3:a', '-c:a', 'aac', '-b:a', '160k'] : []),
  '-t', end.toFixed(2), '-c:v', 'libx264', '-preset', 'medium', '-crf', S > 1 ? '23' : '20', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
console.log(heard.length ? 'Sound: ' + heard.map((s) => `#${s.id} ${s.soundtrack ? 'as the soundtrack' : `from ${s.from.toFixed(1)} s`}`).join(', ') : 'Sound: none heard');

// 5. The written guide.
let md = `# ${clip.title}\n\n${clip.intro}\n\n`;
tl.steps.forEach((s, i) => { md += `## ${i + 1}. ${s.guide.replace(/\*\*/g, '').split('. ')[0].replace(/\.$/, '')}\n\n${s.guide}\n\n${s.shot ? `![Step ${i + 1}](${s.shot})\n\n` : ''}`; });
await writeFile(`${dir}${name}-guide.md`, md);
console.log(`Video: ${mp4} (${end.toFixed(1)} s)\nGuide: ${dir}${name}-guide.md`);
