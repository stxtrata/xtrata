// Session-format bridge: the 2025 browser-sequencer prototype files (Polyphonic / Multi-Sequence /
// Multi-Channel Sequencer, Enhanced 64-Step Sequencer, OrdSPD pad kits) convert into an ordinary
// native document, and nothing that already loads is claimed by the bridge.
//   node tools/pro-session-import-test.mjs        (run from public/audionaut-beta-pro)
import assert from "node:assert/strict";
import fs from "node:fs";

const PRO = new URL("../daw/js/legacy-bridge/session-formats.js", import.meta.url);
const BETA = new URL("../../audionaut-beta/daw/js/legacy-bridge/session-formats.js", import.meta.url);
assert.equal(fs.readFileSync(PRO, "utf8"), fs.readFileSync(BETA, "utf8"), "Beta and Beta Pro share one converter");
const { detectSessionFormat, convertSessionDocument } = await import(PRO);

const WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";
const row = (hits) => Array.from({ length: 64 }, (_, i) => (hits.includes(i) ? 1 : 0));
const keyed = (hits) => Object.fromEntries(row(hits).map((v, i) => [String(i), v]));
const notes = (map) => Array.from({ length: 64 }, (_, i) => map[i] ?? []);
let checks = 0;
const ok = (...a) => (assert.ok(...a), checks++);
const eq = (...a) => (assert.deepEqual(...a), checks++);

// Never claimed: native projects, Audional songs, compact AUDX, arbitrary JSON
for (const doc of [
  { format: "audionaut-workstation/2", channels: [{ type: "sampler", patterns: [[1]] }] },
  { format: "audionaut-workstation/3", channels: [] },
  { projectName: "x", projectSequences: {}, channelURLs: [] },
  { 0: "x", 14: {}, globalPlaybackSpeed: 1 },
  { channels: [{ name: "Kick", source: null }] },
  { hello: "world" },
  [],
  null
])
  eq(detectSessionFormat(doc), null);

// Polyphonic Sequencer v7: list and keyed step rows, chords, a relative synth module
const poly = {
  version: 7, app: "Polyphonic Sequencer", bpm: 124, numSequences: 2,
  channels: [
    { type: "sampler", name: "Kick 1", patterns: [row([0, 16, 32, 48]), keyed([0, 8])], sample: { type: "data", name: "kick.wav", dataUrl: WAV } },
    { type: "synth", name: "Keys", patterns: [notes({ 2: [60], 4: [72, 77, 81] }), notes({})], synthParams: { type: "rhodes" } },
    { type: "synth", name: "Bass", patterns: [notes({ 0: [36], 6: [36] })], synthModule: { type: "url", url: "./mono-bass.js" } }
  ]
};
eq(detectSessionFormat(poly), "multi-channel");
{
  const { document: d, report } = convertSessionDocument(poly, { filename: "poly-session.json" });
  eq(d.format, "audionaut-workstation/2");
  eq([d.projectName, d.bpm, d.sequences.length, d.channels.length, d.instruments.length], ["poly-session", 124, 2, 16, 4]);
  eq(d.channels[0].source, { type: "file", value: WAV, label: "kick.wav" });
  eq(d.sequences[0].steps[0].filter(Boolean).length, 4);
  eq(d.sequences[1].steps[0].filter(Boolean).length, 2);
  eq(d.instruments.map((i) => i.synthId).slice(0, 2), ["tine", "jibass"]);
  eq(d.sequences[0].notes[0].map((n) => n.pitch), [60, 72, 77, 81]);
  eq(d.sequences[0].notes[1].map((n) => n.step), [0, 6]);
  eq(d.sequences[1].notes[1], []);
  eq(report.events, 4 + 2 + 4 + 2);
  ok(report.warnings.some((w) => /rhodes → electric piano, mono-bass → bass/.test(w)));
}

