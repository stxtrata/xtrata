#!/usr/bin/env node
// Records one how-to clip: runs clips/<name>.mjs in the demo world, saving timed frames, a screenshot per step and
// the step timeline. finish.mjs turns that into the captioned MP4 and the written guide.
//   node scripts/howto-recorder/record.mjs onboarding [--phone] [--show]
// Needs the bundles the claim harness needs (see README.md) and a Chromium (CHROME_PATH, or `npx playwright install chromium`).
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { startDemoWorld } from './lib/demo-world.mjs';
import { createStage } from './lib/stage.mjs';

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith('--'));
if (!name) { console.error('Which clip? e.g. node scripts/howto-recorder/record.mjs onboarding'); process.exit(2); }
const device = args.includes('--phone') ? 'iphone' : 'desktop';
const outDir = fileURLToPath(new URL(`./results/${name}-${device}/`, import.meta.url));
await rm(outDir, { recursive: true, force: true });
const clip = (await import(`./clips/${name}.mjs`)).default;
const world = await startDemoWorld({ device, headless: !args.includes('--show'), opening: clip.opening ?? null, artist: clip.artist ?? null });
const stage = await createStage({ world, outDir, name });
let failed = null;
try { await clip.run({ world, stage, device }); } catch (e) { failed = e; await world.page.screenshot({ path: outDir + 'failed.png' }).catch(() => {}); }
const timeline = await stage.stop();
await world.browser.close();
const unknown = [...world.demo.unknown], errors = world.problems;
console.log(`${name} (${device}): ${timeline.steps.length} steps, ${timeline.frames.length} frames, ${timeline.end.toFixed(1)} s recorded, ${timeline.cuts.length} cut(s)`);
if (unknown.length) console.log('Requests the demo world did not know (the clip may show a gap):\n  ' + unknown.join('\n  '));
if (errors.length) console.log('Page errors:\n  ' + [...new Set(errors)].join('\n  '));
if (failed) { console.error('\nThe clip stopped: ' + failed.message + '\nSee ' + outDir + 'failed.png'); process.exit(1); }
console.log('Recorded to ' + outDir + '\nNext: node scripts/howto-recorder/finish.mjs ' + name + (device === 'iphone' ? ' --phone' : ''));
