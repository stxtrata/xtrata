#!/usr/bin/env node
// One studio, two front doors.
//
// The AudioNaut studio is maintained once, in public/audionaut-beta-pro/. The
// community Beta at public/audionaut-beta/ is generated from it by this script,
// so every studio change reaches both editions without being written twice.
//
// What differs between the editions is deliberately small:
//   - addresses and browser storage names (each edition keeps its own projects
//     and preferences), swapped by the exact rules in RULES;
//   - the edition label shown in the studio;
//   - Beta's own files in BETA_OWNED: its open front door (no wallet), its gate
//     tests, its notes and its checks for files saved by the earlier Beta.
// Runtime version identifiers (for example 'beta-pro-effect-automation-2') are
// shared and never renamed: saved projects and inscribed runtimes refer to them.
//
//   node scripts/sync-audionaut-beta.mjs          write public/audionaut-beta
//   node scripts/sync-audionaut-beta.mjs --check  exit 1 if Beta has drifted
//
// Never edit studio files in public/audionaut-beta by hand; edit Beta Pro and
// run this script. Run from anywhere; paths are resolved from this file.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const SOURCE = path.join(ROOT, 'audionaut-beta-pro');
const TARGET = path.join(ROOT, 'audionaut-beta');

// Ordered, exact replacements applied to text files only.
export const RULES = [
  ['audionaut-beta-pro', 'audionaut-beta'],
  ['audionaut.beta-pro', 'audionaut.beta'],
  ['AudioNaut beta-pro', 'AudioNaut beta'],
  ['>beta-pro</small>', '>beta</small>'],
  [".textContent = 'beta-pro'", ".textContent = 'beta'"],
  ['beta-pro test groups', 'beta test groups'],
];

// Files that belong to Beta alone. Paths are relative to the edition folder;
// a trailing slash covers a whole folder.
export const BETA_OWNED = [
  'index.html', // public front door: opens the studio directly, no wallet
  'audionaut-pro-gate.js', // built from src/audionaut-beta/page.ts
  'BETA.md',
  'BETA_PRO.md',
  'UPDATE_NOTES.md',
  'CHAIN-DEVICES.md',
  'LEGACY-BRIDGE.md',
  'tools/README.md',
  'tools/pro-gate-test.mjs',
  'tools/pro-gate-layout-test.mjs',
  'tools/storage-isolation-test.mjs',
  'tools/backward-compatibility-test.mjs',
  'tools/build-chain-runtime.mjs',
  'tools/chain-player-storage.js',
  'tools/fixtures/',
];

// Build output that each edition generates for itself (git-ignored). Never copied
// between editions and never removed: Beta's playback package is built by
// `npm run build:audionaut-beta` and must match its own build catalog.
export const BUILD_OUTPUT = ['chain-runtime/'];

const TEXT = /\.(?:js|mjs|cjs|ts|html|css|md|json|txt|svg|webmanifest)$/i;
const matches = (list, rel) => list.some((entry) => (entry.endsWith('/') ? rel.startsWith(entry) : rel === entry));
const owned = (rel) => matches(BETA_OWNED, rel) || matches(BUILD_OUTPUT, rel);
const rel = (file) => file.split(path.sep).join('/');

function walk(dir, base = '') {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    if (entry.name === '.DS_Store') return [];
    const child = path.join(base, entry.name);
    return entry.isDirectory() ? walk(path.join(dir, entry.name), child) : [rel(child)];
  });
}

export function transform(file, bytes) {
  if (!TEXT.test(file)) return bytes;
  let text = bytes.toString('utf8');
  for (const [from, to] of RULES) text = text.split(from).join(to);
  return Buffer.from(text, 'utf8');
}

// Returns the list of differences between the generated Beta and the folder on disk.
export function plan() {
  const changes = [];
  const sourceFiles = walk(SOURCE).filter((file) => !owned(file));
  const expected = new Set(sourceFiles);
  for (const file of sourceFiles) {
    const want = transform(file, fs.readFileSync(path.join(SOURCE, file)));
    const target = path.join(TARGET, file);
    if (!fs.existsSync(target)) changes.push({type: 'add', file, want});
    else if (!fs.readFileSync(target).equals(want)) changes.push({type: 'update', file, want});
  }
  for (const file of walk(TARGET)) {
    if (!owned(file) && !expected.has(file)) changes.push({type: 'remove', file});
  }
  for (const file of BETA_OWNED.filter((entry) => !entry.endsWith('/'))) {
    if (!fs.existsSync(path.join(TARGET, file))) changes.push({type: 'missing-owned', file});
  }
  return changes;
}

function main() {
  const check = process.argv.includes('--check');
  const changes = plan();
  if (check) {
    if (!changes.length) {
      console.log('AudioNaut Beta matches Beta Pro (studio files generated, Beta-owned files kept).');
      return;
    }
    console.error(`AudioNaut Beta has drifted from Beta Pro in ${changes.length} file(s):`);
    for (const change of changes.slice(0, 40)) console.error(`  ${change.type.padEnd(13)} ${change.file}`);
    console.error('Edit studio files in public/audionaut-beta-pro, then run: npm run sync:audionaut-beta');
    process.exitCode = 1;
    return;
  }
  const missing = changes.filter((change) => change.type === 'missing-owned');
  if (missing.length) {
    console.error('Beta is missing its own files:', missing.map((change) => change.file).join(', '));
    process.exitCode = 1;
    return;
  }
  for (const change of changes) {
    const target = path.join(TARGET, change.file);
    if (change.type === 'remove') fs.rmSync(target);
    else {
      fs.mkdirSync(path.dirname(target), {recursive: true});
      fs.writeFileSync(target, change.want);
    }
  }
  const counts = changes.reduce((all, change) => ({...all, [change.type]: (all[change.type] || 0) + 1}), {});
  console.log(changes.length ? `Synced AudioNaut Beta from Beta Pro: ${JSON.stringify(counts)}` : 'AudioNaut Beta already matches Beta Pro.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