// Multi-Channel Sequencer v2: audio inside instrument state, -1 rests, more than four synths
const multi = {
  version: 2, app: "Multi-Channel Sequencer", bpm: 120,
  channels: [
    { type: "sampler", name: "Kick", steps: row([0, 4]), instrument: { url: "@core/sampler-1", state: { params: { gain: 0.5 }, custom: { source: { type: "data", dataUrl: WAV, name: "k.wav" } } } } },
    ...[0, 1, 2, 3, 4].map((n) => ({ type: "synth", name: `s${n}`, steps: Array.from({ length: 64 }, (_, i) => (i === n ? 48 + n : -1)) }))
  ]
};
eq(detectSessionFormat(multi), "multi-channel");
{
  const { document: d, report } = convertSessionDocument(multi);
  eq(d.channels[0].source.value, WAV);
  eq(d.channels[0].volume, 0.35);
  eq(d.instruments.length, 4);
  eq(d.sequences[0].notes.map((r) => r.map((n) => n.pitch)), [[48], [49], [50], [51]]);
  ok(report.warnings.some((w) => /first 4 synth rows/.test(w)));
}

// Enhanced 64-Step Sequencer: snapshot with audio, and an early save without any
const snap = { version: 1, app: "Enhanced 64-Step Sequencer", bpm: 100, steps: { sample: row([0, 8]), synth: Array.from({ length: 64 }, (_, i) => (i < 2 ? 40 + i : -1)) }, sample: { type: "data", name: "kick 1.wav", dataUrl: WAV }, synthModule: { url: null } };
const bare = { bpm: 120, sampleUrl: "", synthUrl: "", sampleSteps: row([0]), synthSteps: Array(64).fill(-1) };
eq([detectSessionFormat(snap), detectSessionFormat(bare)], ["two-row", "two-row"]);
{
  const { document: d } = convertSessionDocument(snap);
  eq([d.bpm, d.channels[0].name, d.sequences[0].steps[0].filter(Boolean).length, d.sequences[0].notes[0].length], [100, "kick 1", 2, 2]);
  const b = convertSessionDocument(bare);
  eq(b.document.channels[0].source, null);
  ok(b.report.warnings.some((w) => /without their audio/.test(w)));
}

// OrdSPD kit: inscriptions become ordinal channels; its own synth pads are reported, not invented
const id = "3b7482a832c4f27c32fc1da7cc4249bbbac1cbdfbdb8673079cad0c33486d233i0";
const kit = { protocol: "audional", app: "OrdSPD-Enhanced", version: 5, bpm: 130, swing: 0, pads: [{ sampleKey: null }, { sampleKey: `ord:${id}`, sampleName: "808 Clap", vol: 1, trimS: 0, trimE: 1 }, { sampleKey: "synth:0", sampleName: "Syn Kick" }, { sampleKey: "ord:not-an-id" }], scenes: [] };
eq(detectSessionFormat(kit), "pad-kit");
{
  const { document: d, report } = convertSessionDocument(kit);
  eq(d.channels[0].source, { type: "ordinal", value: id, label: "808 Clap" });
  eq(d.channels.filter((c) => c.source).length, 1);
  eq(report.events, 0);
  ok(report.warnings.some((w) => /2 pad\(s\)/.test(w)) && report.warnings.some((w) => /no pattern/.test(w)));
}

// Bad cells are skipped and reported, never thrown or guessed
{
  const odd = { app: "Polyphonic Sequencer", channels: [{ type: "synth", patterns: [["x", 200, [61, "y"], null, -1]] }] };
  const { document: d, report } = convertSessionDocument(odd);
  eq(d.sequences[0].notes[0].map((n) => n.pitch), [61]);
  ok(report.warnings.some((w) => /not MIDI notes/.test(w)));
}
console.log(`PASS ${checks} session-format bridge checks: detection boundaries, Polyphonic/Multi-Sequence/Multi-Channel, Enhanced 64-Step, OrdSPD kits, bad cells`);
