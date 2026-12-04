#!/usr/bin/env node
// Uploads the how-to library folder to its storage bucket (xtrata-howto-media), which the site serves at
// /music/help/media/. Needs your Cloudflare login (npx wrangler login), so it runs on your own machine:
//
//   cd xtrata-2.0
//   node scripts/howto-recorder/upload-library.mjs "/Users/you/Documents/Xtrata/Xtrata Music/Media/How to : Walkthroughs - content"
//
// Add --dry to list what would be uploaded. Only videos, pictures and catalogue.json go up (guides in
// Markdown, README and the _social folder stay on your machine). catalogue.json goes last, so the page
// never lists a video that is not there yet. Uploading again replaces files of the same name.
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const BUCKET = 'xtrata-howto-media';
const TYPES = { mp4: 'video/mp4', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', json: 'application/json' };
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const root = args.find((a) => !a.startsWith('--'));
if (!root) { console.error('Say which folder to upload: node scripts/howto-recorder/upload-library.mjs "<the how-to folder>"'); process.exit(2); }

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.') || name.startsWith('_')) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (TYPES[name.split('.').pop().toLowerCase()]) files.push(path);
  }
};
walk(root);
const key = (path) => relative(root, path).split(sep).join('/');
files.sort((a, b) => (key(a) === 'catalogue.json') - (key(b) === 'catalogue.json'));
if (!files.some((f) => key(f) === 'catalogue.json')) { console.error('No catalogue.json in that folder: is it the how-to library?'); process.exit(2); }

let done = 0;
for (const path of files) {
  const k = key(path), type = TYPES[k.split('.').pop().toLowerCase()];
  done += 1;
  console.log(`${dry ? 'would upload' : 'uploading'} ${done}/${files.length}  ${k}`);
  if (dry) continue;
  execFileSync('npx', ['wrangler', 'r2', 'object', 'put', `${BUCKET}/${k}`, '--file', path, '--content-type', type, '--remote'], { stdio: ['ignore', 'ignore', 'inherit'] });
}
console.log(dry ? `${files.length} files would be uploaded.` : `Done: ${files.length} files in ${BUCKET}.`);
